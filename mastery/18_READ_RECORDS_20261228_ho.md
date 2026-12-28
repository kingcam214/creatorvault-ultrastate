Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full-read records for migration seeds and journal scaffolding

# `drizzle/0021_seed_top5_activation_sprint.sql` — 13,457 bytes

**READ; REAL historical seed statements / UNVERIFIED production claims.** Inserts five dated ranked targets with proposed outreach, zero reported ledger outcomes and separate revenue projections (`:1-53`), then updates existing rows on duplicate (`:54-92`) and includes a proof query (`:94-102`). The JSON asserts selection from production records; those assertions were not independently checked. Importantly, the duplicate-update clause overwrites existing ledger totals, transaction counts, subscription counts, balances and payout counts with the seed's zero values (`:76-82`): if run against matching updated rows it could replace later snapshot values. It does not modify the underlying transactions in this file. No seed or query was executed; the five rows do not establish five real conversions.

# `drizzle/0022_seed_first_dollar_recovery.sql` — 24,051 bytes

**READ; REAL historical seed statements / UNVERIFIED payment evidence.** Inserts five source-described checkout recovery candidates (`:5-123`) and three creator clocks (`:125-168`), using sanitized historical references and duplicate-key updates; no messaging or payment operation is included. Two creator clocks are labeled `ledger_confirmed` and contain zero `ledger_first_transaction_cents` (`:125-132,140-147`), while claiming a first-dollar confirmation in the action text: that is an unresolved contradiction in the stored seed, not proof that money was collected. The `stripe_session_ref` fields use source-backed labels rather than independent provider verification (`:13-18,37-42,61-66,85-90,109-114`); row flags asserting Stripe/ledger backing do not prove the underlying event. The duplicate-update clauses modify queue/clock fields if run, but this file was not executed and neither provider nor database was contacted.

# `drizzle/meta/_journal.json` — 3,158 bytes

**READ; REAL Drizzle migration metadata / UNVERIFIED actual deployment.** Lists MySQL journal entries for migrations 0000–0016, followed by 0024–0027 (`:1-153`). Tracked files 0017–0023 and the two seeds, 0099 and 9999 exist but have no tags in this journal. That is a source-level ordering/coverage discrepancy, not proof that they were or were not applied by a different runner. The journal itself is not the database migration-history table and cannot establish installed schema.

# `drizzle/migrations/.gitkeep` — 0 bytes

**READ; PLANNED directory placeholder.** Empty tracked file keeps an otherwise empty migration directory (`0 bytes`); it is not a migration and connects to no database operation. No error or contradiction established.

# `drizzle/relations.ts` — 27 bytes

**READ; PLANNED/empty relation scaffold.** Contains only an empty named import from `./schema` (`:1`); it declares no relationships. That differs from the foreign keys separately declared in migration SQL and does not prove they are missing from the database. No runtime behavior or error established.
