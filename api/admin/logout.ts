import { assertSameOrigin, clearedAdminCookie } from '../_lib/admin-auth.ts';

export const config = { runtime: 'edge' };

export default function handler(request: Request): Response {
  const headers = { 'Cache-Control': 'no-store, max-age=0', 'Set-Cookie': clearedAdminCookie() };
  if (request.method !== 'POST') return Response.json({ error: 'Method not allowed.' }, { status: 405, headers });
  if (!assertSameOrigin(request)) return Response.json({ error: 'Request origin rejected.' }, { status: 403, headers });
  return Response.json({ authenticated: false }, { headers });
}
