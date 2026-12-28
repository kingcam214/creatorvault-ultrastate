Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of historical root test and simulated-job scripts

# `test-telegram-whatsapp.ts` — 3,793 bytes

**SIMULATED inbound messaging exercise; external operation UNVERIFIED.** It creates a bot/provider, feeds synthetic webhook messages and examines leads (`:1-98`), then queries a local SQLite events/leads database (`:100-118`). Its closing operational claim (`:121`) is not proof of real provider sends. `:12` bot-token and `:66` provider auth-token literals have illustrative indicators; validity unknown, values withheld. It was not run; no database or provider was accessed.

# `test-viral-optimizer.ts` — 5,112 bytes

**SIMULATED historical service exercise.** It supplies sample YouTube/TikTok inputs, inspects calculated scores and metrics (`:5-97`) and explicitly simulates actual performance numbers (`:98-110`). Its closing Christmas launch operational claim (`:115-121`) does not establish real-world performance or live readiness. It uses the legacy viral optimizer service, and was not executed under the database prohibition. No error result is claimed.

# `test_campaign_e2e.ts` — 1,853 bytes

**UNVERIFIED historical campaign integration script, not safe to run here.** It creates an AI drop and attempts a channel send (`:2-28`); if send reports success it records a test click and a synthetic purchase conversion amount (`:30-44`). That recorded conversion is not proof of a customer payment. It invokes messaging/service code and was not run; no send, conversion, DB or provider access occurred.

# `test_campaign_e2e_v2.ts` — 2,005 bytes

**UNVERIFIED historical BOOST-mode variant.** It attempts the same create/send flow with different sample content and records a synthetic click/purchase after reported success (`:5-45`). Its completion log is not charge or payout proof. It was not run because it can access a database and send to a provider.

# `test_create_drop_debug.ts` — 1,171 bytes

**REAL read-oriented database debugging script; results UNVERIFIED.** It connects to MySQL and selects one creator's VaultX content and media fields (`:11-29`). `:4` supplies a hardcoded credential-URL-shaped fallback to `DATABASE_URL`; validity unknown. The query output could expose content paths and was not requested or run. No database was contacted.

# `test_db_debug.ts` — 516 bytes

**REAL read-oriented database debugging script; results UNVERIFIED.** It selects a VaultX content row (`:7-12`). `:4` supplies a credential-URL-shaped fallback, and `:5` prints the complete effective database URL if run, a credential-disclosure risk. Its fallback is the same as the two neighboring debug scripts; validity unknown. It was not run.

# `test_rows_debug.ts` — 964 bytes

**REAL read-oriented database debugging script; results UNVERIFIED.** It queries and prints a VaultX content row and its result shape (`:10-22`). `:4` contains the same credential-URL-shaped `DATABASE_URL` fallback as the two related debug scripts; validity unknown. It was not run or used.

# `dry_run_job_creation.ts` — 2,624 bytes

**SIMULATED job creation.** It reads the historical creator scene-plan JSON, constructs an in-memory session with every shot missing (`:3-45`), creates an in-memory pending job and counts shots (`:49-74`), then writes a local result JSON (`:79-80`). The logs at `:76-77` say the job and shots are in the DB, but the source has no DB insertion: this is an explicit false impression in its output, not proof of persistence. It was not run or allowed to overwrite its result.
