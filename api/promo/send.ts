import { createHmac } from "node:crypto";
import { enquiriesDbRequest } from "../_lib/enquiries-db";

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
  const forwarded = req.headers?.["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim()) return forwarded.split(",")[0].trim();
  return typeof req.headers?.["x-real-ip"] === "string" ? req.headers["x-real-ip"] : "unknown";
}

function bucketHash(label: string, value: string): string {
  const secret = process.env.NSM_PROMO_SECURITY_SECRET || "";
  if (secret.length < 32) throw new Error("Promo security configuration is incomplete.");
  return createHmac("sha256", secret).update(label + ":" + value).digest("hex");
}

async function rateAllowed(label: string, value: string, limit: number, seconds: number): Promise<boolean> {
  const result = await enquiriesDbRequest("rpc/consume_promo_rate_limit", {
    method: "POST",
    body: { p_bucket_hash: bucketHash(label, value), p_limit: limit, p_window_seconds: seconds },
  });
  return result === true;
}

function fail(res: any, status: number, message: string) {
  return res.status(status).json({ error: message });
}

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Robots-Tag", "noindex, nofollow, noarchive, nosnippet");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return fail(res, 405, "Method not allowed.");
  }
  if (!sameOrigin(req)) return fail(res, 403, "Request origin rejected.");

  const body = bodyOf(req.body);
  // Honeypot field. Do not reveal the trap to automated submissions.
  if (typeof body.website === "string" && body.website.trim()) return res.status(200).json({ ok: true });
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return fail(res, 400, "Enter a valid email address.");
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

    const origin = new URL(req.headers.origin).origin;
    const redirectTo = new URL("/promo", origin).toString();
    const endpoint = new URL(base + "/auth/v1/otp");
    endpoint.searchParams.set("redirect_to", redirectTo);
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { apikey: publishableKey, "Content-Type": "application/json" },
      body: JSON.stringify({ email, create_user: true, data: { source: "christmas_promo_2026" } }),
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) {
      console.error("Promo email sign-in request failed with status", response.status);
      if (response.status === 429) return fail(res, 429, "Email delivery is temporarily rate limited. Please try again later.");
      return fail(res, 503, "We could not send the sign-in email. Please try again shortly.");
    }
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("Promo sign-in request failed:", error instanceof Error ? error.message : "Unknown error");
    return fail(res, 503, "We could not send the sign-in email. Please try again shortly.");
  }
}
