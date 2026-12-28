Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of nine core startup, authentication and environment helpers

# `server/_core/env.js`

**READ: 2 lines, 76 bytes. Status REAL module shim; runtime use UNVERIFIED.** Re-exports `ENV` from `env.ts` (`:1-2`) rather than independently defining configuration. A direct reference to this exact relative spelling was not found in the checked core/central router paths; build/runtime resolution may differ. Do not treat a shim as proof that any secret is present or a provider works.

# `server/_core/types/cookie.d.ts`

**READ: 6 lines, 137 bytes. Status REAL TypeScript declaration only.** Declares a `cookie.parse` input/options/output signature (`:1-6`); it supplies no runtime parser or cookie-security policy. No claim of session behavior follows from a type declaration.

# `server/_core/socketio.ts`

**READ: 16 lines, 417 bytes. Status REAL in-process singleton; live event delivery UNVERIFIED.** Stores a nullable Socket.IO instance and exposes setters/getters (`:6-15`); `server/webrtc.ts:12,33` sets it, and `server/routers/messageRouter.ts:13,86` retrieves it for messaging. Until initialized it returns null; this module itself neither authenticates socket clients nor stores messages.

# `server/_core/authenticationRoutes.ts`

**READ: 13 lines, 516 bytes. Status REAL route registration; deployment and login UNVERIFIED.** `server/_core/index.ts:11,193` registers this module. It denies every method on the retired development-login path with no-store and 404 before registering OAuth and email routes (`:5-12`). This supports a source-level block, not proof of deployed protection or successful login.

# `server/_core/context.ts`

**READ: 28 lines, 658 bytes. Status REAL request-context construction; authentication behavior UNVERIFIED.** `server/_core/index.ts:13,275` provides it to the tRPC adapter. It calls `sdk.authenticateRequest` and, on any exception, supplies a null user for public procedures (`:11-26`). Protection depends on downstream middleware, not this optional-auth context alone; swallowing all failures also hides the distinction between absent credentials and internal authentication errors.

# `server/_core/systemRouter.ts`

**READ: 29 lines, 709 bytes. Status REAL RPC handlers; health and delivery proof UNVERIFIED.** Mounted as `system` in `server/routers.ts:20,331`. Public health validates a nonnegative timestamp and returns a constant `ok` (`:5-14`); it does not check database, provider, release or creator journeys. The admin-only notification mutation calls the notification helper and returns its delivery boolean (`:16-27`); no owner message was sent.

# `server/_core/startup.ts`

**READ: 28 lines, 811 bytes. Status REAL startup orchestration; actual execution and DB outcomes UNVERIFIED.** `server/_core/index.ts:19,140` awaits these tasks during startup. It invokes schema bootstrap and the challenge-revenue integrity check separately; errors are logged and swallowed, followed by a completion log (`:10-27`). Its own comment describes deletion of non-Stripe challenge rows and a counter reset (`:19-22`); therefore a simple app restart can invoke a data-changing check in this source, not merely a read-only schema check. The startup orchestrator does not establish what happened on any past release or deployed database; its called functions require separate review. A logged completion is not proof either operation succeeded.

# `server/_core/env.ts`

**READ: 19 lines, 1,000 bytes. Status REAL environment mapping, provider readiness UNVERIFIED.** Exposes app/environment, OAuth, owner ID, Forge URL and provider settings to core clients (`:1-18`). Secret-bearing keys with empty fallback: `JWT_SECRET` (`:3`), `DATABASE_URL` (`:4`), `OPENAI_API_KEY` (`:9`), `STRIPE_SECRET_KEY` (`:10`), `STRIPE_WEBHOOK_SECRET` (`:11`), `TELEGRAM_BOT_TOKEN` (`:12`), `REPLICATE_API_TOKEN` (`:16`) and `POLLO_API_KEY` (`:18`). Other mapped settings are `VITE_APP_ID`, `OAUTH_SERVER_URL`, `OWNER_OPEN_ID`, `NODE_ENV` and `BUILT_IN_FORGE_API_URL`. Empty defaults do not prove provider configuration or work; no environment secret was read or used.

# `server/_core/cookies.ts`

**READ: 48 lines, 1,299 bytes. Status REAL cookie-option helper; deployed proxy/browser behavior UNVERIFIED.** Email and OAuth routes use this helper (`server/_core/emailAuthRoutes.ts:13,57,82`; `server/_core/oauth.ts:4,44`). It chooses HTTP-only, root path, `SameSite=None`, and Secure when request protocol or an `x-forwarded-proto` entry says HTTPS (`:11-21,42-47`). Domain-setting logic is commented out (`:27-40`); cookies therefore use the framework's default host scope. Where not judged secure, `SameSite=None` cookies may be rejected by modern browsers; forwarded-header trust and proxy behavior require deployment-specific verification, not an assumption of exploitability.
