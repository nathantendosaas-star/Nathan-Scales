import { assertSameOrigin, createAdminSession, setAdminCookie, verifyAdminCredentials } from '../_lib/admin-auth.ts';

export default async function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' });
  if (!assertSameOrigin(req)) return res.status(403).json({ error: 'Request origin rejected.' });

  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const code = typeof req.body?.code === 'string' ? req.body.code.trim() : '';
  if (!password || password.length > 256 || !/^\d{6}$/.test(code)) {
    return res.status(400).json({ error: 'Enter your password and current six-digit authenticator code.' });
  }

  try {
    if (!verifyAdminCredentials(password, code)) {
      return res.status(401).json({ error: 'The credentials were not accepted.' });
    }
    setAdminCookie(res, createAdminSession());
    return res.status(200).json({ authenticated: true });
  } catch (error) {
    return res.status(503).json({
      error: error instanceof Error ? error.message : 'Admin authentication is not configured.',
    });
  }
}
