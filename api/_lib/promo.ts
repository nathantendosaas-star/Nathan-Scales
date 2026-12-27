import { createHmac, timingSafeEqual } from "node:crypto";
import { enquiriesDbRequest } from "./enquiries-db.js";

const PROMO_SLUG = "xmas-981510-2026";
const COOKIE_NAME = "nsm_promo_session";
const SESSION_SECONDS = 24 * 60 * 60;
const INTENT_SECONDS = 30 * 60;

function bodyOf(body: any): any {
  if (typeof body === "string") {
    try { return JSON.parse(body); } catch { return {}; }
  }
  return body || {};
}

function sameOrigin(req: any): boolean {
  const origin = req.headers?.origin;
  const host = req.headers?.["x-forwarded-host"] || req.headers?.host;
  if (typeof origin !== "string" || typeof host !== "string") return false;
  try { return new URL(origin).host.toLowerCase() === String(host).toLowerCase(); }
  catch { return false; }
}

function requestIp(req: any): string {
  // Vercel supplies x-real-ip at the edge. Prefer it over client-provided forwarded headers.
  if (typeof req.headers?.["x-real-ip"] === "string" && req.headers["x-real-ip"].trim()) {
    return req.headers["x-real-ip"].trim();
  }
  const forwarded = req.headers?.["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim()) return forwarded.split(",").at(-1)!.trim();
  return "unknown";
}

function securitySecret(): string {
  const secret = process.env.NSM_PROMO_SECURITY_SECRET || "";
  if (secret.length < 32) throw new Error("Promo security configuration is incomplete.");
  return secret;
}

function bucketHash(label: string, value: string): string {
  return createHmac("sha256", securitySecret()).update(label + ":" + value).digest("hex");
}

async function rateAllowed(label: string, value: string, limit: number, seconds: number): Promise<boolean> {
  const result = await enquiriesDbRequest("rpc/consume_promo_rate_limit", {
    method: "POST",
    body: { p_bucket_hash: bucketHash(label, value), p_limit: limit, p_window_seconds: seconds },
  });
  return result === true;
}

function signingKey(): Buffer {
  return createHmac("sha256", securitySecret()).update("nsm-promo-session-v1").digest();
}

type PromoIntent = { campaignId: string; fullName: string; businessName: string };

function createPromoIntent(campaignId: string, email: string, fullName: string, businessName: string): string {
  const payload = Buffer.from(JSON.stringify({
    campaignId,
    emailHash: bucketHash("promo-intent-email", email),
    fullName,
    businessName,
    exp: Math.floor(Date.now() / 1000) + INTENT_SECONDS,
  })).toString("base64url");
  const signature = createHmac("sha256", signingKey()).update("promo-intent:" + payload).digest("base64url");
  return payload + "." + signature;
}

function verifyPromoIntent(value: string, email: string): PromoIntent | null {
  const [payload, signature] = value.split(".");
  if (!payload || !signature || value.length > 2048) return null;
  try {
    const expected = createHmac("sha256", signingKey()).update("promo-intent:" + payload).digest();
    const supplied = Buffer.from(signature, "base64url");
    if (expected.length !== supplied.length || !timingSafeEqual(expected, supplied)) return null;
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { campaignId?: string; emailHash?: string; fullName?: string; businessName?: string; exp?: number };
    if (!data.campaignId || !/^[0-9a-f-]{36}$/i.test(data.campaignId) || !data.exp || data.exp <= Math.floor(Date.now() / 1000)) return null;
    if (typeof data.fullName !== "string" || data.fullName.trim().length < 2 || data.fullName.length > 100 ||
      typeof data.businessName !== "string" || data.businessName.length > 160) return null;
    const expectedEmail = bucketHash("promo-intent-email", email);
    if (!data.emailHash || data.emailHash.length !== expectedEmail.length ||
      !timingSafeEqual(Buffer.from(data.emailHash), Buffer.from(expectedEmail))) return null;
    return { campaignId: data.campaignId, fullName: data.fullName, businessName: data.businessName };
  } catch { return null; }
}

function createSession(userId: string): string {
  const payload = Buffer.from(JSON.stringify({
    sub: userId,
    exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS,
  })).toString("base64url");
  const signature = createHmac("sha256", signingKey()).update(payload).digest("base64url");
  return payload + "." + signature;
}

function readCookie(req: any): string {
  const cookie = typeof req.headers?.cookie === "string" ? req.headers.cookie : "";
  const entry = cookie.split(";").map((part: string) => part.trim()).find((part: string) => part.startsWith(COOKIE_NAME + "="));
  return entry ? entry.slice(COOKIE_NAME.length + 1) : "";
}

function verifySession(req: any): string | null {
  const value = readCookie(req);
  const [payload, signature] = value.split(".");
  if (!payload || !signature) return null;
  try {
    const expected = createHmac("sha256", signingKey()).update(payload).digest();
    const supplied = Buffer.from(signature, "base64url");
    if (expected.length !== supplied.length || !timingSafeEqual(expected, supplied)) return null;
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { sub?: string; exp?: number };
    if (!data.sub || !/^[0-9a-f-]{36}$/i.test(data.sub) || !data.exp || data.exp <= Math.floor(Date.now() / 1000)) return null;
    return data.sub;
  } catch { return null; }
}

function fail(res: any, status: number, message: string) {
  return res.status(status).json({ error: message });
}

async function campaignById(id: string): Promise<any | null> {
  const rows = await enquiriesDbRequest(
    "promo_campaigns?id=eq." + encodeURIComponent(id) + "&select=id,title,code,starts_at,ends_at,is_active&limit=1",
  );
  return Array.isArray(rows) && rows.length ? rows[0] : null;
}

async function responseForUser(userId: string, res: any) {
  const registrations = await enquiriesDbRequest(
    "promo_registrations?auth_user_id=eq." + encodeURIComponent(userId) + "&select=id,campaign_id,status,verified_at,created_at&limit=1",
  );
  if (!Array.isArray(registrations) || !registrations.length) return fail(res, 404, "No verified promo registration was found.");
  const registration = registrations[0];
  const campaign = await campaignById(registration.campaign_id);
  if (!campaign || !campaign.is_active) return fail(res, 410, "This promotion is no longer active.");
  const now = Date.now();
  if (new Date(campaign.starts_at).getTime() > now || (campaign.ends_at && new Date(campaign.ends_at).getTime() <= now)) {
    return fail(res, 410, "This promotion is no longer active.");
  }
  return res.status(200).json({
    ok: true,
    campaign: campaign.title,
    status: registration.status,
    verifiedAt: registration.verified_at,
  });
}

async function sendSignInLink(req: any, res: any) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return fail(res, 405, "Method not allowed.");
  }
  if (!sameOrigin(req)) return fail(res, 403, "Request origin rejected.");
  const body = bodyOf(req.body);
  if (typeof body.website === "string" && body.website.trim()) return res.status(200).json({ ok: true });
  const fullName = typeof body.fullName === "string" ? body.fullName.trim().replace(/\s+/g, " ") : "";
  const businessName = typeof body.businessName === "string" ? body.businessName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const promoCode = typeof body.promoCode === "string" ? body.promoCode.trim().toUpperCase() : "";
  if (fullName.length < 2 || fullName.length > 100) return fail(res, 400, "Enter your full name.");
  if (businessName.length > 160) return fail(res, 400, "Business name must be 160 characters or fewer.");
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return fail(res, 400, "Enter a valid email address.");
  }
  if (!promoCode || promoCode.length > 80 || !/^[A-Z0-9][A-Z0-9/_-]{2,79}$/.test(promoCode)) {
    return fail(res, 400, "Enter a valid promo code.");
  }

  const base = (process.env.NSM_ENQUIRIES_SUPABASE_URL || "").trim().replace(/\/+$/, "");
  const publishableKey = (process.env.NSM_PROMO_SUPABASE_PUBLISHABLE_KEY || "").trim();
  if (!base || !publishableKey) return fail(res, 503, "Email sign-in is not configured yet.");

  try {
    const ip = requestIp(req);
    const [ipAllowed, emailAllowed] = await Promise.all([
      rateAllowed("promo-ip", ip, 5, 3600),
      rateAllowed("promo-email", email, 3, 3600),
    ]);
    if (!ipAllowed || !emailAllowed) return fail(res, 429, "Too many attempts. Please try again later.");

    const campaigns = await enquiriesDbRequest(
      "promo_campaigns?slug=eq." + encodeURIComponent(PROMO_SLUG) + "&is_active=eq.true&select=id,title,code,starts_at,ends_at&limit=1",
    );
    if (!Array.isArray(campaigns) || !campaigns.length) return fail(res, 400, "That promo code is not valid.");
    const campaign = campaigns[0];
    const now = Date.now();
    const storedCode = typeof campaign.code === "string" ? campaign.code.trim().toUpperCase() : "";
    if (storedCode !== promoCode || new Date(campaign.starts_at).getTime() > now ||
      (campaign.ends_at && new Date(campaign.ends_at).getTime() <= now)) {
      return fail(res, 400, "That promo code is not valid.");
    }

    const intent = createPromoIntent(campaign.id, email, fullName, businessName);
    const endpoint = base + "/auth/v1/otp";
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { apikey: publishableKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        create_user: true,
        data: { source: "christmas_promo_2026", full_name: fullName, business_name: businessName || null },
      }),
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) {
      console.error("Promo email sign-in request failed with status", response.status);
      if (response.status === 429) return fail(res, 429, "Email delivery is temporarily rate limited. Please try again later.");
      return fail(res, 503, "We could not send the sign-in email. Please try again shortly.");
    }
    return res.status(200).json({ ok: true, intent });
  } catch (error) {
    console.error("Promo sign-in request failed:", error instanceof Error ? error.message : "Unknown error");
    return fail(res, 503, "We could not send the sign-in email. Please try again shortly.");
  }
}

async function verifyEmailOtp(req: any, res: any) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return fail(res, 405, "Method not allowed.");
  }
  if (!sameOrigin(req)) return fail(res, 403, "Request origin rejected.");
  const body = bodyOf(req.body);
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const token = typeof body.token === "string" ? body.token.trim() : "";
  const intent = typeof body.intent === "string" ? body.intent.trim() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !/^\d{6}$/.test(token) || !intent) {
    return fail(res, 400, "Enter the six-digit code from your email.");
  }

  const base = (process.env.NSM_ENQUIRIES_SUPABASE_URL || "").trim().replace(/\/+$/, "");
  const publishableKey = (process.env.NSM_PROMO_SUPABASE_PUBLISHABLE_KEY || "").trim();
  if (!base || !publishableKey) return fail(res, 503, "Email verification is not configured yet.");

  try {
    const ip = requestIp(req);
    const [ipAllowed, emailAllowed] = await Promise.all([
      rateAllowed("promo-verify-ip", ip, 10, 3600),
      rateAllowed("promo-verify-email", email, 8, 3600),
    ]);
    if (!ipAllowed || !emailAllowed) return fail(res, 429, "Too many verification attempts. Please try again later.");

    const authResponse = await fetch(base + "/auth/v1/verify", {
      method: "POST",
      headers: { apikey: publishableKey, "Content-Type": "application/json" },
      body: JSON.stringify({ email, token, type: "email" }),
      signal: AbortSignal.timeout(12000),
    });
    if (!authResponse.ok) return fail(res, 401, "That code is incorrect or has expired. Request a new code and try again.");
    const auth = await authResponse.json() as { user?: { id?: string; email?: string; email_confirmed_at?: string | null; confirmed_at?: string | null } };
    const user = auth.user || {};
    const userId = typeof user.id === "string" ? user.id : "";
    const verifiedEmail = typeof user.email === "string" ? user.email.trim().toLowerCase() : "";
    if (!/^[0-9a-f-]{36}$/i.test(userId) || verifiedEmail !== email || !(user.email_confirmed_at || user.confirmed_at)) {
      return fail(res, 403, "Please verify the email address used for this registration.");
    }

    const claim = verifyPromoIntent(intent, email);
    if (!claim) return fail(res, 403, "This promo registration has expired. Please enter your details and code again.");
    const campaign = await campaignById(claim.campaignId);
    if (!campaign || !campaign.is_active) return fail(res, 410, "This promotion is no longer active.");
    const now = Date.now();
    if (new Date(campaign.starts_at).getTime() > now || (campaign.ends_at && new Date(campaign.ends_at).getTime() <= now)) {
      return fail(res, 410, "This promotion is no longer active.");
    }

    await enquiriesDbRequest("promo_registrations?on_conflict=campaign_id,auth_user_id", {
      method: "POST",
      body: {
        campaign_id: campaign.id,
        auth_user_id: userId,
        email,
        full_name: claim.fullName,
        business_name: claim.businessName || null,
        status: "new",
        ip_hash: bucketHash("promo-registration-ip", ip),
        verified_at: new Date().toISOString(),
      },
      prefer: "resolution=merge-duplicates,return=minimal",
    });

    res.setHeader("Set-Cookie", COOKIE_NAME + "=" + createSession(userId) + "; Path=/api/promo; HttpOnly; Secure; SameSite=Lax; Max-Age=" + SESSION_SECONDS);
    return await responseForUser(userId, res);
  } catch (error) {
    console.error("Promo OTP verification failed:", error instanceof Error ? error.message : "Unknown error");
    return fail(res, 503, "We could not complete your registration. Please try again.");
  }
}

async function redeem(req: any, res: any) {
  if (req.method === "GET") {
    const userId = verifySession(req);
    if (!userId) return fail(res, 401, "Your promo session has expired. Sign in again.");
    try { return await responseForUser(userId, res); }
    catch (error) {
      console.error("Promo session lookup failed:", error instanceof Error ? error.message : "Unknown error");
      return fail(res, 503, "Your promo code could not be loaded right now.");
    }
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return fail(res, 405, "Method not allowed.");
  }
  if (!sameOrigin(req)) return fail(res, 403, "Request origin rejected.");

  const body = bodyOf(req.body);
  const accessToken = typeof body.accessToken === "string" ? body.accessToken.trim() : "";
  const intent = typeof body.intent === "string" ? body.intent.trim() : "";
  if (!accessToken || accessToken.length > 4096 || !intent) return fail(res, 401, "The sign-in link is invalid or has expired.");

  const base = (process.env.NSM_ENQUIRIES_SUPABASE_URL || "").trim().replace(/\/+$/, "");
  const publishableKey = (process.env.NSM_PROMO_SUPABASE_PUBLISHABLE_KEY || "").trim();
  if (!base || !publishableKey) return fail(res, 503, "Email verification is not configured yet.");

  try {
    const ip = requestIp(req);
    if (!await rateAllowed("promo-redeem-ip", ip, 10, 3600)) return fail(res, 429, "Too many attempts. Please try again later.");

    const authResponse = await fetch(base + "/auth/v1/user", {
      headers: { apikey: publishableKey, Authorization: "Bearer " + accessToken },
      signal: AbortSignal.timeout(10000),
    });
    if (!authResponse.ok) return fail(res, 401, "The sign-in link is invalid or has expired.");
    const user = await authResponse.json() as { id?: string; email?: string; email_confirmed_at?: string | null; confirmed_at?: string | null };
    const userId = typeof user.id === "string" ? user.id : "";
    const email = typeof user.email === "string" ? user.email.trim().toLowerCase() : "";
    if (!/^[0-9a-f-]{36}$/i.test(userId) || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !(user.email_confirmed_at || user.confirmed_at)) {
      return fail(res, 403, "Please verify your email address before claiming the offer.");
    }

    const campaignId = verifyPromoIntent(intent, email);
    if (!campaignId) return fail(res, 403, "This promo claim has expired or is not valid. Please enter your code again.");
    const campaign = await campaignById(campaignId);
    if (!campaign || !campaign.is_active) return fail(res, 410, "This promotion is no longer active.");
    const now = Date.now();
    if (new Date(campaign.starts_at).getTime() > now || (campaign.ends_at && new Date(campaign.ends_at).getTime() <= now)) {
      return fail(res, 410, "This promotion is no longer active.");
    }

    const ipHash = bucketHash("promo-registration-ip", ip);
    await enquiriesDbRequest("promo_registrations?on_conflict=campaign_id,auth_user_id", {
      method: "POST",
      body: {
        campaign_id: campaign.id,
        auth_user_id: userId,
        email,
        status: "new",
        ip_hash: ipHash,
        verified_at: new Date().toISOString(),
      },
      prefer: "resolution=ignore-duplicates,return=minimal",
    });

    res.setHeader("Set-Cookie", COOKIE_NAME + "=" + createSession(userId) + "; Path=/api/promo; HttpOnly; Secure; SameSite=Lax; Max-Age=" + SESSION_SECONDS);
    return await responseForUser(userId, res);
  } catch (error) {
    console.error("Promo redemption failed:", error instanceof Error ? error.message : "Unknown error");
    return fail(res, 503, "We could not complete your claim. Please try again.");
  }
}

export async function handlePromoRequest(req: any, res: any, action: string) {
  res.setHeader("Cache-Control", "private, no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Robots-Tag", "noindex, nofollow, noarchive, nosnippet");
  if (action === "send") return sendSignInLink(req, res);
  if (action === "redeem") return redeem(req, res);
  if (action === "verify") return verifyEmailOtp(req, res);
  return fail(res, 404, "Promo endpoint not found.");
}

export async function handleAdminPromoList(res: any) {
  try {
    const registrations = await enquiriesDbRequest(
      "promo_registrations?select=id,email,full_name,business_name,status,verified_at,created_at,updated_at,promo_campaigns(title,code,slug)&order=created_at.desc&limit=500",
    );
    const rows = Array.isArray(registrations) ? registrations : [];
    return res.status(200).json({
      registrations: rows,
      total: rows.length,
      newCount: rows.filter((row: any) => row.status === "new").length,
    });
  } catch (error) {
    console.error("Admin promo registrations could not be loaded:", error instanceof Error ? error.message : "Unknown error");
    return res.status(503).json({ error: "Promo registrations could not be loaded." });
  }
}
