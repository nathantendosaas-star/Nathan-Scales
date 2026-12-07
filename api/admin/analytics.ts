const encoder = new TextEncoder();
export const config = { runtime: 'edge' };
const API_BASE = 'https://api.vercel.com/v1/query/web-analytics/visits/aggregate';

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
async function aggregate(token: string, teamId: string, projectId: string, since: string, until: string, dimension: string) {
  const params = new URLSearchParams({
    teamId, projectId, since, until, by: dimension, limit: '100',
    filter: "requestPath ne '/studio-console-6f2b9d81'",
  });
  const response = await fetch(API_BASE + '?' + params.toString(), {
    headers: { Authorization: 'Bearer ' + token, Accept: 'application/json' },
  });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error('Vercel Analytics returned ' + response.status + ': ' + detail.slice(0, 240));
  }
  const payload = await response.json() as { data?: Record<string, unknown>[] };
  return Array.isArray(payload.data) ? payload.data : [];
}
function count(value: unknown): number {
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : 0;
}
function topRows(rows: Record<string, unknown>[], key: string) {
  return rows.map((row) => ({ label: String(row[key] || '(not set)'), visitors: count(row.visitors) }))
    .filter((row) => row.visitors > 0).sort((a, b) => b.visitors - a.visitors).slice(0, 12);
}

export default async function handler(request: Request): Promise<Response> {
  const headers = { 'Cache-Control': 'private, no-store, max-age=0', 'X-Content-Type-Options': 'nosniff' };
  if (request.method !== 'GET') return Response.json({ error: 'Method not allowed.' }, { status: 405, headers });
  if (!await authenticated(request)) return Response.json({ error: 'Authentication required.' }, { status: 401, headers });
  const token = process.env.VERCEL_ACCESS_TOKEN || '';
  const teamId = process.env.VERCEL_TEAM_ID || '';
  const projectId = process.env.VERCEL_PROJECT_ID || '';
  if (!token || !teamId || !projectId) {
    return Response.json({ error: 'Add VERCEL_ACCESS_TOKEN, VERCEL_TEAM_ID and VERCEL_PROJECT_ID to the Vercel project environment.' }, { status: 503, headers });
  }
  const url = new URL(request.url);
  const requestedRange = url.searchParams.get('range') || '30';
  const days = ['7', '30', '90'].includes(requestedRange) ? Number(requestedRange) : 30;
  const untilDate = new Date();
  const sinceDate = new Date(untilDate.getTime() - (days - 1) * 24 * 60 * 60 * 1000);
  const until = untilDate.toISOString().slice(0, 10);
  const since = sinceDate.toISOString().slice(0, 10);
  try {
    const [daily, pages, referrers, sources, mediums, campaigns] = await Promise.all([
      aggregate(token, teamId, projectId, since, until, 'day'),
      aggregate(token, teamId, projectId, since, until, 'requestPath'),
      aggregate(token, teamId, projectId, since, until, 'referrerHostname'),
      aggregate(token, teamId, projectId, since, until, 'utmSource').catch(() => null),
      aggregate(token, teamId, projectId, since, until, 'utmMedium').catch(() => null),
      aggregate(token, teamId, projectId, since, until, 'utmCampaign').catch(() => null),
    ]);
    return Response.json({
      range: days, since, until,
      dailyVisitors: daily.map((row) => ({ date: String(row.timestamp || ''), visitors: count(row.visitors) })).sort((a, b) => a.date.localeCompare(b.date)),
      pages: topRows(pages, 'requestPath'),
      referrers: topRows(referrers, 'referrerHostname'),
      utmSources: sources ? topRows(sources, 'utmSource') : [],
      utmMediums: mediums ? topRows(mediums, 'utmMedium') : [],
      utmCampaigns: campaigns ? topRows(campaigns, 'utmCampaign') : [],
      utmAvailable: sources !== null && mediums !== null && campaigns !== null,
      visitorMetric: 'Vercel daily unique visitors (privacy-preserving visitor hashes; not raw IP addresses)',
    }, { headers });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : 'Unable to load Vercel Web Analytics.' }, { status: 502, headers });
  }
}
