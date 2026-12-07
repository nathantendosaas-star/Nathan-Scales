const encoder = new TextEncoder();
export const config = { runtime: 'edge' };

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
async function authenticated(request: Request): Promise<boolean> {
  const cookie = request.headers.get('cookie') || '';
  const entry = cookie.split(';').map((part) => part.trim()).find((part) => part.startsWith('nsm_admin_session='));
  if (!entry) return false;
  const [payload, signature] = entry.slice('nsm_admin_session='.length).split('.');
  if (!payload || !signature) return false;
  try {
    const secret = process.env.ADMIN_SESSION_SECRET || '';
    if (secret.length < 32) return false;
    const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    const expected = new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(payload)));
    if (!equal(expected, decode64(signature))) return false;
    const data = JSON.parse(new TextDecoder().decode(decode64(payload))) as { role?: string; exp?: number };
    return data.role === 'admin' && typeof data.exp === 'number' && data.exp > Math.floor(Date.now() / 1000);
  } catch { return false; }
}

export default async function handler(request: Request): Promise<Response> {
  const headers = { 'Cache-Control': 'no-store, max-age=0', 'X-Content-Type-Options': 'nosniff' };
  if (request.method !== 'GET') return Response.json({ error: 'Method not allowed.' }, { status: 405, headers });
  return Response.json({ authenticated: await authenticated(request) }, { headers });
}
