Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full-read records for acquisition, payout, persona and Body Cinema migrations

All entries are **READ; REAL migration definitions / UNVERIFIED database state**. These files were inspected, not executed; table definitions and status flags do not prove a live result.

# `drizzle/0017_creatorvault_recruiter_os.sql` — 1,768 bytes
Creates recruiter creator profiles with unique platform/handle, source, scored opportunity, outreach, onboarding and Stripe-link status (`:1-39`). Defaults such as zero scores and `not_started` are bookkeeping, not verified audience or payment activity. Depends on no other table in this file; the 0018 conversion tables reference it.

# `drizzle/0018_creatorvault_conversion_engine.sql` — 6,616 bytes
Adds one intelligence, packet, automation and priority row per recruiter profile, plus high-ticket packages (`:1-122`). Profile-linked intelligence and packets cascade on profile deletion (`:21,47,73,118`); forecast and conversion-probability fields (`:6-16`) are estimates, not cash. Status or package data does not itself connect an external provider.

# `drizzle/0019_creatorvault_daily_revenue_engine.sql` — 4,598 bytes
Defines daily plans, creator pipelines/events and daily revenue snapshots (`:4-90`). Comment says real revenue comes from subscription/transaction data (`:1-2`); the tables store amounts and source references but do not themselves validate underlying money. Pipeline uses a numeric `creator_id` with no creator foreign key (`:28,48-55`), while the earlier 0003 creators table uses string IDs (`0003_overconfident_nico_minoru.sql:1-4`); identity mapping requires the actual consuming code and is not established by these definitions. No database state was read.

# `drizzle/0020_creatorvault_activation_war_room.sql` — 6,424 bytes
Adds daily aggregate snapshots, per-creator status, blockers and interventions (`:4-126`). Fields declare ledger backing and synthetic/projection exclusion with defaults (`:21-26,64-66`), but a boolean assertion does not verify its source data. Nullable `profile_id` participates in the declared uniqueness keys (`:38,69,81,95,105,122`), so uniqueness behavior for absent profiles depends on the database and should not be assumed to ensure one row per missing profile.

# `drizzle/0021_creatorvault_top5_activation_sprint.sql` — 3,366 bytes
Creates a fixed-ranked daily activation queue with ledger outcome fields, separate projected values, a default missing-first-payment blocker, and uniqueness by date/rank and date/handle/platform (`:1-73`). A default ledger-backed flag (`:56-59`) and a top-five name are not independent evidence that a transaction, payout or outreach occurred. The separate seed migration must be evaluated separately.

# `drizzle/0022_creatorvault_first_dollar_recovery.sql` — 5,426 bytes
Creates a checkout recovery queue and first-dollar creator clocks (`:4-101`), with nonnegative and bounded-score checks and booleans excluding synthetic metrics, fake urgency and automated outreach (`:58-63,97-100`). These checks constrain stored flags and numbers; they cannot independently prove a session, payment or ledger source is genuine. It relies on values supplied by the producer and does not itself contact Stripe or send anything.

# `drizzle/0023_vaultx_body_cinema_collection.sql` — 1,419 bytes
Creates Body Cinema collection records with creator/project IDs, assets, plans, exports, default price and publication ID, then adds fields to editor projects (`:1-29`). Default status is `ready` even though asset URLs and export data are nullable (`:9-16`), so ready alone is not a completed render or sellable collection. ALTER statements depend on an existing editor-project table; execution and dialect compatibility were not tested.

# `drizzle/0024_stripe_creator_net_payouts.sql` — 3,616 bytes
Adds creator payout policy, Connect account identifier, payout records and references on transactions/live tips/donations (`:1-66`). Charge, transfer, idempotency key and transfer group are uniquely constrained (`:44-47`), while creator deletion is restricted (`:48`); statuses and fee/net/creator/platform amounts allow a payout ledger to track stages (`:27-41`). This migration is explicitly additive and does not itself issue a transfer or prove an account was paid; the source-level payout path and its evidence must be followed separately. Required existing tables and actual deployment are unverified.

# `drizzle/0025_persona_vault_chained_continuity.sql` — 5,306 bytes
Defines owner-scoped persona vaults/assets and generation chains/segments with hashes, authorization history, leases, ordering, idempotency and bounded durations/frame rates (`:1-108`). Composite persona-owner foreign keys and restrictive deletes (`:17-20,35-37,65-69,100-107`) define intended integrity, not proof of real identity consent or provider renders. Its claimed additive scope (`:1`) is source intent, not evidence of application.

# `drizzle/0026_body_cinema_candidate_lifecycle.sql` — 1,959 bytes
Creates the Phase A source-and-candidate lifecycle, storing creator/source identity and hash, rights assertion, treatment, candidate, review and decision snapshots (`:1-33`). Initially only one creator/source pair is allowed (`:28-30`); 0027 modifies that uniqueness. The file expressly omits a project foreign key because the project table is runtime-provisioned and relies on service transaction verification (`:35-37`), so the table alone does not enforce that relationship. No media is produced by this migration.

# `drizzle/0027_body_cinema_plan_source_scope.sql` — 674 bytes
An atomic ALTER removes the creator/source singleton and adds a generated scope keyed to the Body Directed assertion version, retaining a singleton for other assertions (`:1-8`). It is a planned database operation, not evidence that it ran; compatibility with the actual database/version and pre-existing data was not tested. The expression uses a per-lifecycle ID for the directed scope and therefore allows distinct plans for the same source.

# `drizzle/0099_clone_engine_tables.sql` — 5,519 bytes
Adds clone profiles, passports, video/voice generations, consent, distribution and vault assets, then alters existing clone generation/training tables (`:1-149`). The comment calls it safe to run repeatedly (`:4`), but `CREATE TABLE IF NOT EXISTS` does not reconcile an already-existing incompatible definition, and the ALTER statements still depend on existing tables and supported SQL syntax (`:132-149`); no execution was tested. Stored consent or completed/default statuses are not verified consent, successful generation or distribution; the current clone router's generation/distribution is held.

# `drizzle/9999_vaultx_autonomous_acquisition_operator.sql` — 4,469 bytes
Defines acquisition config, creator leads, queued outreach actions, operator runs, handoff cases and telemetry (`:1-130`). It has indexes and lead IDs but no declared foreign keys among the action, lead, run and telemetry tables in this file; relationships therefore rely on application logic. `sent_count`, `sent_at` and proof JSON are storage fields, not evidence of delivery; no external contact was made.
