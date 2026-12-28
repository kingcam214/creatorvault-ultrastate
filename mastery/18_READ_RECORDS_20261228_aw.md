Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Creation proof and revenue-router source reads

# `server/routers/creationProofRouter.ts`

**READ: 80 lines, 3,279 bytes. Status REAL review-service wiring; actual certification UNVERIFIED.** Mounted as `creationProof` (`server/routers.ts:290,992`). `getMine` asks the service for the signed-in user's proofs (`:35-40`). `review` uses owner middleware, then a second owner-ID/role condition, validates scores and a review packet with caller-supplied URLs and booleans, and passes the signed-in actor as both creator and reviewer (`:12-18,24-33,42-78`). This path's inputs alone do not establish that continuous playback, rights or lineage were actually checked; service details must be read separately. The extra ID list cannot by itself make a non-owner pass the earlier `ownerProcedure` (`server/_core/trpc.ts:29-37`).

# `server/routers/proofGate.ts`

**READ: 21 lines, 672 bytes. Status REAL public wrapper over a feature-status registry; the registry's own evidence and currency UNVERIFIED.** Mounted as `proofGate` (`server/routers.ts:174,936`); anonymous callers can request all registry entries, one ID, or the entries tagged REAL/PARTIAL/NOT_REAL (`:1-20`). No check here independently tests a feature; read `server/services/proofGate.ts` before trusting its labels.

# `server/routers/aiMonetizationHunter.ts`

**READ: 42 lines, 2,254 bytes. Status REAL external AI-call wiring; outcomes and credentials UNVERIFIED.** Mounted as `aiMonetizationHunter` (`server/routers.ts:45,835`), behind sign-in. It asks an external model for monetization opportunities, revenue projections and action plans from caller-supplied descriptions (`:5-38`); it does not validate forecasts, connect to an account, collect payments or save outputs. Requested 'realistic' projections (`:27`) are generated text, not verified revenue. We did not contact the provider.

# `server/routers/aiRevenueOptimizer.ts`

**READ: 44 lines, 2,348 bytes. Status REAL external AI-call wiring, results UNVERIFIED.** Mounted as `aiRevenueOptimizer` (`server/routers.ts:65,1067`), requiring sign-in. Three mutations send user-provided revenue streams, pricing/comparison details or product/customer details for recommendations (`:9-40`); the imported database and ORM helper are unused (`:4-5`). Recommendations and expected conversions are not actual sales, persisted execution, or measured pricing evidence. Provider was not contacted.

# `server/routers/aiRevenueTracker.ts`

**READ: 50 lines, 2,717 bytes. Status REAL intended database/AI wiring, with schema contradictions and runtime UNVERIFIED; projection PLANNED.** Mounted as `aiRevenueTracker` (`server/routers.ts:49,839`). `getRevenueOverview` totals at most 200 selected user payment rows without ordering or a completed-status filter, and the insights query uses at most 100 (`:10-18,29-43`); they cannot establish comprehensive or paid revenue. `trackRevenue` takes a caller-entered amount/source/platform and attempts to insert it as completed (`:20-27`), without a provider receipt check. It tries to supply `source`, `platform` and `notes` and a string amount, while the inspected `payments` declaration instead specifies integer `amount` and does not declare those three fields (`drizzle/schema.ts:197-206`); actual ORM and deployed-schema behavior was not tested. The projection endpoint returns an empty array (`:45-46`). No database or model was contacted.

# `server/routers/dailyRevenueEngineRouter.ts`

**READ: 392 lines, 18,357 bytes. Status REAL SQL for plans, pipeline and snapshots; authorization and metric integrity concerns, deployed behavior UNVERIFIED.** Mounted as `dailyRevenueEngine` (`server/routers.ts:110,1082`). Its procedures use `protectedProcedure` but do not check an owner role or scope SQL by caller (`:55-58,84-99,162-176,208-220,249-264,329-360`; `server/_core/trpc.ts:14-29`). Thus, subject to routing and deployed DB behavior, any authenticated account could reach global plan/pipeline/revenue reads and mutation attempts; this is a source-level access risk, not a proven production incident.

`recordStageEvent` permits caller-selected `first_dollar` and `checkoutStatus` without a transaction (`:162-201`), while the snapshot counts that stage as a first dollar (`:267-286`); that is not reliable proof of a payment. The separate `attachFirstDollar` does require a transaction row marked completed but does not compare its `creator_id` with an existing pipeline creator before attaching it (`:208-243`); nor does this file independently validate a provider settlement. `refreshRevenueSnapshot` assigns a single day's completed gross cash to `mrr_cents` and `actual_mrr_cents` (`:258-265,281-283,288-320`), which is not a calculation of monthly recurring revenue. Its `commandCenter` declares `syntheticMetricsIncluded: false` and `revenueIsLedgerBacked: true` (`:373-385`), but those labels do not validate the underlying records or manually chosen stages. Multiple writes are not wrapped in a transaction in this file. Nothing was sent to a database.

# `server/routers/revenueReportingRouter.ts`

**READ: 250 lines, 9,244 bytes. Status REAL intended aggregate queries and provider health requests; metrics and runtime UNVERIFIED.** Mounted as `revenueReporting` (`server/routers.ts:113,1087`), with sign-in but no owner or user filter for platform-wide aggregates (`:13-14,28-62,92-96,125-156`; `server/_core/trpc.ts:14-29`). The hourly-named summary actually reports 'today' (`:12-17,87`); several breakdown queries swallow errors and leave zero (`:125-171`), and live-stream revenue remains zero (`:106-123,173`). The code applies 15%/85% to gross (`:69,173-175`), unlike the fee-aware payout calculation based on net after actual Stripe fees (`server/services/stripeCreatorPayouts.ts:22-30`); reported figures are not payout proof.

This file imports the exported database instance and calls `db.db.execute` (`:7,28`), whereas the inspected export is the Drizzle instance cast to `DatabaseLike` (`server/db.ts:21-28,45-47`); the cast's broad index signature does not establish that a nested `db` exists at runtime. Query result `.rows` assumptions are likewise unverified. The health routine actually tries DB/Replicate/Telegram calls, while OpenAI is only a configured-key-presence check and outreach/director statuses are inferred from other checks (`:180-241`). None was invoked here.

# `server/routers/monetizationOptimizer.ts`

**READ: 37 lines, 2,089 bytes. Status REAL AI request wiring and a local heuristic; external output UNVERIFIED.** Mounted as `monetizationOptimizer` (`server/routers.ts:67,1069`). Signed-in users can request two AI descriptions (`:8-19,25-33`); `getMonetizationScore` grades caller-entered revenue divided by followers times 1,000 using hard-coded thresholds (`:21-23`). Its `methods` input is not used in the score. The label is not proof of earnings or an industry-standard score, and the provider was not contacted.

# `server/routers/botMonetization.ts`

**READ: 88 lines, 6,303 bytes. Status SIMULATED bot management, schedules, dashboard, revenue and subscriber data; REAL external AI-request wiring, provider result UNVERIFIED.** Mounted as `botMonetization` (`server/routers.ts:265,1041`). Strategy/conversion suggestions call an AI provider (`:7-18`), but `createBot`, `addContent`, `updateInsight`, and `scheduleMessage` return constructed success-shaped objects without saving or sending (`:20-28,77-82`). Lists, stats, revenue and analytics return empty arrays or zeroes (`:13,23-25,29-41,50-76,83-85`); the funnel templates are static (`:42-49`). A returned `active` or `scheduled` value is therefore not evidence of a running bot or message delivery. No provider was contacted.
