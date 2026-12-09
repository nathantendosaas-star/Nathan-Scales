# Nathan Scales audit backend

## What is implemented

- Vercel Node.js API routes for live audit creation, private report retrieval and discovery-answer storage.
- Supabase storage for audit submissions and reports. Browser users cannot read the database tables directly.
- PageSpeed Insights mobile and desktop Lighthouse checks (performance, SEO, accessibility and best-practices categories requested).
- One Decodo Web Data API scrape per audit for page-content and enquiry-path signals. The implementation does not crawl the whole site.
- Deterministic scoring and recommendations. No AI-generated scores or invented findings.
- Per-email and per-IP daily limits, hashed rate-limit identifiers, public-URL validation and an HttpOnly report-access cookie.

## Required setup

A separate Supabase project for Nathan Scales is required. Do not point this feature at the Nathan-Terminal database. The project must be active and its Data API must expose the public schema to the Vercel backend.

1. Create or select a dedicated Supabase project for Nathan Scales.
2. Open the Supabase SQL Editor and run the migration at supabase/migrations/202612090001_audit_engine.sql.
3. In Supabase project settings, copy the project URL and create a server-side secret key. The older service-role key is also supported for compatibility. Never put either key in a VITE_ variable or browser code.
4. In Vercel, add these environment variables for Preview and Production:
   - SUPABASE_URL — the dedicated project's URL.
   - SUPABASE_SECRET_KEY — the new Supabase secret API key. Alternatively use SUPABASE_SERVICE_ROLE_KEY for a legacy service-role JWT.
   - AUDIT_HASH_SECRET — a random secret of at least 32 characters, used only to hash rate-limit identifiers.
   - DECODO_API_KEY — Decodo Web Data API key. Without it, acquisition checks are reported as not assessed.
   - PAGESPEED_API_KEY — optional Google PageSpeed Insights API key. The API can be called without it, but a key is recommended for reliable quota.
   - CRON_SECRET — a random secret used by the daily expired-audit cleanup route.
5. Redeploy the Preview after adding variables. Test the full audit with a public website you control before enabling the flow on Production.

## API routes

- POST /api/audit validates consent and input, rate-limits the request, stores a private audit record, runs the providers and saves the deterministic report.
- GET /api/audit?id=<uuid> returns a report only when the browser has the matching HttpOnly audit-access cookie.
- POST /api/audit/discovery stores the later business-discovery answers against the same private audit record.

The API does not send email, create a CRM record, take payment or use Gemini. The report can still be printed or saved as PDF through the browser print dialog.

## Report scoring

Website performance and search scores come from Lighthouse categories returned by PageSpeed Insights. The acquisition section uses explicit page-content signals returned by Decodo (clear next step, contact language, direct contact links and social destinations). If a provider or individual check does not return usable data, the report says NOT ASSESSED; it does not substitute sample values.

Each audit makes up to two PageSpeed requests (mobile and desktop) and one Decodo scrape. It does not map or crawl the entire website.

## Security and privacy notes

- Supabase service credentials remain server-side.
- Audit rows have RLS enabled and no browser-role policies.
- The report-access token is random, stored only as a hash, and delivered in an HttpOnly, Secure, SameSite cookie.
- Email and IP rate-limit keys are HMAC-hashed before storage.
- Website URLs are restricted to public HTTP/HTTPS hosts; local/private IP ranges are rejected.
- Submitted email, business details and optional WhatsApp/social details are stored in Supabase to produce and retain the requested report. The form therefore requires an explicit processing acknowledgement.
- Define the agency's final data-retention and deletion procedure before public launch. Audit records expire after 12 months. A daily Vercel Cron route removes expired audit records and old rate-limit buckets; configure CRON_SECRET before enabling the scheduled cleanup.
