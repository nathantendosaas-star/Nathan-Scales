import { createHmac, timingSafeEqual } from "node:crypto";
import { enquiriesDbRequest } from "../_lib/enquiries-db";

const COOKIE_NAME = "nsm_promo_session";
const SESSION_SECONDS = 24 * 60 * 60;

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

function signingKey(): Buffer {
  const secret = process.env.NSM_PROMO_SECURITY_SECRET || "";
  if (secret.length < 32) throw new Error("Promo session signing is not configured.");
  return createHmac("sha256", secret).update("nsm-promo-session-v1").digest();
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
    code: campaign.code,
    campaign: campaign.title,
    status: registration.status,
    verifiedAt: registration.verified_at,
  });
}

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "private, no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Robots-Tag", "noindex, nofollow, noarchive, nosnippet");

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

  const accessToken = typeof bodyOf(req.body).accessToken === "string" ? bodyOf(req.body).accessToken.trim() : "";
  if (!accessToken || accessToken.length > 4096) return fail(res, 401, "The sign-in link is invalid or has expired.");

  const base = (process.env.NSM_ENQUIRIES_SUPABASE_URL || "").trim().replace(/\/+$/, "");
  const publishableKey = (process.env.NSM_PROMO_SUPABASE_PUBLISHABLE_KEY || "").trim();
  if (!base || !publishableKey) return fail(res, 503, "Email verification is not configured yet.");

  try {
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

    const campaigns = await enquiriesDbRequest(
      "promo_campaigns?slug=eq.xmas-981510-2026&is_active=eq.true&select=id,title,code,starts_at,ends_at&limit=1",
    );
    if (!Array.isArray(campaigns) || !campaigns.length) return fail(res, 410, "This promotion is no longer active.");
    const campaign = campaigns[0];
    const now = Date.now();
    if (new Date(campaign.starts_at).getTime() > now || (campaign.ends_at && new Date(campaign.ends_at).getTime() <= now)) {
      return fail(res, 410, "This promotion is no longer active.");
    }

    const secret = process.env.NSM_PROMO_SECURITY_SECRET || "";
    if (secret.length < 32) throw new Error("Promo security configuration is incomplete.");
    const ipHeader = req.headers?.["x-forwarded-for"];
    const ip = typeof ipHeader === "string" && ipHeader.trim()
      ? ipHeader.split(",")[0].trim()
      : (typeof req.headers?.["x-real-ip"] === "string" ? req.headers["x-real-ip"] : "unknown");
    const ipHash = createHmac("sha256", secret).update("promo-ip:" + ip).digest("hex");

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
