import { sameOrigin } from "./_lib/audit.js";
import { enquiriesDbRequest } from "./_lib/enquiries-db.js";
import { handlePromoRequest } from "./_lib/promo.js";

function clean(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function sendError(res: any, status: number, message: string) {
  return res.status(status).json({ error: message });
}

export default async function handler(req: any, res: any) {
  if (typeof req.query?.promo === "string") return handlePromoRequest(req, res, req.query.promo);
  res.setHeader("Cache-Control", "private, no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return sendError(res, 405, "Method not allowed.");
  }
  if (!sameOrigin(req)) return sendError(res, 403, "Request origin rejected.");

  const body = typeof req.body === "string"
    ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })()
    : (req.body || {});
  if (clean(body.website, 200)) return res.status(200).json({ ok: true });

  const name = clean(body.name, 100);
  const service = clean(body.service, 120);
  const businessName = clean(body.businessName, 160);
  const summary = clean(body.summary, 5000);
  const preference = clean(body.contactPreference, 20);
  const email = clean(body.email, 254).toLowerCase();
  const phone = clean(body.phone, 40);

  if (name.length < 2) return sendError(res, 400, "Please enter your name.");
  if (!["Website & digital presence", "Growth & lead generation", "Business systems & automation", "Something else"].includes(service)) {
    return sendError(res, 400, "Please choose what you would like to work on.");
  }
  if (summary.length < 12) return sendError(res, 400, "Please add a short description so we understand what you need.");
  if (!["email", "phone", "both"].includes(preference)) return sendError(res, 400, "Please choose how you would like us to reach you.");

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validPhone = /^[+()\d\s.-]{7,40}$/.test(phone) && phone.replace(/\D/g, "").length >= 7;
  if ((preference === "email" || preference === "both") && !validEmail) return sendError(res, 400, "Please enter a valid email address.");
  if ((preference === "phone" || preference === "both") && !validPhone) return sendError(res, 400, "Please enter a valid phone or WhatsApp number.");

  try {
    await enquiriesDbRequest("enquiries", {
      method: "POST",
      body: {
        service,
        description: summary,
        business_name: businessName || null,
        contact_name: name,
        contact_preference: preference,
        email: preference === "phone" ? null : email,
        phone: preference === "email" ? null : phone,
      },
      prefer: "return=minimal",
    });
    return res.status(201).json({ ok: true });
  } catch (error) {
    console.error("Project enquiry could not be stored:", error);
    return sendError(res, 503, "We could not save your enquiry right now. Please try again in a moment.");
  }
}
