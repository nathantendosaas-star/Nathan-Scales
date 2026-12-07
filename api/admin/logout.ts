export const config = { runtime: 'edge' };

function sameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  try { return new URL(origin).origin === new URL(request.url).origin; } catch { return false; }
}

export default function handler(request: Request): Response {
  const headers = {
    'Cache-Control': 'no-store, max-age=0',
    'Set-Cookie': 'nsm_admin_session=; Path=/api/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=0',
  };
  if (request.method !== 'POST') return Response.json({ error: 'Method not allowed.' }, { status: 405, headers });
  if (!sameOrigin(request)) return Response.json({ error: 'Request origin rejected.' }, { status: 403, headers });
  return Response.json({ authenticated: false }, { headers });
}
