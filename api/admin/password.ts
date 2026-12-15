import { saveAdminPassword, hashAdminPassword } from "../_lib/admin-credentials";
import { createHmac, timingSafeEqual } from "node:crypto";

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
  if (!hasSession(req)) return res.status(401).json({ error: "Sign in before changing your password." });
  const password = typeof req.body?.password === "string" ? req.body.password : "";
  if (password.length < 12 || password.length > 256 || !/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/\\d/.test(password) || !/[^A-Za-z0-9]/.test(password)) {
    return res.status(400).json({ error: "Use at least 12 characters with uppercase, lowercase, a number and a special character." });
  }
  try {
    await saveAdminPassword(hashAdminPassword(password));
    return res.status(200).json({ updated: true });
  } catch (error) {
    console.error("Admin password update failed:", error);
    return res.status(503).json({ error: "Password could not be saved to the private credential store." });
  }
}
