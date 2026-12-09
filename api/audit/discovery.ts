import { dbRequest, getAuthorizedAudit, sameOrigin } from "../_lib/audit";

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "private, no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }
  if (!sameOrigin(req)) return res.status(403).json({ error: "Request origin rejected." });

  const body = typeof req.body === "string" ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })() : (req.body || {});
  const id = typeof body.auditId === "string" ? body.auditId : "";
  if (!/^[0-9a-f-]{36}$/i.test(id)) return res.status(400).json({ error: "A valid audit reference is required." });

  const list = (value: unknown) => Array.isArray(value)
    ? value.filter((item) => typeof item === "string").slice(0, 10).map((item) => item.slice(0, 160))
    : [];
  const discovery = {
    bottlenecks: list(body.bottlenecks),
    journey: list(body.journey),
    improvements: list(body.improvements),
    timeline: typeof body.timeline === "string" ? body.timeline.slice(0, 80) : "",
    notes: typeof body.notes === "string" ? body.notes.slice(0, 2000) : "",
    submittedAt: new Date().toISOString(),
  };

  try {
    const audit = await getAuthorizedAudit(id, req);
    if (!audit || !["completed", "partial"].includes(audit.status)) return res.status(404).json({ error: "The audit could not be found." });
    await dbRequest("audit_requests?id=eq." + id, {
      method: "PATCH",
      prefer: "return=minimal",
      body: { discovery, updated_at: new Date().toISOString() },
    });
    return res.status(200).json({ saved: true });
  } catch {
    return res.status(503).json({ error: "We could not save the discovery answers. You can still continue." });
  }
}
