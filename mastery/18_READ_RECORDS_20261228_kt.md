Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Individual reads of historical query artifacts, part 2

[Scope and privacy limits](./18_READ_RECORDS_20261228_ks.md): saved 2025 artifacts only, not a present database check; queries were not executed.

# `.manus/db/db-query-1766612586410.json` — 6,578 bytes
**UNVERIFIED historical schema output, 2025-12-24 21:43 UTC.** `SHOW TABLES` returned 68 names (`:2-209`), including `ab_test_variants`, livestream, marketplace, payments, subscriptions and messaging tables. This is evidence of that saved list, not present functionality or table contents; a prior saved drop of the A/B table is in [part 1](./18_READ_RECORDS_20261228_ks.md), but same target/intervening recreation are unverified. No error recorded.

# `.manus/db/db-query-1766646934601.json` — 3,181 bytes
**UNVERIFIED historical schema output, 2025-12-25 07:15 UTC.** `DESCRIBE marketplace_products` returned 13 fields (`:2-109`) including IDs, type, price, status and fulfillment fields. It did not show the later `category` addition in this output. Not a current schema or product proof.

# `.manus/db/db-query-1766646939222.json` — 3,198 bytes
**UNVERIFIED historical schema output, 2025-12-25 07:15 UTC.** `SHOW COLUMNS FROM marketplace_products` returned the same 13 field names as the neighboring describe record (`:2-109`). This is a separate saved output, not an independent check here or evidence of sales.

# `.manus/db/db-query-1766646973716.json` — 465 bytes
**UNVERIFIED historical schema-change record, 2025-12-25 07:16 UTC.** It records an `ALTER TABLE marketplace_products ADD COLUMN category` (`:2`) with empty stderr (`:7`). The earlier 13-column outputs did not list that field; execution and present schema are not independently verified.

# `.manus/db/db-query-1766647019145.json` — 604 bytes
**UNVERIFIED historical schema-count output, 2025-12-25 07:16 UTC.** It records an information-schema column count query and one result (`:2-8`). Its query does not restrict `TABLE_SCHEMA` (`:2`), so the count could include matching names in multiple schemas; do not treat it as a verified count for today's app DB.

# `.manus/db/db-query-1766656592159.json` — 471 bytes
**UNVERIFIED historical schema-change record, 2025-12-25 09:56 UTC.** It records adding a PayPal-email user column if absent (`:2`) with empty stderr (`:7`). A field definition does not establish a configured payout account, provider transfer or current schema.

# `.manus/db/db-query-1766656804390.json` — 591 bytes
**UNVERIFIED historical schema-change record, 2025-12-25 10:00 UTC.** It records adding a status enum to `live_stream_tips` if absent (`:2`), with empty stderr (`:7`). This is a status column, not independent charge confirmation; it also differs from the separate Drizzle 0016 stream-tip schema. Current application is unverified.

# `.manus/db/db-query-1766666978068.json` — 1,775 bytes
**UNVERIFIED historical schema-change record, 2025-12-25 12:49 UTC.** It records `CREATE TABLE IF NOT EXISTS live_streams` with a cascading user FK (`:2`). The earlier creation-if-absent record lacks that FK; this later statement cannot retrofit an already-existing table. Actual deployed constraints are not established.

# `.manus/db/db-query-1766666982789.json` — 1,348 bytes
**UNVERIFIED historical schema-change record, 2025-12-25 12:49 UTC.** It records a viewer table definition with stream cascade and user set-null FKs (`:2`). An earlier create-if-absent version lacked those FKs, so repeating `CREATE IF NOT EXISTS` would not add them to an existing table. No live viewer or schema is proven.

# `.manus/db/db-query-1766666987787.json` — 1,802 bytes
**UNVERIFIED historical schema-change record, 2025-12-25 12:49 UTC.** It records a tips table definition with status, confirmed time and cascading FKs (`:2`). An earlier creation record omitted several fields and FKs; `IF NOT EXISTS` does not reconcile an existing table. No completed tip or provider payment is proven.

# `.manus/db/db-query-1766666993046.json` — 2,072 bytes
**UNVERIFIED historical schema-change record, 2025-12-25 12:49 UTC.** It records a donation table definition with payment status, provider-intent field, completion time and cascading FKs (`:2`). The earlier initial creation is narrower; `IF NOT EXISTS` does not retrofit it. No donation, charge, payout or present schema is established.

# `.manus/db/db-query-1766668082843.json` — 4,274 bytes
**UNVERIFIED historical schema output, 2025-12-25 13:08 UTC.** `DESCRIBE users` lists 19 fields including snake-case payout handles (`:2-157`). A neighboring failed query used camel-case names and received unknown-column error ([part 3](./18_READ_RECORDS_20261228_ku.md)). It is not a present user or payout check.

# `.manus/db/db-query-1766671900867.json` — 879 bytes
**UNVERIFIED historical result, 2025-12-25 14:11 UTC.** It records a query for the latest live-stream tip and one row (`:2-16`). In-memory classification of the stored row found pending status and creator/platform shares summing to the stored amount with an 85% creator share. This is a pending historical database record, not proof of a provider charge or payout; identifying row values are withheld.

# `.manus/db/db-query-1766671936270.json` — 999 bytes
**UNVERIFIED historical result, 2025-12-25 14:12 UTC.** It selects the latest tip's identifier, shares, status and timestamp and records one pending row (`:2-15`); its stored shares sum to the amount and imply 85% to the creator. This does not establish that payment was taken, a payout occurred or current status; individual row values are withheld.

# `.manus/db/db-query-1766671964260.json` — 550 bytes
**UNVERIFIED historical user lookup, 2025-12-25 14:12 UTC.** It records a filtered `users` query returning zero rows (`:2-4`); identifying search literals are withheld. It does not prove present user absence or login failure.
