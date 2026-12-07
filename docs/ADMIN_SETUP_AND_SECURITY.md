# Private admin dashboard: setup and security notes

## Private route

The admin interface is served at /studio-console-6f2b9d81.

This non-obvious path is only a discovery barrier. It is not an authentication control. The dashboard requires both the password and a current TOTP code from Google Authenticator. The sitemap is intentionally unchanged and does not list this route.

## Required Vercel environment variables

Run the setup helper from a trusted local checkout:

    node scripts/generate-admin-secrets.mjs

The helper prompts for a password without echoing it. It enforces at least 12 characters, uppercase and lowercase letters, a number, and a special character. It generates a PBKDF2 password hash, a random TOTP secret, and a random session-signing secret.

Add the generated values to the Vercel project's Production environment (and Preview only if you deliberately want to test the protected panel in previews):

- ADMIN_PASSWORD_HASH — generated PBKDF2 hash; never use or store the plain password in Vercel.
- ADMIN_TOTP_SECRET — add this secret to Google Authenticator as a time-based one-time password account.
- ADMIN_SESSION_SECRET — random signing secret; keep it private.
- VERCEL_ACCESS_TOKEN — Vercel token with read access to Web Analytics for this project.
- VERCEL_TEAM_ID — team_mzhOyxAVhDVWkfY1O644C4Jl.
- VERCEL_PROJECT_ID — prj_J5EHI25vZy2vy5skjcDYU0s37NOx.

Do not paste any generated secret into GitHub, source code, chat, or a public issue. Use Vercel's Environment Variables interface. Redeploy after adding or changing environment variables.

## Analytics behaviour and limits

The dashboard queries the Vercel Web Analytics API from server-side Vercel Functions. The Vercel token never reaches the browser. It displays daily unique visitor counts, top pages, referrer hosts, and UTM source, medium and campaign breakdowns.

Vercel's visitor metric is a privacy-preserving daily identifier derived from an incoming request. It is not a list of raw IP addresses and it resets daily. The dashboard intentionally does not collect, display or persist raw IP addresses. UTM dimensions require Vercel Web Analytics Plus or Enterprise. This project's Vercel team is currently on the Hobby plan, so expect the UTM panels to remain unavailable unless the team moves to an eligible paid plan and enables Web Analytics Plus. Existing GA4 is left in place and no Google Cloud project is required for this Vercel-backed dashboard.

The current Google Form is embedded as a fixed iframe URL. The website's analytics can attribute visits to UTM campaigns where Vercel makes those dimensions available, but the form does not currently forward UTM values into individual form responses. To connect a specific enquiry to its campaign, add campaign/source/medium fields to the Google Form and configure prefilled URL parameters using that form's actual entry IDs.

## Security controls implemented

- Password plus TOTP verification on the server.
- PBKDF2 password verification; no plaintext password stored in code.
- HMAC-signed, four-hour session cookie with HttpOnly, Secure, and SameSite=Strict.
- Same-origin checks for login and logout requests.
- Authenticated analytics endpoint; no Vercel token exposed to the browser.
- No-store response headers on authentication and analytics APIs.
- Security headers for MIME sniffing, framing, referrer leakage, browser permissions and HTTPS.
- Admin route excluded from the dashboard's own analytics aggregates and marked noindex.

## Required before production use

1. Add Vercel WAF rate limiting for POST /api/admin/login (for example, a small per-IP request budget with a challenge or deny action). The repository has no durable shared rate-limit store, and serverless in-memory throttling would not be reliable. The project's active Vercel Firewall configuration was inspected and currently has no custom rules. Do not treat the obscure URL as protection against brute force.
2. Add the environment variables above, then verify password and authenticator login on the production deployment.
3. Review the Google Form's sharing settings and restrict response access to the authorised account(s).
4. Add a required privacy acknowledgement/consent question to the Google Form itself. The notice on the website is not a substitute for an in-form confirmation.
5. Configure the Google Form response destination (and any linked Sheet/export) to follow the retention schedule published in the privacy policy. Deletion is not automated by this code.
6. Confirm the stated 24-month enquiry and up-to-7-year client-record retention periods match actual business practice and any applicable legal/accounting obligations. Update the policy if the real schedule differs. Uganda's Data Protection and Privacy Act, 2019, section 18, requires retention only as long as necessary and deletion or de-identification at the end of the period.
7. Add a cookie/analytics consent flow if required for the processing you undertake; GA4 may use cookies and is currently loaded independently of any consent choice.
8. Complete the Google Form notice with which fields are mandatory, the consequences of not providing them, and the full responsible-person/business address required for the notice.
7. Verify the correct business/legal address and data-controller details before treating the policy as final legal advice.

## Static review findings (not a penetration test)

- High — login endpoint has no distributed rate limiter yet. Configure Vercel WAF rate limiting before exposing the route. TOTP and password both help, but rate limiting is still necessary.
- High — Google Form response access and retention are outside this repository. A person with access to the Google account or response Sheet may access submitted client details. Review account MFA, sharing, recovery methods, linked Sheet permissions and retention.
- Medium — UTM attribution is not currently attached to individual Google Form responses. The embedded form URL is static; the campaign can be visible in aggregate analytics but is not carried into a specific lead response.
- Medium — analytics plan entitlement may limit UTM reporting. Vercel documents UTM breakdowns for Web Analytics Plus and Enterprise. Confirm the project's entitlement; the admin page gracefully reports unavailable UTM data.
- Medium — Firebase client configuration is committed in firebase-applet-config.json. A Firebase web API key is normally a public client identifier, not a server secret. However, the repository contains no Firebase security rules or usage evidence. Confirm API-key restrictions, authorised domains, Firestore/Realtime Database rules and Storage rules in the Firebase console. Do not rely on the key being hidden.
- Medium — GA4 and Vercel Analytics both collect website usage information. The privacy policy now describes both, but there is no cookie/consent interface that gates GA4. Review the lawful basis and implement consent controls where required.
- Medium — the privacy page currently identifies Kampala, Uganda and an email address, but a full responsible-person/business address and final mandatory-field notice for the Google Form still need to be confirmed.
- Low — the LinkedIn profile URL in the standalone Nathan Tendo profile page still contains a YOUR-LINKEDIN placeholder. This is a content/SEO defect, not an access-control vulnerability.

This repository currently contains no website code that sends Google Form responses to an AI service. If a separate external workflow later processes enquiry data using automated or AI services, update the privacy notice before routing personal data there.

This review is a source/configuration inspection of the repository and available Vercel project settings. It is not a live penetration test, a review of the Google account or Google Form permissions, or a legal opinion.
