import { adminCookie, assertSameOrigin, createAdminSession, verifyAdminCredentials } from '../_lib/admin-auth.ts';

export const config = { runtime: 'edge' };

export default async function handler(request: Request): Promise<Response> {
  const headers = { 'Cache-Control': 'no-store, max-age=0', 'X-Content-Type-Options': 'nosniff' };
  if (request.method !== 'POST') return Response.json({ error: 'Method not allowed.' }, { status: 405, headers });
  if (!assertSameOrigin(request)) return Response.json({ error: 'Request origin rejected.' }, { status: 403, headers });

  let body: { password?: unknown; code?: unknown };
  try {
    body = await request.json() as { password?: unknown; code?: unknown };
  } catch {
    return Response.json({ error: 'Invalid request body.' }, { status: 400, headers });
  }
  const password = typeof body.password === 'string' ? body.password : '';
  const code = typeof body.code === 'string' ? body.code.trim() : '';
  if (!password || password.length > 256 || !/^\d{6}$/.test(code)) {
    return Response.json({ error: 'Enter your password and current six-digit authenticator code.' }, { status: 400, headers });
  }

  try {
    if (!await verifyAdminCredentials(password, code)) {
      return Response.json({ error: 'The credentials were not accepted.' }, { status: 401, headers });
    }
    const token = await createAdminSession();
    return new Response(JSON.stringify({ authenticated: true }), {
      status: 200,
      headers: { ...headers, 'Content-Type': 'application/json', 'Set-Cookie': adminCookie(token) },
    });
  } catch (error) {
    return Response.json({
      error: error instanceof Error ? error.message : 'Admin authentication is not configured.',
    }, { status: 503, headers });
  }
}
