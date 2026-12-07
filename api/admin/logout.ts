function sameOrigin(req: any): boolean {
  const origin = req.headers.origin;
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  if (!origin || !host) return false;
  try { return new URL(origin).host.toLowerCase() === String(host).toLowerCase(); } catch { return false; }
}

export default function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' });
  if (!sameOrigin(req)) return res.status(403).json({ error: 'Request origin rejected.' });
  res.setHeader('Set-Cookie', 'nsm_admin_session=; Path=/api/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=0');
  return res.status(200).json({ authenticated: false });
}
