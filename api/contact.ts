import { sameOrigin } from './_lib/audit';

function clean(value: unknown, maxLength: number): string {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character] || character);
}

function sendError(res: any, status: number, message: string) {
  return res.status(status).json({ error: message });
}

export default async function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'private, no-store, max-age=0');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendError(res, 405, 'Method not allowed.');
  }
  if (!sameOrigin(req)) return sendError(res, 403, 'Request origin rejected.');

  const body = typeof req.body === 'string'
    ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })()
    : (req.body || {});

  // Quietly accept bot submissions without sending them anywhere.
  if (clean(body.website, 200)) return res.status(200).json({ ok: true });

  const name = clean(body.name, 100);
  const service = clean(body.service, 100);
  const businessName = clean(body.businessName, 120);
  const summary = clean(body.summary, 1200);
  const preference = clean(body.contactPreference, 20);
  const email = clean(body.email, 254);
  const phone = clean(body.phone, 30);

  if (name.length < 2) return sendError(res, 400, 'Please enter your name.');
  if (!['Website & digital presence', 'Growth & lead generation', 'Business systems & automation', 'Something else'].includes(service)) {
    return sendError(res, 400, 'Please choose what you would like to work on.');
  }
  if (summary.length < 12) return sendError(res, 400, 'Please add a short description so we understand what you need.');
  if (!['email', 'phone', 'both'].includes(preference)) return sendError(res, 400, 'Please choose how you would like us to reach you.');

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validPhone = /^[+()\d\s.-]{7,30}$/.test(phone) && phone.replace(/\D/g, '').length >= 7;
  if ((preference === 'email' || preference === 'both') && !validEmail) return sendError(res, 400, 'Please enter a valid email address.');
  if ((preference === 'phone' || preference === 'both') && !validPhone) return sendError(res, 400, 'Please enter a valid phone or WhatsApp number.');

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || 'nathanscales.marketing@gmail.com';
  if (!apiKey || !from) {
    return sendError(res, 503, 'The enquiry service is not fully configured yet. Please email nathanscales.marketing@gmail.com directly.');
  }

  const submittedAt = new Date().toISOString();
  const rows = [
    ['Name', name],
    ['Business', businessName || 'Not provided'],
    ['Interested in', service],
    ['Preferred contact', preference === 'phone' ? 'Phone / WhatsApp' : preference === 'both' ? 'Email and phone / WhatsApp' : 'Email'],
    ['Email', email || 'Not provided'],
    ['Phone / WhatsApp', phone || 'Not provided'],
    ['Project brief', summary],
    ['Received', submittedAt],
  ];
  const text = rows.map(([label, value]) => label + ': ' + value).join('\n');
  const html = '<div style="font-family:Arial,sans-serif;color:#212529;max-width:640px;margin:0 auto">'
    + '<p style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#697278">Nathan Scales Marketing / New enquiry</p>'
    + '<h1 style="font-size:28px;line-height:1.1">A new project enquiry</h1>'
    + '<table style="width:100%;border-collapse:collapse">'
    + rows.map(([label, value]) => '<tr><th align="left" style="width:150px;padding:12px 10px;border-top:1px solid #ddd;font-size:12px;color:#697278">' + escapeHtml(label) + '</th><td style="padding:12px 10px;border-top:1px solid #ddd;font-size:13px;white-space:pre-wrap">' + escapeHtml(value) + '</td></tr>').join('')
    + '</table></div>';

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: 'New project enquiry — ' + name,
        text,
        html,
        ...(validEmail ? { reply_to: email } : {}),
      }),
    });
    if (!response.ok) {
      const detail = await response.text().catch(() => '');
      console.error('Contact email provider rejected enquiry:', response.status, detail.slice(0, 300));
      return sendError(res, 502, 'We could not send your enquiry right now. Please try again or email us directly.');
    }
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Contact enquiry delivery failed:', error);
    return sendError(res, 502, 'We could not send your enquiry right now. Please try again or email us directly.');
  }
}
