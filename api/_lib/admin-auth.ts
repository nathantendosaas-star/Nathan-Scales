const COOKIE_NAME = 'nsm_admin_session';
const SESSION_SECONDS = 4 * 60 * 60;
const encoder = new TextEncoder();

type RequestLike = { headers: Headers };

function base64UrlEncode(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlDecode(value: string): Uint8Array {
  const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

function safeEqual(left: Uint8Array, right: Uint8Array): boolean {
  if (left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) difference |= left[index] ^ right[index];
  return difference === 0;
}

function getSecret(name: string, minimumLength = 32): string {
  const value = process.env[name] || '';
  if (value.length < minimumLength) throw new Error(name + ' is not configured securely.');
  return value;
}

function decodeBase32(input: string): Uint8Array {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const clean = input.toUpperCase().replace(/=+$/g, '').replace(/[^A-Z2-7]/g, '');
  let bits = '';
  for (const char of clean) {
    const value = alphabet.indexOf(char);
    if (value < 0) throw new Error('Invalid authenticator secret.');
    bits += value.toString(2).padStart(5, '0');
  }
  const bytes: number[] = [];
  for (let index = 0; index + 8 <= bits.length; index += 8) bytes.push(parseInt(bits.slice(index, index + 8), 2));
  return Uint8Array.from(bytes);
}

async function verifyTotp(secret: string, token: string): Promise<boolean> {
  if (!/^\d{6}$/.test(token)) return false;
  const key = await crypto.subtle.importKey('raw', decodeBase32(secret), { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']);
  const current = Math.floor(Date.now() / 1000 / 30);
  for (let offset = -1; offset <= 1; offset += 1) {
    const message = new Uint8Array(8);
    new DataView(message.buffer).setBigUint64(0, BigInt(current + offset), false);
    const digest = new Uint8Array(await crypto.subtle.sign('HMAC', key, message));
    const position = digest[digest.length - 1] & 0x0f;
    const binary = ((digest[position] & 0x7f) << 24)
      | ((digest[position + 1] & 0xff) << 16)
      | ((digest[position + 2] & 0xff) << 8)
      | (digest[position + 3] & 0xff);
    const expected = String(binary % 1_000_000).padStart(6, '0');
    if (safeEqual(encoder.encode(expected), encoder.encode(token))) return true;
  }
  return false;
}

async function verifyPassword(password: string): Promise<boolean> {
  const parts = (process.env.ADMIN_PASSWORD_HASH || '').split('$');
  if (parts.length !== 4 || parts[0] !== 'pbkdf2') throw new Error('ADMIN_PASSWORD_HASH is not configured.');
  const iterations = Number(parts[1]);
  if (!Number.isInteger(iterations) || iterations < 200000 || iterations > 1000000) throw new Error('ADMIN_PASSWORD_HASH has an invalid work factor.');
  const salt = base64UrlDecode(parts[2]);
  const expected = base64UrlDecode(parts[3]);
  if (salt.length < 16 || expected.length < 32) throw new Error('ADMIN_PASSWORD_HASH is invalid.');
  const material = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
  const derived = new Uint8Array(await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
    material,
    expected.length * 8,
  ));
  return safeEqual(derived, expected);
}

export async function verifyAdminCredentials(password: string, code: string): Promise<boolean> {
  const passwordValid = await verifyPassword(password);
  const totpSecret = process.env.ADMIN_TOTP_SECRET || '';
  if (!totpSecret) throw new Error('ADMIN_TOTP_SECRET is not configured.');
  const codeValid = await verifyTotp(totpSecret, code);
  return passwordValid && codeValid;
}

export function assertSameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

async function sign(value: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(getSecret('ADMIN_SESSION_SECRET')),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  return base64UrlEncode(new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(value))));
}

export async function createAdminSession(): Promise<string> {
  const payload = base64UrlEncode(encoder.encode(JSON.stringify({
    role: 'admin',
    exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS,
  })));
  return payload + '.' + await sign(payload);
}

export async function hasAdminSession(request: RequestLike): Promise<boolean> {
  const cookie = request.headers.get('cookie') || '';
  const entry = cookie.split(';').map((part) => part.trim()).find((part) => part.startsWith(COOKIE_NAME + '='));
  if (!entry) return false;
  const token = entry.slice(COOKIE_NAME.length + 1);
  const [payload, signature] = token.split('.');
  if (!payload || !signature) return false;
  try {
    if (!safeEqual(encoder.encode(await sign(payload)), encoder.encode(signature))) return false;
    const data = JSON.parse(new TextDecoder().decode(base64UrlDecode(payload))) as { role?: string; exp?: number };
    return data.role === 'admin' && typeof data.exp === 'number' && data.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

export function adminCookie(token: string): string {
  return COOKIE_NAME + '=' + token + '; Path=/api/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=' + SESSION_SECONDS;
}

export function clearedAdminCookie(): string {
  return COOKIE_NAME + '=; Path=/api/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=0';
}
