Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of legacy root deployment and database helpers

# `PUSH_FIX.sh` — 965 bytes

**UNVERIFIED historical push helper.** It checks for a local package file and pushes `main` (`:15-29`), then claims Railway can deploy (`:31-37`). A successful push alone would not prove a deployment; it conflicts with the currently documented VPS release path in `README.md:195`. It was not executed; no push was made.

# `deploy.sh` — 1,009 bytes

**REAL deploy wrapper; active use UNVERIFIED.** It changes into the configured app directory, installs frozen dependencies, optionally builds and runs `deploy_work_to_prod.sh` (`:8-35`). It says it does not SSH/SCP and is intended for the VPS or runner (`:4-6`). It is not the present audit's authorization to install on or restart production, and was not run. No file-specific execution error is claimed.

# `deploy_work_to_prod.sh` — 1,603 bytes

**REAL consolidated release entrypoint; current production use UNVERIFIED.** It requires root context, main push event, release SHA and workspace (`:9-19`), then executes the already-built `dist/consolidated-release-runtime.mjs` with selected environment injection variables removed (`:20-29`). Its comments say its controller handles preflight, read-only migration inspection, artifact backup, activation, live verification and rollback, and does not apply DDL (`:23-26`). The referenced controller must be inspected for actual logic; its current invocation does not prove authenticated journeys ([bridge](./105_RELEASE_LEARNING_BRIDGE_20261228.md)). Not executed.

# `ts-check.sh` — 941 bytes

**REAL local check wrapper; execution status UNVERIFIED.** It captures `npx tsc --noEmit` output and counts lines containing `error TS` (`:9-11`) instead of preserving the compiler exit code; it prints PASS if the count is zero (`:13-22`). A synthetic local command exiting 73 with a non-TypeScript diagnostic was reported PASS by the same shell logic ([check](./20_OFFLINE_CHECKS_20261228_ag.md)). This does not establish that the actual compiler failed or that this wrapper was used for a release.

# `apply-migration.ts` — 818 bytes

**REAL direct migration helper; historical use UNVERIFIED.** It opens `server/db` and reads `drizzle/0003_overconfident_nico_minoru.sql`, splits on statement breakpoints and executes each selected statement (`:1-16`). It logs per-statement failures but continues and exits zero (`:17-25`), so its completion message need not mean every statement succeeded. It also discards any whole segment beginning with a comment (`:9`); a local in-memory split of the pinned specific migration found 17 nonempty segments, all selected, so that particular discard did not occur for this file. It was not run and no database was contacted.

# `setup-postgres.sh` — 750 bytes

**REAL historical local setup script; current relevance UNVERIFIED.** It installs and starts PostgreSQL, creates a database/user and grants privileges (`:1-15`); it was not run. `:11` embeds an SQL user-password literal and `:16` embeds the same password in a PostgreSQL connection URL. Both are credential-shaped literals, with actual validity and scope unknown; neither value was printed, copied, tested or used. This older PostgreSQL setup does not prove the current application's MySQL deployment uses it.

# `get_user.js` — 386 bytes

**REAL historical database query helper; execution/results UNVERIFIED.** It loads environment configuration, connects to `DATABASE_URL` and queries user IDs, names and emails for a creator (`:1-8`). It prints matching personal data, so should not be casually run or shared. No database was contacted and no user result was observed.

# `init-sqlite.ts` — 9,208 bytes

**REAL historical local SQLite bootstrap; deployment use UNVERIFIED.** It opens/creates `creatorvault.db`, enables foreign keys and defines users, creators, marketplace, payments, payouts, commission, events and messaging tables (`:1-213`); it catches individual table-creation failures and nevertheless prints initialized status (`:215-229`), inserts a test user/event (`:231-248`) and adds viral tables (`:250-291`). The `botToken` field at `:159` is a schema column, not a literal credential. Its SQLite schema and readiness message do not establish today's MySQL schema or functioning production. It was not executed.
