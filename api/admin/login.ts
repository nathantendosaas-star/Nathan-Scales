import { createHmac } from "node:crypto";
import { getAdminCredentials, verifyAdminPassword, verifyAdminTotp } from "../_lib/admin-credentials";

const COOKIE_NAME = "nsm_admin_session";
const SESSION_SECONDS = 4 * 60 * 60;
function sameOrigin(req: any): boolean {
  const origin = req.headers.origin;
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  if (!origin || !host) return false;
  try { return new URL(origin).host.toLowerCase() === String(host).toLowerCase(); } catch { return false; }
}
function createSession(): string {
  const secret = process.env.ADMIN_SESSION_SECRET || "";
  if (secret.length < 32) throw new Error("ADMIN_SESSION_SECRET is not configured securely.");
  const payload = Buffer.from(JSON.stringify({ role: "admin", exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS })).toString("base64url");
  const signature = createHmac("sha256", secret).update(payload).digest("base64url");
  return payload + "." + signature;
}
export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed." });
  if (!sameOrigin(req)) return res.status(403).json({ error: "Request origin rejected." });
  const mode = req.body?.mode === "authenticator" ? "authenticator" : "password";
  const password = typeof req.body?.password === "string" ? req.body.password : "";
  const code = typeof req.body?.code === "string" ? req.body.code.trim() : "";
  if (!/^\\d{6}$/.test(code)) return res.status(400).json({ error: "Enter the current six-digit Google Authenticator code." });
  if (mode === "password" && (password.length < 12 || password.length > 256)) return res.status(400).json({ error: "Enter your admin password." });
  try {
    const credentials = await getAdminCredentials();
    const codeValid = verifyAdminTotp(credentials.totp_secret, code);
    const passwordValid = mode === "authenticator" || verifyAdminPassword(password, credentials.password_hash);
    if (!passwordValid || !codeValid) return res.status(401).json({ error: "The sign-in details were not accepted." });
    res.setHeader("Set-Cookie", COOKIE_NAME + "=" + createSession() + "; Path=/api/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=" + SESSION_SECONDS);
    return res.status(200).json({ authenticated: true });
  } catch (error) {
    console.error("Admin login failed:", error);
    return res.status(503).json({ error: "Admin authentication is not configured. Check the private database connection." });
  }
}
