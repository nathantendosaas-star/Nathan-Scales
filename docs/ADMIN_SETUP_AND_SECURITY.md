# Private admin, analytics and security setup

## Admin route

The private dashboard is available at:

    /studio-console-admin-jinja

The route is not linked from public navigation or included in the sitemap. It returns \`X-Robots-Tag: noindex, nofollow, noarchive, nosnippet\` and the page also sets a matching robots meta tag. Admin API responses carry the same noindex policy and no-store caching headers.

The route name is a convenience, not a secret. Authentication and firewall controls are the security boundary. The previous \`/studio-console-6f2b9d81\` route is removed from Vercel rewrites so it falls through to the site's 404.

## Admin credential storage and password changes

Open the private admin route and sign in using the current password and Google Authenticator code. On first successful login after this migration, the existing server-only `ADMIN_PASSWORD_HASH` and `ADMIN_TOTP_SECRET` values are copied once into the private `public.admin_credentials` Supabase table. The table has RLS enabled, no anon/authenticated policies, and grants access only to the server-side service role.

The password setup page is now an authenticated password-change screen at:

    /admin-password-setup.html

Enter and confirm a new password there. The server hashes it with PBKDF2-HMAC-SHA-256 (310,000 iterations, random 16-byte salt, 32-byte derived key) and stores only the hash in Supabase. No password hash or TOTP secret needs to be copied into Vercel for subsequent password changes. After saving a password, the same page provisions a fresh Google Authenticator setup key. Add it in Google Authenticator and enter the six-digit code to verify it. The previous TOTP key remains active until the new key is verified, so an incomplete setup does not lock out the account.

`ADMIN_SESSION_SECRET` remains a stable server-only Vercel variable because it signs the four-hour HttpOnly admin session cookie. It is not regenerated or changed during a password update. `NSM_ENQUIRIES_SUPABASE_SECRET_KEY` is the existing server-only key used by the backend to access the private credential row; it must never be exposed to browser code.

The admin setup page requires an authenticated admin session. It does not permit unauthenticated first-time credential claiming. The initial database row is migrated from the existing Vercel password hash and TOTP secret on the first successful admin credential lookup. TOTP rotation uses a pending secret that is activated only after the user proves possession with a valid six-digit code.

## Authentication and session protections

- Password plus six-digit Google Authenticator TOTP.
- Minimum password length 12 with uppercase, lowercase, number and special character.
- PBKDF2 password hash; no plaintext password stored by the application.
- HMAC-SHA-256 signed four-hour session.
- HttpOnly, Secure and SameSite=Strict session cookie.
- Same-origin checks for login and logout.
- Authenticated analytics endpoint; the Vercel token stays server-side.
- No-store response headers on authentication and analytics APIs.

## Vercel Firewall

The project's active WAF now has one custom rate-limit rule for \`POST /api/admin/login\`:
- Counting key: source IP
- Fixed window: 60 seconds
- Limit: 5 requests
- Mitigation: deny (HTTP 429/rate-limit response)

Vercel documents WAF rate limiting as available on all plans, including Hobby. Hobby allows one rate-limit rule per project; this project uses that rule for the admin login endpoint. The rule is live and does not require a redeployment.

## Analytics

The dashboard uses Vercel Web Analytics for daily unique visitors, top pages and referrers. The metric is privacy-preserving daily unique visitors, not a raw IP address list. The dashboard intentionally does not collect, display or store raw IP addresses.

UTM breakdowns require Web Analytics Plus / Enterprise. The team is on Hobby and will not be upgraded; the UTM panels therefore remain unavailable. GA4 remains installed as an optional, consent-gated client-side analytics source, but it is not connected to the admin dashboard's server-side data API.

The site loads GA4 only after the visitor accepts optional analytics in the consent banner. Rejecting optional analytics prevents the Google tag from loading. Visitors can reopen Cookie settings and change their choice. Vercel Web Analytics remains active because it is designed to operate without cookies.

## Google Form security and one-year retention

The public form is intentionally available to prospective clients. The public embed URL currently loads successfully. This repository cannot manage the form owner's Google sharing settings because the Google Drive connector is not available to this workspace.

The form owner must:
1. Keep the form public for client submissions if you do not want clients forced to sign in, but restrict form-editor access to the owner's Google account and explicitly authorised collaborators only.
2. In Google Forms settings, turn off public response summaries/results, and disable response editing unless it is needed.
3. Open the linked response spreadsheet in Google Drive and restrict it to the owner and authorised staff. Do not enable “Anyone with the link” access or public publishing.
4. Enable 2-Step Verification and strong account recovery on the Google account that owns the form and response spreadsheet.
5. Add a required acknowledgement checkbox to the form that links to \`/privacy\` and states that the person has read the privacy notice and understands the stated use and one-year retention of enquiry information.
6. Install \`scripts/google-form-retention.gs\` in the form-bound Apps Script project (Google Forms editor → Extensions → Apps Script). Run \`installDailyRetentionTrigger()\` once and approve the requested Forms/Sheets permissions. The daily trigger deletes Form responses older than 365 days and matching timestamped rows from the linked response spreadsheet. Verify the first run and trigger in Apps Script before relying on it.
7. Keep a documented process for handling access, correction and deletion requests.

The form script is provided but has not been installed or run; it requires the form owner's Google authorisation. The linked spreadsheet's actual sharing permissions have not been inspected.

## Privacy policy

The website policy now lists GAVA Road, Kampala, Uganda as the business address and sets a standard 12-month retention period from the last meaningful communication (or project closure for an active engagement), subject to longer retention only where necessary for legal, tax, accounting, contractual or dispute obligations.

This reflects section 18 of Uganda's Data Protection and Privacy Act, 2019: personal data should not be kept longer than necessary, and must be destroyed, deleted or de-identified at the end of the applicable retention period. The Act also requires deletion to prevent reconstruction in intelligible form.

## Firebase review

The repository contained a standalone \`firebase-applet-config.json\`, but no Firebase SDK import, database call, authentication integration, Firestore/Realtime Database rule file or Firebase Storage usage was found in the website source. The unused config file has been removed. The site uses GA4 for Google analytics; it does not use Firebase as a database or file store.

## Remaining checks

- Add the four Production environment variables and redeploy.
- Complete one successful production login with password and Google Authenticator.
- Add the required acknowledgement and verify Google Form/Sheet sharing permissions.
- Install and verify the one-year retention trigger.
- Confirm the exact legal business/controller identity and whether any additional registered address or data-controller registration details should appear in the policy.

This is a repository and available Vercel configuration review, not a live penetration test or legal opinion.
