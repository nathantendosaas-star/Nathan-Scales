import { createHmac, timingSafeEqual } from 'node:crypto';

function hasSession(req: any): boolean {
  const cookie = typeof req.headers.cookie === 'string' ? req.headers.cookie : '';
  const entry = cookie.split(';').map((part: string) => part.trim()).find((part: string) => part.startsWith('nsm_admin_session='));
  if (!entry) return false;
  const [payload, signature] = entry.slice('nsm_admin_session='.length).split('.');
  const secret = process.env.ADMIN_SESSION_SECRET || '';
  if (!payload || !signature || secret.length < 32) return false;
  try {
    const expected = createHmac('sha256', secret).update(payload).digest();
    const supplied = Buffer.from(signature, 'base64url');
    if (expected.length !== supplied.length || !timingSafeEqual(expected, supplied)) return false;
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as { role?: string; exp?: number };
    return data.role === 'admin' && typeof data.exp === 'number' && data.exp > Math.floor(Date.now() / 1000);
  } catch { return false; }
}

export default function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed.' });
  return res.status(200).json({ authenticated: hasSession(req) });
}
