import { hasAdminSession } from '../_lib/admin-auth.ts';

export const config = { runtime: 'edge' };

export default async function handler(request: Request): Promise<Response> {
  const headers = { 'Cache-Control': 'no-store, max-age=0', 'X-Content-Type-Options': 'nosniff' };
  if (request.method !== 'GET') return Response.json({ error: 'Method not allowed.' }, { status: 405, headers });
  return Response.json({ authenticated: await hasAdminSession(request) }, { headers });
}
