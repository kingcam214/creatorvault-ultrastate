Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of historical creator, marketplace, clone and VaultLive SQL

# `add_johanny.sql` — 221 bytes

**REAL historical INSERT statement; execution UNVERIFIED.** It would insert a named active creator with language, country, adult setting and city (`:1-2`). It connects to the user and creator workflows, but the file does not prove the row exists or is accurate today. Personal contact details are not repeated. No SQL was run.

# `add_johanny.ts` — 1,220 bytes

**REAL historical creator insert script; execution UNVERIFIED.** It checks for a username and otherwise inserts a creator profile and social handles using the Drizzle users schema (`:1-35`). It is a database mutation, not proof of onboarding, consent or live functionality. Its attributes differ in form from `add_johanny.sql:1-2`; no deployed row has been inspected. Not run.

# `add_johanny_details.sql` — 770 bytes

**REAL historical inserts; execution UNVERIFIED.** It adds an Emma network record, metadata and two brand affiliations for the named user (`:1-24`). Re-execution can create duplicates or fail depending on actual constraints; those constraints and current rows are not established. No SQL was run and contact values are not repeated.

# `clone_training_migration.sql` — 5,730 bytes

**REAL historical SQL definition; deployed schema UNVERIFIED.** It defines seven groups for uploads, frames, datasets, dataset items, model versions, jobs and evaluations (`:4-155`) and seeds a promoted baseline model record (`:157-159`). The seeded status is a claim, not proof of a trained artifact or production promotion. `:2` contains an inline MySQL command password-shaped literal of unknown validity; it was inadvertently displayed by an earlier reader and not used. The filter correction and transcript limitation are documented [here](./167_INLINE_DB_PASSWORD_REDACTION_NOTE_20261228.md). Nothing was executed.

# `fix-marketplace-schema.sql` — 1,802 bytes

**REAL historical schema change; execution UNVERIFIED.** It adds marketplace product columns for assets, access, shipping, inventory, services, prices, policy, publishing and counters (`:1-35`). SQL dialect/version compatibility and deployed schema are not established. No DDL was run.

# `migrate-marketplace.mjs` — 3,663 bytes

**REAL historical migration helper; execution UNVERIFIED.** It connects using `DATABASE_URL` and loops individual marketplace column additions (`:1-49`). It logs duplicate-column errors specially but logs other errors and continues, then prints migration complete (`:51-62`), so completion text does not prove every column was applied. Compare `fix-marketplace-schema.sql`, which also names a category column (`:3`) absent from this helper's listed alterations. No database was accessed.

# `update_yodeiris.sql` — 246 bytes

**REAL historical UPDATE statements; execution UNVERIFIED.** It targets one user ID for profile details and the related Emma network for social handles (`:1-10`). The plan and historical result files do not prove the rows exist or the changes were applied. Contact data are not repeated; no SQL was run.

# `update_yodeiris_telegram.sql` — 200 bytes

**REAL historical UPDATE statement; execution UNVERIFIED.** It writes a Telegram handle into one Emma network record's JSON metadata (`:1-4`). It neither contacts Telegram nor proves the user or metadata exists. No database was accessed.

# `vaultlive-db-verification.sql` — 10,081 bytes

**UNVERIFIED historical verification queries.** It describes active streams, viewers, tip/donation 85/15 splits, aggregate reports and exports (`:1-276,297-327`), with optional destructive cleanup commands commented out (`:279-294`). It expects `live_stream_viewers`, `live_stream_tips`, `live_stream_donations` and split columns (`:45,60-67,84-91`) unlike historical snapshot 0016's differently named tables and tip fields ([snapshot record](./18_READ_RECORDS_20261228_js.md)); deployed schema is unknown. Its stream summary joins viewers, tips and donations before counting and summing (`:103-124`), creating a many-to-many fan-out. A synthetic in-memory example demonstrates inflated counts and totals ([check](./20_OFFLINE_CHECKS_20261228_ah.md)); no actual report, payment, loss or production effect is proven. No SQL was executed.
