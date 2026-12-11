# TestSwap live service

This service hosts both the TestSwap web client and its API on one origin. The existing PROMETEI static website continues to run independently; the TestSwap page redirects to the dedicated service after it is deployed.

## Render Web Service

Create a Web Service from this repository and branch `render-original-content-20261201`.

- Name: `testswap-api`
- Region: Frankfurt
- Root directory: leave blank so changes to both the client and API trigger deploys
- Build command: `npm --prefix scripts/testswap-service install`
- Start command: `npm --prefix scripts/testswap-service start`
- Health check path: `/health`
- Runtime: Node 22 or later
- Add a persistent PostgreSQL database in Frankfurt; use its internal connection URL

The service serves the TestSwap page at `/` and `/testswap-web/`. The existing static page on `prometei-web-2.onrender.com/testswap-web/` redirects visitors to `https://testswap-api.onrender.com/`. If Render assigns a different service URL, update the redirect host in `testswap-web/live.js` before deployment.

Run the source syntax check from the repository root:

```sh
npm --prefix scripts/testswap-service run check
```

## Google OAuth

Create a Google OAuth client with application type **Web application**.

- Authorized JavaScript origin: `https://testswap-api.onrender.com`
- Authorized redirect URI: `https://testswap-api.onrender.com/auth/google/callback`
- Requested scopes: `openid profile` only
- Do not add Google Play, Gmail, or other scopes

The service uses OAuth state, PKCE and nonce validation. Session cookies are HttpOnly, Secure and SameSite=Lax. Keep OAuth credentials out of Git and set them only as Render environment variables.

## Render environment variables

- `DATABASE_URL`: internal PostgreSQL connection URL
- `GOOGLE_CLIENT_ID`: OAuth client ID
- `GOOGLE_CLIENT_SECRET`: OAuth client secret
- `PUBLIC_ORIGIN`: exact HTTPS origin of this Web Service, with no path

The database schema is initialized by the service at startup. The `/health` endpoint checks database connectivity.

## Live features

- Google sign-in and persistent 30-day sessions
- Shared app catalog, private app management and deletion
- Incoming and outgoing testing requests, including optional reciprocal app offers
- Accepting or declining invitations
- Participation records, actual join/leave timestamps and daily testing notes
- PROMETEI contact code storage; another participant can retrieve it only after an invitation is accepted
- User data deletion

The PROMETEI app link is https://play.google.com/store/apps/details?id=com.meshnetwork.app. The contact code format is checked as `0x` plus 64 hexadecimal characters. This checks format only, not ownership or whether the contact exists. Never request a private key.

Test participation and reports are self-reported; they are not verified Google Play events. The service does not automate check-ins, require positive ratings or submit public reviews.

## Before opening registration to everyone

Configure the OAuth consent screen and its publishing state; verify which accounts can sign in. Review the published privacy notice, terms, deletion process, retention policy, backups, monitoring and moderation before inviting public users. Keep the service in a controlled test group until two-account sign-in, app creation, requests, accepted-contact visibility, test notes, logout and account deletion have been checked end to end.
