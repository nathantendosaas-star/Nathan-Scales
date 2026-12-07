import { assertSameOrigin, clearAdminCookie } from '../_lib/admin-auth.ts';

export default function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' });
  if (!assertSameOrigin(req)) return res.status(403).json({ error: 'Request origin rejected.' });
  clearAdminCookie(res);
  return res.status(200).json({ authenticated: false });
}
