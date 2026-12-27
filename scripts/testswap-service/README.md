# TestSwap Web service foundation — not production deployed

This separate Render Web Service is intended to power the interactive frontend in `testswap-web/index.html`. Existing PROMETEI static site remains unchanged. The current public frontend is a clearly marked local demo, NOT connected to these endpoints yet.

## Configure (owner approval required)
1. Create a Render Web Service from the repository branch `render-original-content-20261201`, root directory `scripts/testswap-service`, build command `npm install`, start command `npm start`, health path `/health`. Create a persistent Render PostgreSQL database. Do not use ephemeral storage.
2. In Google Cloud Console create a Web application OAuth client and configure its consent screen. Set the authorized redirect URI to the exact live service origin + `/auth/google/callback`. No Google Play or Gmail scopes are requested.
3. Set environment variables in the Render dashboard: `DATABASE_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `PUBLIC_ORIGIN` (HTTPS origin with no path). Do not commit these credentials.
4. Install dependencies, run `npm run check`, run integration tests against a test database, and review authentication, rate limits, moderation, privacy notice, deletion policy, and database backups before launch.
5. Connect the frontend to same-origin API; do not enable live mode or send invitations until end-to-end Google login, multi-account tests and authorization checks pass.

## API
- GET /auth/google, /auth/google/callback (state + PKCE + nonce, Google identity token verification)
- GET /api/me; POST /api/logout; DELETE /api/me
- GET /api/apps; GET /api/my-apps; POST /api/apps; PATCH or DELETE /api/apps/:id
- GET or POST /api/requests; POST /api/requests/:id/respond
- GET /api/tests; POST /api/tests/:id/join or /leave; PUT /api/tests/:id/notes
- GET /health

Mutating requests use same-origin JSON and session cookies. Test participation is self-reported, not a verified Google Play event. Time elapsed is distinct from actual daily reports; no automatic check-ins, paid ratings or public review obligations. App testing links are visible only to testing participants or app owners in the test record. The service is a development foundation and not a security-audited production release. Remaining work includes frontend integration, server-side and browser tests, abuse controls, user reporting/moderation, durable operational monitoring and exact production privacy/terms.

## PROMETEI contact
- Official Android download: https://play.google.com/store/apps/details?id=com.meshnetwork.app
- GET /api/me returns the signed-in user's own `prometei_contact`.
- PUT /api/me/prometei-contact with JSON `{"code":"0x<64 hexadecimal characters>"}` saves only a 66-character public contact address; DELETE removes it.
- GET /api/requests/:id/contact returns only the other participant's contact and only for an accepted request.
- The authenticated TestSwap chat works even without a saved messenger address. The PROMETEI handoff requires contacts for both participants.
- The format is checked by frontend, API and database constraint. It is not an ownership or existence check; never request a private key.
- No contact is included in the public catalog or pending request responses. Contacts are not embedded in exported local notes. The preview keeps contacts local; live frontend connection and access-control integration tests remain outstanding.

## One-time installation review
Each newly accepted assignment has one review. Legacy assignments retain the previous workflow. The tester submits a private image from the installation panel or marks a screenshot already sent through PROMETEI. The latter stores only review metadata and relies on the owner's manual inspection. It does not import messenger content. Diary time starts on first submission. Replacements keep the start date. Only the app owner can decide on the current submission. A confirmation is a human statement and conveys no official Play status.

A TestSwap proof is re-encoded with Sharp, stored once and referenced by its chat card. The image is cleared on decision, cancellation or expiry after 30 days with hourly cleanup. Separate chat photos have a 30-day history, with up to 10 photos per participant per room per day. Native messages follow the messenger's own retention rules.

Run npm install with optional platform binaries for Sharp, then node --test *.test.mjs test/*.test.cjs. For isolated API coverage install @electric-sql/pglite locally and run node test/instant.local.mjs. For browser fixtures run python -X utf8 test/installation-browser.py with Playwright and Edge installed.
