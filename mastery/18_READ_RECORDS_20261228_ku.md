Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Individual reads of historical query artifacts and errors, part 3

[Scope and privacy limits](./18_READ_RECORDS_20261228_ks.md): saved 2025 artifacts only, not a current database check; no query was executed here.

# `.manus/db/db-query-1766671969541.json` — 1,452 bytes
**UNVERIFIED historical user lookup, 2025-12-25 14:12 UTC.** A latest-users query returned five rows of IDs, names, emails and roles (`:2-35`). Individual values are withheld; this is not evidence of current accounts or access. No query error recorded.

# `.manus/db/db-query-1766671978714.json` — 422 bytes
**UNVERIFIED historical mutation record, 2025-12-25 14:12 UTC.** It records a role UPDATE against one user ID (`:2`) with empty stderr (`:7`). This is not proof of a current administrator, affected-row count, or current database state; no role was changed here.

# `.manus/db/db-query-1766672101835.json` — 2,208 bytes
**UNVERIFIED historical schema output, 2025-12-25 14:15 UTC.** `DESCRIBE live_stream_tips` returned nine columns, including amount, creator/platform shares and status but not `confirmed_at` (`:2-77`); a later artifact records adding that column. It does not prove actual payments or current table shape.

# `.manus/db/db-query-1766672194785.json` — 469 bytes
**UNVERIFIED historical schema-change record, 2025-12-25 14:16 UTC.** It records adding nullable `confirmed_at` to `live_stream_tips` (`:2`) with empty stderr (`:7`). A timestamp field does not itself prove confirmation or provider payment; current effects are unverified.

# `.manus/db/db-query-1766675755660.json` — 1,011 bytes
**UNVERIFIED historical schema-change record, 2025-12-25 15:15 UTC.** It records a create-if-absent waitlist table with unique email and indexes (`:2`), empty output/stderr (`:4-7`). The definition does not establish actual signups or current constraints.

# `.manus/db/db-query-error-1766522315814.json` — 924 bytes
**REAL saved error output; current relevance UNVERIFIED, 2025-12-23 20:38 UTC.** A malformed combination of `SHOW TABLES` statements (`:2`) returned code 1 and MySQL/TiDB error 1064, syntax error (`:4-6`). A later information-schema query returned four names ([part 1](./18_READ_RECORDS_20261228_ks.md)); this is not a current incident.

# `.manus/db/db-query-error-1766526984851.json` — 605 bytes
**REAL saved error output; current relevance UNVERIFIED, 2025-12-23 21:56 UTC.** A `SHOW TABLES` OR composition returned code 1 and error 1064 syntax error (`:2,4-6`). Individual later table checks are separate evidence, not proof this query worked.

# `.manus/db/db-query-error-1766608818237.json` — 678 bytes
**REAL saved error output; current relevance UNVERIFIED, 2025-12-24 20:40 UTC.** A subscription-tier INSERT using `price` returned code 1 and error 1054, unknown `price` column (`:2,4-6`). The neighboring schema description instead lists `price_in_cents` ([part 1](./18_READ_RECORDS_20261228_ks.md)). No charge occurred here.

# `.manus/db/db-query-error-1766608828450.json` — 708 bytes
**REAL saved error output; current relevance UNVERIFIED, 2025-12-24 20:40 UTC.** Another tier INSERT used `price_cents` and returned code 1/error 1054 for that missing column (`:2,4-6`). A subsequent saved INSERT used `price_in_cents`; this does not itself prove subscription or checkout success.

# `.manus/db/db-query-error-1766608859610.json` — 597 bytes
**REAL saved error output; current relevance UNVERIFIED, 2025-12-24 20:40 UTC.** A subscription INSERT returned code 1/error 1265, data truncated for `status` (`:2,4-6`). It provides no evidence of an active subscription or customer payment.

# `.manus/db/db-query-error-1766608864898.json` — 855 bytes
**REAL saved error output; current relevance UNVERIFIED, 2025-12-24 20:41 UTC.** A subscription INSERT returned code 1/error 1452: the `fan_id` foreign key to users failed (`:2,4-6`). It was not retried or executed by this audit; no production state inferred.

# `.manus/db/db-query-error-1766612581270.json` — 1,404 bytes
**REAL saved error output; current relevance UNVERIFIED, 2025-12-24 21:43 UTC.** A founder-cohort CREATE referencing `user(id)` returned code 1/error 1824, failed to open the referenced `user` table (`:2,4-6`). A later saved table list is not proof this creation succeeded.

# `.manus/db/db-query-error-1766668073461.json` — 1,158 bytes
**REAL saved error output; current relevance UNVERIFIED, 2025-12-25 13:07 UTC.** A multi-count query referencing camel-case payout fields returned code 1/error 1054, unknown `cashapphandle` (`:2,4-6`). The later saved users description lists snake-case handles ([part 2](./18_READ_RECORDS_20261228_kt.md)); no live payout check occurred.

# `.manus/db/db-query-error-1766668078545.json` — 665 bytes
**REAL saved error output; current relevance UNVERIFIED, 2025-12-25 13:07 UTC.** An OR-composed `SHOW COLUMNS` query returned code 1/error 1064 syntax error (`:2,4-6`). The later describe output is a different saved query.

# `.manus/db/db-query-error-1766668091552.json` — 710 bytes
**REAL saved error output; current relevance UNVERIFIED, 2025-12-25 13:08 UTC.** An ALTER adding several payout fields returned code 1/error 1060, duplicate `cashapp_handle` (`:2,4-6`); the neighboring describe output already lists that field. The single error does not prove which other clauses or later changes applied. No DDL was run here.
