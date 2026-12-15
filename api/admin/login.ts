import { createHmac, pbkdf2Sync, timingSafeEqual } from 'node:crypto';

const COOKIE_NAME = 'nsm_admin_session';
const SESSION_SECONDS = 4 * 60 * 60;

function equal(a: Buffer, b: Buffer): boolean {
  return a.length === b.length && timingSafeEqual(a, b);
}
function base32(value: string): Buffer {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const clean = value.toUpperCase().replace(/=+$/g, '').replace(/[^A-Z2-7]/g, '');
  let bits = '';
  for (const char of clean) bits += alphabet.indexOf(char).toString(2).padStart(5, '0');
  const bytes: number[] = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) bytes.push(parseInt(bits.slice(i, i + 8), 2));
  return Buffer.from(bytes);
}
function verifyTotp(secret: string, code: string): boolean {
  if (!/^\d{6}$/.test(code)) return false;
  const key = base32(secret);
  const current = Math.floor(Date.now() / 1000 / 30);
  for (let offset = -1; offset <= 1; offset += 1) {
    const message = Buffer.alloc(8);
    message.writeBigUInt64BE(BigInt(current + offset));
    const digest = createHmac('sha1', key).update(message).digest();
    const position = digest[digest.length - 1] & 15;
    const value = ((digest[position] & 127) << 24) | ((digest[position + 1] & 255) << 16) | ((digest[position + 2] & 255) << 8) | (digest[position + 3] & 255);
    if (equal(Buffer.from(String(value % 1000000).padStart(6, '0')), Buffer.from(code))) return true;
  }
  return false;
}
function verifyPassword(password: string): boolean {
  const parts = (process.env.ADMIN_PASSWORD_HASH || '').split('$');
  if (parts.length !== 4 || parts[0] !== 'pbkdf2') throw new Error('ADMIN_PASSWORD_HASH is not configured.');
  const iterations = Number(parts[1]);
  if (!Number.isInteger(iterations) || iterations < 200000 || iterations > 1000000) throw new Error('ADMIN_PASSWORD_HASH has an invalid work factor.');
  const salt = Buffer.from(parts[2], 'base64url');
  const expected = Buffer.from(parts[3], 'base64url');
  if (salt.length < 16 || expected.length < 32) throw new Error('ADMIN_PASSWORD_HASH is invalid.');
  return equal(pbkdf2Sync(password, salt, iterations, expected.length, 'sha256'), expected);
}
function sameOrigin(req: any): boolean {
  const origin = req.headers.origin;
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  if (!origin || !host) return false;
  try { return new URL(origin).host.toLowerCase() === String(host).toLowerCase(); } catch { return false; }
}
function sign(payload: string): string {
  const secret = process.env.ADMIN_SESSION_SECRET || '';
  if (secret.length < 32) throw new Error('ADMIN_SESSION_SECRET is not configured securely.');
  return createHmac('sha256', secret).update(payload).digest('base64url');
}
function createSession(): string {
  const payload = Buffer.from(JSON.stringify({ role: 'admin', exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS })).toString('base64url');
  return payload + '.' + sign(payload);
}

export default function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' });
  if (!sameOrigin(req)) return res.status(403).json({ error: 'Request origin rejected.' });
  const mode = req.body?.mode === 'authenticator' ? 'authenticator' : 'password';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const code = typeof req.body?.code === 'string' ? req.body.code.trim() : '';
  if (!/^\d{6}$/.test(code)) {
    return res.status(400).json({ error: 'Enter the current six-digit Google Authenticator code.' });
  }
  if (mode === 'password' && (password.length < 12 || password.length > 256 || !/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/\d/.test(password) || !/[^A-Za-z0-9]/.test(password))) {
    return res.status(400).json({ error: 'Enter your admin password and current six-digit authenticator code.' });
  }
  try {
    const totpSecret = process.env.ADMIN_TOTP_SECRET || '';
    if (!totpSecret) throw new Error('ADMIN_TOTP_SECRET is not configured.');
    const codeValid = verifyTotp(totpSecret, code);
    const passwordValid = mode === 'authenticator' ? true : verifyPassword(password);
    if (!passwordValid || !codeValid) return res.status(401).json({ error: 'The sign-in details were not accepted.' });
    res.setHeader('Set-Cookie', COOKIE_NAME + '=' + createSession() + '; Path=/api/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=' + SESSION_SECONDS);
    return res.status(200).json({ authenticated: true });
  } catch (error) {
    return res.status(503).json({ error: error instanceof Error ? error.message : 'Admin authentication is not configured.' });
  }
}
