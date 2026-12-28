Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full-read records for selected server tests and top-level modules

All observations refer to the pinned source. REAL code or tests are not proof of a live outcome; mocked contexts are SIMULATED. No server, database or provider was contacted in this review.

# `server/aiBot.test.ts` — 7,342 bytes
Integration tests insert and query a real database user and bot events, then test role-aware responses, onboarding plans, scripts and history (`:7-45,47-257`). Calls to response generation may require an LLM provider (`:47-82`). Not run: database and provider are forbidden. The tests check nonempty content and rows, not actual useful creator results; a passing assertion would not prove provider quality.

# `server/auth.logout.test.ts` — 1,625 bytes
A mocked HTTPS tRPC context invokes `appRouter.auth.logout` and asserts a success response and one cleared secure HTTP-only cookie (`:13-60`). This is a useful unit scope, but it imports the full router (`:2`) and no real login/session/browser is tested. Not newly run here because full-router import effects have not been shown isolated; previous audit test results, if any, remain separate.

# `server/better-sqlite3.d.ts` — 479 bytes
Declares an ambient subset of `better-sqlite3` database/statement and transaction types (`:1-15`). It is a compile-time approximation, not a SQLite implementation or connection. Methods and return types are loosely typed; no runtime error or live database conclusion follows from this declaration.

# `server/cloneCommandPrompt.test.ts` — 1,735 bytes
Two tests call clone-command prompt builders and check that user/reference hairstyle direction remains authoritative over old forced defaults (`:1-34`). They are SIMULATED text checks, not a real generated likeness or owner acceptance. Selected containment assertion lines `:13-15,29-32` were safely classified as noncredential assertions. Not newly run: the test imports the router and its transitive side effects need separate isolation review.

# `server/fgh-integration.test.ts` — 3,489 bytes
Tests create/list product, course, service, pending order and commission through `db-fgh` (`:1-133`). The order assertion expects pending (`:99-118`); the commission assertion only asserts true after the call (`:120-131`) and does not establish actual payment or payout. Skipped: database-backed writes are forbidden. IDs and money values are test examples, not live transactions.

# `server/llmReliability.test.ts` — 4,013 bytes
Two mocked-fetch tests cover a 429-to-secondary-provider fallback/circuit counter and forwarding a caller token limit (`:21-114`). Variables `OPENAI_API_KEY` at `:33,83` and `LLM_FALLBACK_API_KEY` at `:36` have credential-shaped or unknown fixture values; withheld and not used. The test is SIMULATED and its mock success is not a real provider result. Not newly run: original fixture values may not be used and would need safe in-memory substitution plus isolated import review before execution.

# `server/ownerControl.test.ts` — 9,328 bytes
Creates test users, Telegram and WhatsApp records and bot events, then checks registry listings, health counts, toggles and governance (`:7-69,72-284`). Values for `botToken` (`:45`) and `apiKey` (`:56`) are placeholder-shaped; withheld and not used. Not run: actual database writes/toggle behavior are forbidden. The asserted active labels do not prove real messaging, deployments or provider health; channel-name assertions at `:122-126` are noncredential.

# `server/products.ts` — 1,328 bytes
An exported Stripe product configuration declares a test item and starter, course and mentorship prices/types (`:6-50`). REAL static configuration, not proof that Stripe products exist, checkout is connected, prices are current or paid delivery occurs. The `priceUsd` field is described as cents (`:9`), so consumers must not interpret the raw integer as dollars. No direct runtime failure is established here.

# `server/routerGuardianRouter.ts` — 1,834 bytes
A protected router checks `owner` or `admin` before invoking a fixed local guardian command, reading its historical log, or returning process health (`:10-56`). Audit errors may be returned as objects rather than thrown (`:20-27`), while invalid JSON in the saved-log query is not caught (`:36-39`). Its role spelling must be reconciled with the actual current role model and mount before assuming owner access; these are source risks only. The command was not executed.

# `server/routers.test.ts` — 9,637 bytes
Tests router callers with mock contexts across auth, waitlist, user, content, analytics, network, video, payment, cultural and brand paths (`:5-293`). Several invoke writes, database-backed paths or provider generation/payment (`:39-63,145-156,198-235`), so the suite was not run. A mock user and a returned `success` are not a real login, upload, charge or fulfilled transaction; some assertions may target historical router names and require separate current API reconciliation.

# `server/storage.ts` — 2,932 bytes
Provides Forge storage upload/download URL helpers using configured base URL and key (`:4-41,66-102`); normalizes leading slashes and sends multipart upload. Upload checks non-OK status (`:79-89`) but the download helper parses JSON without an explicit `response.ok` check (`:32-41`), so a provider error may be handled as malformed/missing URL rather than a clear HTTP failure. `BUILT_IN_FORGE_API_URL` and `BUILT_IN_FORGE_API_KEY` are configuration names (`:8-14`), no values in this file or used. Provider and storage behavior were not tested.
