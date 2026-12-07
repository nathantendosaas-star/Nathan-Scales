import { createHmac, timingSafeEqual } from 'node:crypto';

function hasSession(req: any): boolean {
  const cookie = typeof req.headers.cookie === 'string' ? req.headers.cookie : '';
  const entry = cookie.split(';').map((part: string) => part.trim()).find((part: string) => part.startsWith('nsm_admin_session='));
  if (!entry) return false;
  const [payload, signature] = entry.slice('nsm_admin_session='.length).split('.');
  const secret = process.env.ADMIN_SESSION_SECRET || '';
  if (!payload || !signature || secret.length < 32) return false;
  try {
    const expected = createHmac('sha256', secret).update(payload).digest();
    const supplied = Buffer.from(signature, 'base64url');
    if (expected.length !== supplied.length || !timingSafeEqual(expected, supplied)) return false;
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as { role?: string; exp?: number };
    return data.role === 'admin' && typeof data.exp === 'number' && data.exp > Math.floor(Date.now() / 1000);
  } catch { return false; }
}

const API_BASE = 'https://api.vercel.com/v1/query/web-analytics/visits/aggregate';
async function aggregate(token: string, teamId: string, projectId: string, since: string, until: string, dimension: string) {
  const params = new URLSearchParams({
    teamId, projectId, since, until, by: dimension, limit: '100',
    filter: "requestPath ne '/studio-console-admin-jinja'",
  });
  const response = await fetch(API_BASE + '?' + params.toString(), { headers: { Authorization: 'Bearer ' + token, Accept: 'application/json' } });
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

export default async function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'private, no-store, max-age=0');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed.' });
  if (!hasSession(req)) return res.status(401).json({ error: 'Authentication required.' });
  const token = process.env.VERCEL_ACCESS_TOKEN || '';
  const teamId = process.env.VERCEL_TEAM_ID || 'team_mzhOyxAVhDVWkfY1O644C4Jl';
  const projectId = process.env.VERCEL_PROJECT_ID || 'prj_J5EHI25vZy2vy5skjcDYU0s37NOx';
  if (!token || !teamId || !projectId) {
    return res.status(503).json({ error: 'Add VERCEL_ACCESS_TOKEN, VERCEL_TEAM_ID and VERCEL_PROJECT_ID to the Vercel project environment.' });
  }
  const requestedRange = String(req.query?.range || '30');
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
    return res.status(200).json({
      range: days, since, until,
      dailyVisitors: daily.map((row) => ({ date: String(row.timestamp || ''), visitors: count(row.visitors) })).sort((a, b) => a.date.localeCompare(b.date)),
      pages: topRows(pages, 'requestPath'),
      referrers: topRows(referrers, 'referrerHostname'),
      utmSources: sources ? topRows(sources, 'utmSource') : [],
      utmMediums: mediums ? topRows(mediums, 'utmMedium') : [],
      utmCampaigns: campaigns ? topRows(campaigns, 'utmCampaign') : [],
      utmAvailable: sources !== null && mediums !== null && campaigns !== null,
      visitorMetric: 'Vercel daily unique visitors (privacy-preserving visitor hashes; not raw IP addresses)',
    });
  } catch (error) {
    return res.status(502).json({ error: error instanceof Error ? error.message : 'Unable to load Vercel Web Analytics.' });
  }
}
