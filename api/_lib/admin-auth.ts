import { createHmac, scryptSync, timingSafeEqual } from 'node:crypto';

const COOKIE_NAME = 'nsm_admin_session';
const SESSION_SECONDS = 4 * 60 * 60;

type RequestLike = { headers: Record<string, string | string[] | undefined> };

function getHeader(req: RequestLike, name: string): string {
  const value = req.headers[name.toLowerCase()];
  return Array.isArray(value) ? value[0] || '' : value || '';
}

function getSecret(name: string, minimumLength = 32): string {
  const value = process.env[name] || '';
  if (value.length < minimumLength) throw new Error(name + ' is not configured securely.');
  return value;
}

function safeEqual(left: Buffer, right: Buffer): boolean {
  return left.length === right.length && timingSafeEqual(left, right);
}

function decodeBase32(input: string): Buffer {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const clean = input.toUpperCase().replace(/=+$/g, '').replace(/[^A-Z2-7]/g, '');
  let bits = '';
  for (const char of clean) {
    const value = alphabet.indexOf(char);
    if (value < 0) throw new Error('Invalid authenticator secret.');
    bits += value.toString(2).padStart(5, '0');
  }
  const bytes: number[] = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) bytes.push(parseInt(bits.slice(i, i + 8), 2));
  return Buffer.from(bytes);
}

function verifyTotp(secret: string, token: string): boolean {
  if (!/^\d{6}$/.test(token)) return false;
  const key = decodeBase32(secret);
  const now = Math.floor(Date.now() / 1000 / 30);
  for (let offset = -1; offset <= 1; offset += 1) {
    const message = Buffer.alloc(8);
    message.writeBigUInt64BE(BigInt(now + offset));
    const digest = createHmac('sha1', key).update(message).digest();
    const index = digest[digest.length - 1] & 0x0f;
    const binary = ((digest[index] & 0x7f) << 24)
      | ((digest[index + 1] & 0xff) << 16)
      | ((digest[index + 2] & 0xff) << 8)
      | (digest[index + 3] & 0xff);
    const expected = String(binary % 1_000_000).padStart(6, '0');
    if (safeEqual(Buffer.from(expected), Buffer.from(token))) return true;
  }
  return false;
}

export function verifyAdminCredentials(password: string, code: string): boolean {
  const parts = (process.env.ADMIN_PASSWORD_HASH || '').split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') throw new Error('ADMIN_PASSWORD_HASH is not configured.');
  const salt = Buffer.from(parts[1], 'hex');
  const expected = Buffer.from(parts[2], 'hex');
  if (salt.length < 16 || expected.length < 32) throw new Error('ADMIN_PASSWORD_HASH is invalid.');
  const actual = scryptSync(password, salt, expected.length);
  const passwordValid = safeEqual(actual, expected);
  const totpSecret = process.env.ADMIN_TOTP_SECRET || '';
  if (!totpSecret) throw new Error('ADMIN_TOTP_SECRET is not configured.');
  const codeValid = verifyTotp(totpSecret, code);
  return passwordValid && codeValid;
}

export function assertSameOrigin(req: RequestLike): boolean {
  const origin = getHeader(req, 'origin');
  const host = getHeader(req, 'x-forwarded-host') || getHeader(req, 'host');
  if (!origin || !host) return false;
  try {
    return new URL(origin).host.toLowerCase() === host.toLowerCase();
  } catch {
    return false;
  }
}

function sign(value: string): string {
  return createHmac('sha256', getSecret('ADMIN_SESSION_SECRET')).update(value).digest('base64url');
}

export function createAdminSession(): string {
  const payload = Buffer.from(JSON.stringify({
    role: 'admin',
    exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS,
  })).toString('base64url');
  return payload + '.' + sign(payload);
}

export function hasAdminSession(req: RequestLike): boolean {
  const cookie = getHeader(req, 'cookie');
  const entry = cookie.split(';').map((part) => part.trim()).find((part) => part.startsWith(COOKIE_NAME + '='));
  if (!entry) return false;
  const token = entry.slice(COOKIE_NAME.length + 1);
  const [payload, signature] = token.split('.');
  if (!payload || !signature) return false;
  try {
    if (!safeEqual(Buffer.from(sign(payload)), Buffer.from(signature))) return false;
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as { role?: string; exp?: number };
    return data.role === 'admin' && typeof data.exp === 'number' && data.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

export function setAdminCookie(res: { setHeader: (name: string, value: string) => void }, token: string): void {
  res.setHeader('Set-Cookie', COOKIE_NAME + '=' + token + '; Path=/api/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=' + SESSION_SECONDS);
}

export function clearAdminCookie(res: { setHeader: (name: string, value: string) => void }): void {
  res.setHeader('Set-Cookie', COOKIE_NAME + '=; Path=/api/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=0');
}
