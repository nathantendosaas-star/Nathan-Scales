const COOKIE_NAME = 'nsm_admin_session';
const SESSION_SECONDS = 4 * 60 * 60;
const encoder = new TextEncoder();

export const config = { runtime: 'edge' };

function encode64(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}
function decode64(value: string): Uint8Array {
  const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
  const binary = atob(normalized + '='.repeat((4 - normalized.length % 4) % 4));
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}
function equal(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i += 1) result |= a[i] ^ b[i];
  return result === 0;
}
function secret(name: string): string {
  const value = process.env[name] || '';
  if (value.length < 32) throw new Error(name + ' is not configured securely.');
  return value;
}
function base32(value: string): Uint8Array {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const clean = value.toUpperCase().replace(/=+$/g, '').replace(/[^A-Z2-7]/g, '');
  let bits = '';
  for (const char of clean) bits += alphabet.indexOf(char).toString(2).padStart(5, '0');
  const bytes: number[] = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) bytes.push(parseInt(bits.slice(i, i + 8), 2));
  return Uint8Array.from(bytes);
}
async function verifyTotp(secretValue: string, code: string): Promise<boolean> {
  if (!/^\d{6}$/.test(code)) return false;
  const key = await crypto.subtle.importKey('raw', base32(secretValue), { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']);
  const counter = Math.floor(Date.now() / 1000 / 30);
  for (let offset = -1; offset <= 1; offset += 1) {
    const message = new Uint8Array(8);
    new DataView(message.buffer).setBigUint64(0, BigInt(counter + offset), false);
    const digest = new Uint8Array(await crypto.subtle.sign('HMAC', key, message));
    const pos = digest[digest.length - 1] & 15;
    const value = ((digest[pos] & 127) << 24) | ((digest[pos + 1] & 255) << 16) | ((digest[pos + 2] & 255) << 8) | (digest[pos + 3] & 255);
    if (equal(encoder.encode(String(value % 1000000).padStart(6, '0')), encoder.encode(code))) return true;
  }
  return false;
}
async function verifyPassword(password: string): Promise<boolean> {
  const parts = (process.env.ADMIN_PASSWORD_HASH || '').split('$');
  if (parts.length !== 4 || parts[0] !== 'pbkdf2') throw new Error('ADMIN_PASSWORD_HASH is not configured.');
  const iterations = Number(parts[1]);
  if (!Number.isInteger(iterations) || iterations < 200000 || iterations > 1000000) throw new Error('ADMIN_PASSWORD_HASH has an invalid work factor.');
  const salt = decode64(parts[2]);
  const expected = decode64(parts[3]);
  if (salt.length < 16 || expected.length < 32) throw new Error('ADMIN_PASSWORD_HASH is invalid.');
  const material = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
  const actual = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations, hash: 'SHA-256' }, material, expected.length * 8));
  return equal(actual, expected);
}
function sameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  try { return new URL(origin).origin === new URL(request.url).origin; } catch { return false; }
}
async function sign(payload: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret('ADMIN_SESSION_SECRET')), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return encode64(new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(payload))));
}
async function createSession(): Promise<string> {
  const payload = encode64(encoder.encode(JSON.stringify({ role: 'admin', exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS })));
  return payload + '.' + await sign(payload);
}

export default async function handler(request: Request): Promise<Response> {
  const headers = { 'Cache-Control': 'no-store, max-age=0', 'X-Content-Type-Options': 'nosniff' };
  if (request.method !== 'POST') return Response.json({ error: 'Method not allowed.' }, { status: 405, headers });
  if (!sameOrigin(request)) return Response.json({ error: 'Request origin rejected.' }, { status: 403, headers });
  let body: { password?: unknown; code?: unknown };
  try { body = await request.json() as { password?: unknown; code?: unknown }; }
  catch { return Response.json({ error: 'Invalid request body.' }, { status: 400, headers }); }
  const password = typeof body.password === 'string' ? body.password : '';
  const code = typeof body.code === 'string' ? body.code.trim() : '';
  if (!password || password.length > 256 || !/^\d{6}$/.test(code)) {
    return Response.json({ error: 'Enter your password and current six-digit authenticator code.' }, { status: 400, headers });
  }
  try {
    const passwordValid = await verifyPassword(password);
    const totpSecret = process.env.ADMIN_TOTP_SECRET || '';
    if (!totpSecret) throw new Error('ADMIN_TOTP_SECRET is not configured.');
    const codeValid = await verifyTotp(totpSecret, code);
    if (!passwordValid || !codeValid) return Response.json({ error: 'The credentials were not accepted.' }, { status: 401, headers });
    const token = await createSession();
    return new Response(JSON.stringify({ authenticated: true }), {
      status: 200,
      headers: { ...headers, 'Content-Type': 'application/json', 'Set-Cookie': COOKIE_NAME + '=' + token + '; Path=/api/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=' + SESSION_SECONDS },
    });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : 'Admin authentication is not configured.' }, { status: 503, headers });
  }
}
