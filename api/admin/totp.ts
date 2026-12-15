import { createHmac, timingSafeEqual } from "node:crypto";
import { activatePendingTotpSecret, generateTotpSecret, getPendingTotpSecret, setPendingTotpSecret, verifyAdminTotp } from "../_lib/admin-credentials";
function sameOrigin(req: any): boolean {
  const origin = req.headers.origin;
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  if (!origin || !host) return false;
  try { return new URL(origin).host.toLowerCase() === String(host).toLowerCase(); } catch { return false; }
}
function hasSession(req: any): boolean {
  const cookie = typeof req.headers.cookie === "string" ? req.headers.cookie : "";
  const entry = cookie.split(";").map((part: string) => part.trim()).find((part: string) => part.startsWith("nsm_admin_session="));
  if (!entry) return false;
  const [payload, signature] = entry.slice("nsm_admin_session=".length).split(".");
  const secret = process.env.ADMIN_SESSION_SECRET || "";
  if (!payload || !signature || secret.length < 32) return false;
  try {
    const expected = createHmac("sha256", secret).update(payload).digest();
    const supplied = Buffer.from(signature, "base64url");
    if (expected.length !== supplied.length || !timingSafeEqual(expected, supplied)) return false;
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return data.role === "admin" && typeof data.exp === "number" && data.exp > Math.floor(Date.now() / 1000);
  } catch { return false; }
}
export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "private, no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed." });
  if (!sameOrigin(req)) return res.status(403).json({ error: "Request origin rejected." });
  if (!hasSession(req)) return res.status(401).json({ error: "Sign in before changing authenticator settings." });
  try {
    const action = req.body?.action;
    if (action === "setup") {
      const secret = generateTotpSecret();
      await setPendingTotpSecret(secret);
      const issuer = "Nathan%20Scales%20Marketing";
      const label = "Nathan%20Scales%20Admin";
      const otpauth = "otpauth://totp/" + issuer + ":" + label + "?secret=" + secret + "&issuer=" + issuer + "&algorithm=SHA1&digits=6&period=30";
      return res.status(200).json({ secret, otpauth });
    }
    if (action === "verify") {
      const code = typeof req.body?.code === "string" ? req.body.code.trim() : "";
      const pending = await getPendingTotpSecret();
      if (!pending) return res.status(409).json({ error: "Generate a new authenticator setup key first." });
      if (!verifyAdminTotp(pending, code)) return res.status(400).json({ error: "That code is not valid yet. Check the key and try the current six-digit code." });
      await activatePendingTotpSecret(pending);
      return res.status(200).json({ verified: true });
    }
    return res.status(400).json({ error: "Choose a valid authenticator action." });
  } catch (error) {
    console.error("Admin authenticator update failed:", error);
    return res.status(503).json({ error: "Authenticator settings could not be saved." });
  }
}
