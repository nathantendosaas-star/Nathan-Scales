import { createHmac, timingSafeEqual } from "node:crypto";
import { enquiriesDbRequest } from "../_lib/enquiries-db";

function hasAdminSession(req: any): boolean {
  const cookie = typeof req.headers?.cookie === "string" ? req.headers.cookie : "";
  const entry = cookie.split(";").map((part: string) => part.trim()).find((part: string) => part.startsWith("nsm_admin_session="));
  if (!entry) return false;
  const [payload, signature] = entry.slice("nsm_admin_session=".length).split(".");
  const secret = process.env.ADMIN_SESSION_SECRET || "";
  if (!payload || !signature || secret.length < 32) return false;
  try {
    const expected = createHmac("sha256", secret).update(payload).digest();
    const supplied = Buffer.from(signature, "base64url");
    if (expected.length !== supplied.length || !timingSafeEqual(expected, supplied)) return false;
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { role?: string; exp?: number };
    return data.role === "admin" && typeof data.exp === "number" && data.exp > Math.floor(Date.now() / 1000);
  } catch { return false; }
}

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "private, no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Robots-Tag", "noindex, nofollow, noarchive, nosnippet");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed." });
  }
  if (!hasAdminSession(req)) return res.status(401).json({ error: "Admin sign-in required." });

  try {
    const registrations = await enquiriesDbRequest(
      "promo_registrations?select=id,email,status,verified_at,created_at,updated_at,promo_campaigns(title,code,slug)&order=created_at.desc&limit=500",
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
