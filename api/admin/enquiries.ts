import { createHmac, timingSafeEqual } from "node:crypto";
import { sameOrigin } from "../_lib/audit.js";
import { enquiriesDbRequest } from "../_lib/enquiries-db.js";
import { handleAdminPromoList } from "../_lib/promo.js";

const statuses = ["new", "contacted", "qualified", "closed", "archived"];

function hasAdminSession(req: any): boolean {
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
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { role?: string; exp?: number };
    return data.role === "admin" && typeof data.exp === "number" && data.exp > Math.floor(Date.now() / 1000);
  } catch { return false; }
}

function fail(res: any, status: number, message: string) {
  return res.status(status).json({ error: message });
}

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "private, no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (!["GET", "PATCH"].includes(req.method)) {
    res.setHeader("Allow", "GET, PATCH");
    return fail(res, 405, "Method not allowed.");
  }
  if (!hasAdminSession(req)) return fail(res, 401, "Admin sign-in required.");
  if (req.method === "PATCH" && !sameOrigin(req)) return fail(res, 403, "Request origin rejected.");

  try {
    if (req.method === "GET") {
      if (req.query?.view === "promos") return await handleAdminPromoList(res);
      const rows = await enquiriesDbRequest("enquiries?select=id,created_at,updated_at,service,description,business_name,contact_name,contact_preference,email,phone,status,notes&order=created_at.desc&limit=100");
      return res.status(200).json({ enquiries: Array.isArray(rows) ? rows : [] });
    }

    const body = typeof req.body === "string" ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })() : (req.body || {});
    const id = typeof body.id === "string" ? body.id.trim() : "";
    const status = typeof body.status === "string" ? body.status : "";
    const notes = typeof body.notes === "string" ? body.notes : "";
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) return fail(res, 400, "Invalid enquiry.");
    if (!statuses.includes(status)) return fail(res, 400, "Choose a valid enquiry status.");
    if (notes.length > 10000) return fail(res, 400, "Notes are too long.");
    const updated = await enquiriesDbRequest("enquiries?id=eq." + encodeURIComponent(id) + "&select=id,created_at,updated_at,service,description,business_name,contact_name,contact_preference,email,phone,status,notes", {
      method: "PATCH",
      body: { status, notes: notes.trim() || null },
      prefer: "return=representation",
    });
    if (!Array.isArray(updated) || !updated.length) return fail(res, 404, "Enquiry not found.");
    return res.status(200).json({ enquiry: updated[0] });
  } catch (error) {
    console.error("Admin enquiries request failed:", error);
    return fail(res, 503, "Enquiries could not be loaded or saved. Check the private database configuration.");
  }
}
