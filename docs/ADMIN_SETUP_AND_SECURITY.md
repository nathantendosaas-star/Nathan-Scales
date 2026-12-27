# Private admin and authentication security

## Admin entry points
- Dashboard: `/studio-console-admin-jinja`
- First-time setup: `/admin-password-setup.html`
- Password recovery: `/admin-password-recovery.html`

The setup page is available only to support a genuinely uninitialized deployment. The page first checks the database status and displays that setup is complete when the singleton admin account has already been claimed. More importantly, the API checks the existing credential row before accepting initial-begin; subsequent setup attempts are rejected with HTTP 409. The live production endpoint reported initialized=true during the 27 December 2026 review. Keep the page unlinked from public navigation and marked noindex. On a brand-new deployment, complete setup immediately because the first successful initialization claims the singleton admin account.

## First-time setup
Enter a unique admin password and a long security phrase (minimum 24 characters), then add the generated Google Authenticator key as a time-based six-digit account. Enter the current code to finish setup. The password and phrase are independently salted PBKDF2-HMAC-SHA-256 hashes (310,000 iterations); neither is stored as plaintext. The authenticator secret is stored in the private Supabase credential row. Setup is complete only after a valid TOTP code activates the secret.

The credential table has RLS enabled, no anon/authenticated policies or grants, and server-side service-role access only. The existing server-only `NSM_ENQUIRIES_SUPABASE_SECRET_KEY` is used by the backend. The stable `ADMIN_SESSION_SECRET` signs the four-hour HttpOnly session cookie and must remain configured in Vercel.

## Password recovery
The dashboard login displays a “Forgot password? Change password” link.
- Option A: provide the current password and a new password. This works without access to Google Authenticator or email.
- Option B: enter a current Google Authenticator code first. Only after it verifies does the page reveal the security-phrase step. A correct phrase grants a short-lived signed recovery ticket for setting a new password.

Recovery tickets expire after two minutes. A wrong phrase does not reveal whether any part of the phrase was correct. The direct authenticated password API also requires the current password, so an existing dashboard session alone cannot silently replace the password.

## Rate limiting and security alerts
Failed login and recovery attempts are counted persistently per source IP using an HMAC hash of the IP (raw IPs are not stored). Eight failed attempts in a rolling 15-minute window block that IP for 30 minutes. Failed attempts are written to `admin_security_events`; the authenticated dashboard displays recent events in its security activity panel. The events table and attempt table have RLS enabled and service-role-only access.

Vercel's WAF should also retain its existing rate-limit rule for `POST /api/admin/login` as a second layer. Database throttling covers login, recovery and first-run TOTP verification. The app uses parameterized PostgREST operations and fixed RPC names; it does not concatenate user input into SQL statements. React-rendered event text is escaped by React, and setup UI writes secrets using textContent.

## TOTP timing
Google Authenticator's standard time-based OTP period is 30 seconds (not 15 seconds). The recovery flow deliberately verifies the code in a separate step before asking for the phrase, so the user does not need to type both before the code expires.

## Privacy and data handling
The admin dashboard does not display raw visitor IP addresses. Security event records store keyed IP hashes. Credential and security tables are not accessible to anon or authenticated Supabase roles.

This is an implementation review, not a live penetration test or legal opinion. After deployment, test first-time setup, both password-recovery methods, lockout behavior from a test IP, and dashboard security-event visibility.

## Enquiry retention
The daily /api/audit/cleanup cron already removes expired audit records and stale audit rate-limit rows. It can also remove project enquiries that have been explicitly marked closed or archived and have not been updated for 365 days. This additional deletion is disabled by default to avoid unexpectedly deleting a live sales lead. After confirming the retention schedule and exporting any records that must be preserved, set NSM_ENQUIRIES_RETENTION_ENABLED=true in Vercel. The cleanup uses the server-only enquiries database credential. Active statuses (new, contacted, and qualified) are not deleted by this job. Do not enable this setting until the owner has approved the retention schedule.

## Security headers
The site sends a Content-Security-Policy-Report-Only header as an observation phase. It does not block scripts, styles, images or connections. Review browser console violations on the homepage, project form, audit flow, admin login and recovery pages before considering an enforcing CSP. Do not copy the report-only policy into an enforcing header without testing all required providers and routes.

## Environment configuration
Use .env.example as the inventory of required server-side settings. Keep Supabase secret keys, ADMIN_SESSION_SECRET, AUDIT_HASH_SECRET, CRON_SECRET, NSM_PROMO_SECURITY_SECRET, and provider API keys in Vercel environment variables only. Never use a VITE_ prefix for server-only secrets. Rotate any secret that has been exposed in a commit, screenshot or public log.
