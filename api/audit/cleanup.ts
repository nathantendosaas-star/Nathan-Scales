import { timingSafeEqual } from "node:crypto";
import { dbRequest } from "../_lib/audit";
import { enquiriesDbRequest } from "../_lib/enquiries-db.js";

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const secret = (process.env.CRON_SECRET || "").trim();
  const authorization = typeof req.headers?.authorization === "string" ? req.headers.authorization : "";
  const expected = Buffer.from("Bearer " + secret);
  const supplied = Buffer.from(authorization);
  if (!secret || expected.length !== supplied.length || !timingSafeEqual(expected, supplied)) {
    return res.status(401).json({ error: "Scheduled cleanup authorization required." });
  }

  try {
    const now = encodeURIComponent(new Date().toISOString());
    const stale = encodeURIComponent(new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString());
    await dbRequest("audit_requests?expires_at=lt." + now, { method: "DELETE", prefer: "return=minimal" });
    await dbRequest("audit_rate_limits?updated_at=lt." + stale, { method: "DELETE", prefer: "return=minimal" });
    if (process.env.NSM_ENQUIRIES_RETENTION_ENABLED === "true") {
      const enquiryCutoff = encodeURIComponent(new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString());
      await enquiriesDbRequest("enquiries?status=in.(closed,archived)&updated_at=lt." + enquiryCutoff, {
        method: "DELETE",
        prefer: "return=minimal",
      });
    }
    return res.status(200).json({ ok: true, cleanedAt: new Date().toISOString() });
  } catch {
    return res.status(503).json({ error: "Audit retention cleanup could not complete." });
  }
}
