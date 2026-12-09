import { randomUUID } from "node:crypto";
import {
  consumeRateLimit,
  createReport,
  dbRequest,
  getAuthorizedAudit,
  hashIdentifier,
  newAccessToken,
  requestIp,
  sameOrigin,
  setAuditCookie,
  tokenHash,
  validateAuditInput,
  validatePublicWebsite,
} from "./_lib/audit";

function sendError(res: any, status: number, message: string) {
  return res.status(status).json({ error: message });
}

function parseBody(body: any): any {
  if (typeof body === "string") {
    try { return JSON.parse(body); } catch { return {}; }
  }
  return body || {};
}

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "private, no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "same-origin");

  if (req.method === "GET") {
    const id = typeof req.query?.id === "string" ? req.query.id : "";
    if (!/^[0-9a-f-]{36}$/i.test(id)) return sendError(res, 400, "A valid audit reference is required.");
    try {
      const audit = await getAuthorizedAudit(id, req);
      if (!audit) return sendError(res, 404, "This report link is no longer available. Please request a new audit.");
      if (audit.status === "processing") return res.status(202).json({ status: "processing", auditId: audit.id });
      if (audit.status === "failed") return sendError(res, 502, audit.failure_reason || "The audit could not be completed.");
      return res.status(200).json({
        status: audit.status,
        auditId: audit.id,
        report: audit.report,
        intake: { business: audit.business_name, website: audit.website_url, industry: audit.industry },
      });
    } catch (error) {
      return sendError(res, 503, error instanceof Error ? error.message : "Audit storage is unavailable.");
    }
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return sendError(res, 405, "Method not allowed.");
  }
  if (!sameOrigin(req)) return sendError(res, 403, "Request origin rejected.");

  const body = parseBody(req.body);
  try {
    const input = validateAuditInput(body);
    const website = await validatePublicWebsite(input.website);
    await consumeRateLimit(input.email, requestIp(req));

    const accessToken = newAccessToken();
    const auditId = randomUUID();
    const emailHash = tokenHash(input.email.toLowerCase());
    const ipHash = tokenHash(requestIp(req) || "unknown");

    await dbRequest("audit_requests", {
      method: "POST",
      prefer: "return=minimal",
      body: {
        id: auditId,
        business_name: input.business,
        email: input.email,
        email_hash: emailHash,
        ip_hash: ipHash,
        website_url: website,
        industry: input.industry,
        whatsapp: input.whatsapp || null,
        social_profiles: input.socials || [],
        privacy_consent_at: new Date().toISOString(),
        access_token_hash: tokenHash(accessToken),
        status: "processing",
      },
    });
    setAuditCookie(res, accessToken);

    try {
      const report = await createReport(website);
      const status = report.sources.pageSpeed && report.sources.decodo ? "completed" : "partial";
      await dbRequest("audit_requests?id=eq." + auditId, {
        method: "PATCH",
        prefer: "return=minimal",
        body: { status, report, failure_reason: null, updated_at: new Date().toISOString() },
      });
      return res.status(200).json({ status, auditId, report });
    } catch (error) {
      const message = error instanceof Error ? error.message : "The audit providers did not return usable data.";
      await dbRequest("audit_requests?id=eq." + auditId, {
        method: "PATCH",
        prefer: "return=minimal",
        body: { status: "failed", failure_reason: message.slice(0, 500), updated_at: new Date().toISOString() },
      }).catch(() => null);
      return sendError(res, 502, "We could not complete the website checks. " + message);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "We could not start the audit.";
    if (message.includes("daily audit limit")) return sendError(res, 429, message);
    if (message.includes("not configured") || message.includes("AUDIT_HASH_SECRET") || message.includes("database request failed")) {
      return sendError(res, 503, message);
    }
    return sendError(res, 400, message);
  }
}
