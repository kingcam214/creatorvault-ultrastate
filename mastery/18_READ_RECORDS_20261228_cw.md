Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of OAuth, login, sessions and static-serving helpers

# `server/_core/oauth.ts`

**READ: 53 lines, 1,756 bytes. Status REAL callback source; live OAuth/login UNVERIFIED.** Registered by `server/_core/authenticationRoutes.ts:3,11`; callback requires code and state, exchanges them via SDK, upserts the user, signs a one-year cookie and redirects to home (`:12-50`). No browser-session state comparison is visible in this handler; the SDK decodes state as a redirect URI (`server/_core/sdk.ts:41-55`), while any additional provider checks are unknown. It permits an empty name when creating a session (`:39-42`), but `verifySession` rejects empty names (`server/_core/sdk.ts:213-222`), so that particular input can yield an unusable session. No user/provider was contacted.

# `server/_core/emailAuthRoutes.ts`

**READ: 90 lines, 2,860 bytes. Status REAL local-auth routes; live login UNVERIFIED.** Registered via `server/_core/authenticationRoutes.ts:2,12`. Login checks required fields, looks up an active account, compares a password, creates a session, sets a cookie, updates sign-in time, and returns user details (`:16-73`); errors return 500. Logout clears the cookie (`:80-88`) but this file does not revoke already-issued tokens. The login response also includes the session token in JSON (`:65-73`), so the HttpOnly cookie alone does not prevent page JavaScript from receiving that token; actual frontend handling is unverified. The withheld `:20` was inspected structurally with literals masked and reads a supplied password field, not a hardcoded credential.

# `server/_core/localAuth.ts`

**READ: 120 lines, 3,359 bytes. Status REAL local password/DB helper; live access UNVERIFIED.** The email route uses its normalized lookup, bcrypt comparison, sign-in update and duration/display-name functions (`server/_core/emailAuthRoutes.ts:6-12,33-63`). It filters lookup on active users, returns null for missing users or passwords, and also converts DB lookup errors to null (`:48-86`), so DB failures may appear to the login handler like invalid credentials. Sign-in update failures are logged but swallowed (`:93-102`). Remembered sessions are 30 days; others one day (`:105-115`). `DATABASE_URL` (`:19`) and `DB_PASS` (`:38`) have empty fallbacks; no credentials were read or used. Other redacted lines were structurally inspected and contained a parsing comment, connection property and function declaration rather than embedded credential values. The manual URL parsing (`:21-28`) may mishandle URL-encoded special characters or query parameters; configuration and impact are unverified.

# `server/_core/types/manusTypes.ts`

**READ: 69 lines, 1,327 bytes. Status REAL generated type definitions, not an implementation.** Defines request/response types for authorize, token exchange, user info and access checks (`:5-69`); `server/_core/sdk.ts:10-16` imports related types. Declaring fields does not validate tokens or contact the identity service.

# `server/_core/vite.ts`

**READ: 64 lines, 1,897 bytes. Status REAL development middleware and production static-serving source; deployed artifact UNVERIFIED.** `server/_core/index.ts:388-393` selects dev Vite versus static serving. Dev reads and transforms `client/index.html` with a cache-busting ID (`:14-47`); production serves `dist/public` under the current working directory and falls back to its `index.html` (`:50-63`). Missing dist only logs (`:52-56`) and SPA fallback is not proof a requested feature or API exists. No app was started.

# `server/_core/dataApi.ts`

**READ: 64 lines, 1,899 bytes. Status REAL external API client source; configured access and results UNVERIFIED.** Builds a Forge service endpoint and posts query/body/path/form inputs, checks status and parses JSON data (`:16-63`). It reports that `BUILT_IN_FORGE_API_KEY` is missing (`:23-25`), but the corresponding `ENV.forgeApiKey` is sourced from `OPENAI_API_KEY` (`server/_core/env.ts:9`): the error's named setting does not match the shown source mapping. Real provider configuration is unknown, and no API was called. The method embeds upstream error detail in thrown errors (`:48-52`), so downstream logging/exposure warrants review.

# `server/_core/sdk.ts`

**READ: 304 lines, 8,566 bytes. Status REAL OAuth/session SDK source; authentication and external identity operations UNVERIFIED in production.** The OAuth callback and tRPC context import it (`server/_core/oauth.ts:5`; `server/_core/context.ts:3,17`). OAuth state is base64-decoded as a redirect URI and passed to the token exchange (`:41-60`); there is no local binding validation shown in this module. Sessions use HS256 and an environment-derived key (`:157-197`), verify the signature and require nonempty openId, appId and name (`:200-233`), then look up or sync the user and update last sign-in (`:259-300`). Verification checks appId is nonempty but does not compare it to this app's configured ID (`:213-228`); cross-app effects depend on shared keys and other controls, not established here. Empty names or app IDs that can be signed by the caller are rejected when verified. An empty `JWT_SECRET` fallback exists in `server/_core/env.ts:3`; a separate isolated synthetic probe found the installed JOSE library rejects a zero-length key, not evidence of any deployed configuration or exploit. No DB, OAuth server or app was contacted.
