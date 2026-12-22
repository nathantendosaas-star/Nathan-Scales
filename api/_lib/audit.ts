import { createHash, createHmac, randomBytes } from "node:crypto";
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";
import type { AuditReportData } from "../../src/lib/audit-engine.js";
import { buildAuditReport } from "../../src/lib/audit-engine.js";

type AuditInput = {
  business: string;
  email: string;
  website: string;
  whatsapp?: string;
  industry: string;
  socials?: Array<{ platform: string; value: string }>;
};

function env(name: string): string {
  return (process.env[name] || "").trim();
}

function databaseConfig() {
  const base = env("SUPABASE_URL").replace(/\/+$/, "");
  const key = env("SUPABASE_SECRET_KEY") || env("SUPABASE_SERVICE_ROLE_KEY");
  if (!base || !key) throw new Error("Audit storage is not configured. Add SUPABASE_URL and a Supabase secret key to Vercel.");
  const parsed = new URL(base);
  if (parsed.protocol !== "https:") throw new Error("SUPABASE_URL must use HTTPS.");
  return { base, key };
}

export async function dbRequest(path: string, options: { method?: string; body?: unknown; prefer?: string } = {}): Promise<any> {
  const config = databaseConfig();
  const headers: Record<string, string> = { apikey: config.key, Accept: "application/json" };
  // Legacy service_role keys are JWTs. New sb_secret keys must be sent as apikey only.
  if (!config.key.startsWith("sb_secret_")) headers.Authorization = "Bearer " + config.key;
  if (options.body !== undefined) headers["Content-Type"] = "application/json";
  if (options.prefer) headers.Prefer = options.prefer;
  const response = await fetch(config.base + "/rest/v1/" + path, {
    method: options.method || "GET",
    headers,
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
    signal: AbortSignal.timeout(15000),
  });
  const text = await response.text();
  if (!response.ok) throw new Error("Audit database request failed (" + response.status + "). " + text.slice(0, 300));
  if (!text) return null;
  try { return JSON.parse(text); } catch { return text; }
}

export function sameOrigin(req: any): boolean {
  const origin = req.headers?.origin;
  const host = req.headers?.["x-forwarded-host"] || req.headers?.host;
  if (typeof origin !== "string" || typeof host !== "string") return false;
  try { return new URL(origin).host.toLowerCase() === host.toLowerCase(); } catch { return false; }
}

export function readCookie(req: any, name: string): string {
  const cookie = typeof req.headers?.cookie === "string" ? req.headers.cookie : "";
  const prefix = name + "=";
  const entry = cookie.split(";").map((part: string) => part.trim()).find((part: string) => part.startsWith(prefix));
  return entry ? entry.slice(prefix.length) : "";
}

export function tokenHash(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function hashSecret(): string {
  const secret = env("AUDIT_HASH_SECRET");
  if (secret.length < 32) throw new Error("AUDIT_HASH_SECRET must be at least 32 characters.");
  return secret;
}

export function hashIdentifier(label: string, value: string): string {
  return createHmac("sha256", hashSecret()).update(label + ":" + value).digest("hex");
}

function isPrivateIp(address: string): boolean {
  const version = isIP(address);
  if (version === 4) {
    const octets = address.split(".").map(Number);
    const a = octets[0], b = octets[1];
    return a === 0 || a === 10 || a === 127 || a >= 224 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 100 && b >= 64 && b <= 127);
  }
  if (version === 6) {
    const normalized = address.toLowerCase();
    if (normalized.startsWith("::ffff:")) return isPrivateIp(normalized.slice(7));
    return normalized === "::" || normalized === "::1" ||
      normalized.startsWith("fc") || normalized.startsWith("fd") ||
      normalized.startsWith("fe8") || normalized.startsWith("fe9") ||
      normalized.startsWith("fea") || normalized.startsWith("feb");
  }
  return true;
}

export async function validatePublicWebsite(value: string): Promise<string> {
  const raw = value.trim();
  if (!raw || raw.length > 2048) throw new Error("Enter a valid public website address.");
  let url: URL;
  try { url = new URL(/^https?:\/\//i.test(raw) ? raw : "https://" + raw); }
  catch { throw new Error("Enter a valid public website address."); }
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) {
    throw new Error("Only public HTTP or HTTPS website addresses are supported.");
  }
  if (url.port && !["80", "443"].includes(url.port)) throw new Error("Use the standard website port (80 or 443).");
  const host = url.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (!host || host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local") ||
      host.endsWith(".internal") || host.endsWith(".test") || host.endsWith(".invalid")) {
    throw new Error("Enter a public website address, not a private or local address.");
  }
  if (isIP(host)) {
    if (isPrivateIp(host)) throw new Error("Private network addresses cannot be audited.");
  } else {
    let addresses: Array<{ address: string; family: number }>;
    try { addresses = await lookup(host, { all: true, verbatim: true }); }
    catch { throw new Error("We could not resolve that website address. Check the URL and try again."); }
    if (!addresses.length || addresses.some((entry) => isPrivateIp(entry.address))) {
      throw new Error("That website does not resolve exclusively to public addresses.");
    }
  }
  url.hash = "";
  return url.toString();
}

export async function consumeRateLimit(email: string, ip: string): Promise<void> {
  const emailHash = hashIdentifier("email", email.toLowerCase());
  const ipHash = hashIdentifier("ip", ip || "unknown");
  const emailAllowed = await dbRequest("rpc/consume_audit_rate_limit", {
    method: "POST",
    body: { p_bucket_hash: "email:" + emailHash, p_limit: 3, p_window_seconds: 86400 },
  });
  if (emailAllowed !== true) throw new Error("This email address has reached the daily audit limit. Please try again tomorrow.");
  const ipAllowed = await dbRequest("rpc/consume_audit_rate_limit", {
    method: "POST",
    body: { p_bucket_hash: "ip:" + ipHash, p_limit: 10, p_window_seconds: 86400 },
  });
  if (ipAllowed !== true) throw new Error("This connection has reached the daily audit limit. Please try again tomorrow.");
}

export function requestIp(req: any): string {
  const forwarded = req.headers?.["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim()) return forwarded.split(",")[0].trim();
  return typeof req.headers?.["x-real-ip"] === "string" ? req.headers["x-real-ip"] : "unknown";
}

export function validateAuditInput(body: any): AuditInput {
  const business = typeof body?.business === "string" ? body.business.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const website = typeof body?.website === "string" ? body.website.trim() : "";
  const industry = typeof body?.industry === "string" ? body.industry.trim() : "";
  const whatsapp = typeof body?.whatsapp === "string" ? body.whatsapp.trim() : "";
  const socials = Array.isArray(body?.socials) ? body.socials.slice(0, 2).map((item: any) => ({
    platform: typeof item?.platform === "string" ? item.platform.slice(0, 24) : "",
    value: typeof item?.value === "string" ? item.value.slice(0, 160) : "",
  })) : [];
  if (business.length < 2 || business.length > 120) throw new Error("Enter a business name between 2 and 120 characters.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254) throw new Error("Enter a valid email address.");
  if (!website || website.length > 2048) throw new Error("Enter a valid website address.");
  if (!industry || industry.length > 100) throw new Error("Choose your business type.");
  if (whatsapp && !/^[+\d\s().-]{7,24}$/.test(whatsapp)) throw new Error("Enter a valid WhatsApp number, including country code.");
  const allowedPlatforms = ["Instagram", "Facebook", "TikTok"];
  if (socials.some((item: any) => !allowedPlatforms.includes(item.platform) || !item.value.trim())) {
    throw new Error("Check the social profile details and try again.");
  }
  if (body?.privacyConsent !== true) throw new Error("Please agree to the privacy notice before requesting your audit.");
  return { business, email, website, industry, whatsapp, socials };
}

export async function runPageSpeed(url: string, strategy: "mobile" | "desktop"): Promise<any> {
  const endpoint = new URL("https://pagespeedonline.googleapis.com/pagespeedonline/v5/runPagespeed");
  endpoint.searchParams.set("url", url);
  endpoint.searchParams.set("strategy", strategy);
  ["performance", "accessibility", "seo", "best-practices"].forEach((category) => endpoint.searchParams.append("category", category));
  const key = env("PAGESPEED_API_KEY");
  if (key) endpoint.searchParams.set("key", key);
  const response = await fetch(endpoint, { signal: AbortSignal.timeout(150000) });
  if (!response.ok) throw new Error("PageSpeed Insights returned " + response.status + ".");
  const payload = await response.json();
  if (!payload?.lighthouseResult) throw new Error("PageSpeed Insights did not return Lighthouse data.");
  return payload;
}

export async function runDecodo(url: string): Promise<string> {
  const key = env("DECODO_API_KEY");
  if (!key) throw new Error("Decodo is not configured.");
  const response = await fetch("https://data.decodo.com/v1/scrape", {
    method: "POST",
    headers: { Accept: "application/json", Authorization: "Bearer " + key, "Content-Type": "application/json" },
    body: JSON.stringify({ url, markdown: true, headless: "html" }),
    signal: AbortSignal.timeout(155000),
  });
  if (!response.ok) throw new Error("Decodo returned " + response.status + ".");
  const payload: any = await response.json();
  if (payload?.status === "failed") throw new Error("Decodo could not retrieve the website.");
  const page = Array.isArray(payload?.results) ? payload.results[0] : null;
  if (!page || (typeof page.status_code === "number" && (page.status_code < 200 || page.status_code >= 400))) {
    throw new Error("The website did not return a successful page response.");
  }
  const content = typeof page.content === "string" ? page.content : "";
  if (!content.trim()) throw new Error("Decodo returned no readable website content.");
  return content.slice(0, 180000);
}

export async function createReport(website: string): Promise<AuditReportData> {
  const [mobileResult, desktopResult, scrapeResult] = await Promise.allSettled([
    runPageSpeed(website, "mobile"),
    runPageSpeed(website, "desktop"),
    runDecodo(website),
  ]);
  const mobile = mobileResult.status === "fulfilled" ? mobileResult.value?.lighthouseResult || null : null;
  const desktop = desktopResult.status === "fulfilled" ? desktopResult.value?.lighthouseResult || null : null;
  const scrapedMarkdown = scrapeResult.status === "fulfilled" ? scrapeResult.value : null;
  const pageSpeedAvailable = !!(mobile || desktop);
  const decodoAvailable = !!scrapedMarkdown;
  const report = buildAuditReport({ website, mobile, desktop, scrapedMarkdown, pageSpeedAvailable, decodoAvailable });
  if (!pageSpeedAvailable && !decodoAvailable) {
    const errors = [mobileResult, desktopResult, scrapeResult]
      .filter((result) => result.status === "rejected")
      .map((result: any) => result.reason instanceof Error ? result.reason.message : "Provider request failed.");
    throw new Error(errors[0] || "The audit providers did not return usable data.");
  }
  return report;
}

export function setAuditCookie(res: any, token: string): void {
  res.setHeader("Set-Cookie", "nsm_audit_access=" + token + "; Path=/api/audit; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000");
}

export async function getAuthorizedAudit(id: string, req: any): Promise<any | null> {
  const token = readCookie(req, "nsm_audit_access");
  if (!token || token.length > 200) return null;
  const hash = tokenHash(token);
  const rows = await dbRequest(
    "audit_requests?id=eq." + encodeURIComponent(id) + "&access_token_hash=eq." + hash +
    "&select=id,status,report,business_name,website_url,industry,created_at,failure_reason",
  );
  return Array.isArray(rows) && rows.length ? rows[0] : null;
}

export function newAccessToken(): string {
  return randomBytes(48).toString("hex");
}
