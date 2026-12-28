Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Individual reads of historical query artifacts, part 1

# Scope for all three query-artifact records

These are tracked JSON Git blobs from 2025, not a connection to any database. We opened and parsed the complete blobs locally, including command, query, rows, messages and output; individual row values and connection details were withheld for privacy. Their timestamps below come from their filenames in UTC, not independent server-time verification. A saved success-shaped record with empty stderr is historical evidence of the recorded command/output, not independent proof of the target, durable effects or today's schema. `CREATE TABLE IF NOT EXISTS` does not change an already-existing table. No statements were executed during this audit.

# `.manus/db/db-query-1766522272456.json` — 3,153 bytes
**UNVERIFIED historical schema output, 2025-12-23 20:37 UTC.** `SHOW CREATE TABLE ab_test_variants` (`:2`) records an ID, content reference, variant information, metrics, keys and cascading content FK across `:4-30`. It connects to Drizzle snapshots showing later drop/recreation cycles ([record](./18_READ_RECORDS_20261228_jp.md)). The output is not proof of current rows or schema. No specific query error in this artifact.

# `.manus/db/db-query-1766522303817.json` — 566 bytes
**UNVERIFIED historical schema output, 2025-12-23 20:38 UTC.** `SHOW TABLES` for `unified_content` (`:2`) returned one named row (`:4-8`); not current database proof. No error recorded.

# `.manus/db/db-query-1766522321676.json` — 1,149 bytes
**UNVERIFIED historical information-schema output, 2025-12-23 20:38 UTC.** Query `:2` returned four table names: platform adaptations, content performance, optimization history and orchestration runs (`:4-17`). This establishes only the saved output, not functionality or present schema. No error recorded.

# `.manus/db/db-query-1766526814079.json` — 385 bytes
**UNVERIFIED historical schema check, 2025-12-23 21:53 UTC.** A `SHOW TABLES LIKE` live-table pattern (`:2`) produced no rows (`:4`) with empty stderr (`:7`). Its historical target and timing do not prove current absence. No error recorded.

# `.manus/db/db-query-1766526968766.json` — 409 bytes
**UNVERIFIED historical destructive-query record, 2025-12-23 21:56 UTC.** It records `DROP TABLE IF EXISTS ab_test_variants` (`:2`) with no rows or stderr (`:4-7`). A table drop can remove rows if actually executed on a populated target; the artifact alone does not establish target identity, prior rows, data loss or current state. A later saved list contains the table again ([record](./18_READ_RECORDS_20261228_kt.md)), but same-database identity and intervening events remain unverified.

# `.manus/db/db-query-1766526993182.json` — 396 bytes
**UNVERIFIED historical schema check, 2025-12-23 21:56 UTC.** A `SHOW TABLES LIKE` check for `live_streams` (`:2`) returned no rows (`:4`). It connects to the following historical create records, not to a current database. No error recorded.

# `.manus/db/db-query-1766527009904.json` — 1,645 bytes
**UNVERIFIED historical schema-change record, 2025-12-23 21:56 UTC.** It records `CREATE TABLE IF NOT EXISTS live_streams` with creator, status, viewer and tip counters and indexes (`:2`), and empty output/stderr (`:4-7`). It has no FK in this initial definition; a later `IF NOT EXISTS` variant mentions one but would not retrofit an existing table. Neither record proves deployed schema or streaming.

# `.manus/db/db-query-1766527055522.json` — 1,079 bytes
**UNVERIFIED historical schema-change record, 2025-12-23 21:57 UTC.** It records creation-if-absent of `live_stream_viewers` with stream/user IDs, join/leave times, duration and indexes (`:2`), with no FK in that definition. Empty output/stderr is not proof of the current target or playback. No statement was run here.

# `.manus/db/db-query-1766527060649.json` — 1,207 bytes
**UNVERIFIED historical schema-change record, 2025-12-23 21:57 UTC.** It records creation-if-absent of `live_stream_tips` with decimal amount, message, creator/platform shares and indexes (`:2`); initial definition has no payment-status/provider ID or FK. Later attempted additions do not independently establish what the active table contains. No current payment is proven.

# `.manus/db/db-query-1766527065357.json` — 1,487 bytes
**UNVERIFIED historical schema-change record, 2025-12-23 21:57 UTC.** It records creation-if-absent of `live_stream_donations` with amounts, shares, method, payment status and indexes (`:2`). This historical definition is different from the later Drizzle 0016 set; not evidence of a real donation or current schema.

# `.manus/db/db-query-1766529723601.json` — 697 bytes
**UNVERIFIED historical schema output, 2025-12-23 22:42 UTC.** `SHOW COLUMNS` for the users role (`:2`) returned one field (`:4-13`). It does not establish a particular user's current permissions or login. No error recorded.

# `.manus/db/db-query-1766608823145.json` — 2,474 bytes
**UNVERIFIED historical schema output, 2025-12-24 20:40 UTC.** `DESCRIBE subscription_tiers` returned ten fields (`:2-85`), including `price_in_cents` and `billing_period`; this helps explain two neighboring failed inserts using other price column names ([errors](./18_READ_RECORDS_20261228_ku.md)). It does not prove a current tier, checkout or schema.

# `.manus/db/db-query-1766608854434.json` — 644 bytes
**UNVERIFIED historical mutation record, 2025-12-24 20:40 UTC.** It records a `subscription_tiers` INSERT using `price_in_cents` (`:2`) and empty output/stderr (`:4-7`). This is not a provider charge, active subscription or proof of the destination database. No data was inserted here.

# `.manus/db/db-query-1766611523643.json` — 415 bytes
**UNVERIFIED historical schema check, 2025-12-24 21:25 UTC.** It records a `SHOW TABLES LIKE` check for `recruiter_commissions` and no returned rows (`:2-4`). It precedes a separate create-if-absent record but does not prove current absence. No error recorded.

# `.manus/db/db-query-1766611529771.json` — 1,283 bytes
**UNVERIFIED historical schema-change record, 2025-12-24 21:25 UTC.** It records creation-if-absent of `recruiter_commissions` with recruiter, creator, transaction, amount/rate, payout fields and indexes (`:2`); no foreign keys are defined in that query. Empty stderr is not proof a commission was earned or paid. No DB accessed.
