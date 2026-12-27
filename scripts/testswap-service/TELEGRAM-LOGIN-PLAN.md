# TestSwap Telegram sign-in: deployment prerequisites

**This feature is deliberately not activated in the growth preview.** The Telegram bot and website currently use different stores and identities. No existing sessions, database credentials, Telegram bot tokens or real user records have been read or changed.

Official protocol: https://core.telegram.org/bots/telegram-login (OpenID Connect + PKCE, not legacy browser-provided hash or unverified username).

1. In the actual bot's BotFather settings, register the permitted HTTPS origin and exact callback URL, and retrieve its client ID/secret privately into the managed host's environment. Do not commit them, use phone scopes or request unsolicited write access.
2. Before adding a login button, implement server-side OAuth authorization-code flow with a single-use state + nonce, PKCE (S256), a secure short-lived browser-bound cookie and a fixed callback. Validate issuer, audience, expiry, nonce and signature using Telegram's trusted JWKS. Reject missing, replayed or mismatched tokens, and keep fixed allowed return paths.
3. Add a unique (provider, issuer, subject) identity mapping to an existing ts_users.id. The user must first authenticate with PROMETEI and explicitly link their independently authenticated Telegram account. Never match on display name, username, phone number or an unauthenticated token. Prevent collisions and require re-authentication for link/unlink; disallow unlinking the final login method. Preserve all existing users and tests. New Telegram-only registrations must be separate until an explicit verified link is made.
4. Website requests currently require a saved PROMETEI contact and the database stores a NOT NULL Google subject field; do not make up contact codes or reuse Telegram IDs as a Google subject. A future provider-neutral account/contact design must preserve authorization and chat rules; until then, existing account linking and PROMETEI contact verification are separate from Telegram-only registration.
5. Release behind an environment flag, default off. Test successful and denied login, account collision, replay, altered claims, missing provider configuration, alias-domain expiry and session rotation with nonproduction accounts and database. Confirm logout and existing PROMETEI sign-in before rollout. No live auth rollout until those tests pass.

The current growth release instead offers a direct link to the bot, which works with Telegram independently of website sign-in.
