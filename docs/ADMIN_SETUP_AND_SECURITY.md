# Private admin and authentication security

## Admin entry points
- Dashboard: `/studio-console-admin-jinja`
- First-time setup: `/admin-password-setup.html`
- Password recovery: `/admin-password-recovery.html`

The setup page is intentionally open for first-time initialization, as requested. The first successful database insert claims the singleton admin credential row; subsequent setup attempts are rejected. Anyone who reaches the page before the owner and completes the first setup could claim it, so the owner should visit it immediately after deployment. It is not linked from public site navigation and is marked noindex.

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
