Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of tracked JavaScript schema copies

All entries are **READ; REAL tracked JavaScript definitions / runtime and deployed-schema use UNVERIFIED**. Each was opened separately; copying generated-looking syntax is not proof the code is current or used.

# `drizzle/schema-vaultlive.js` — 4,724 bytes

CommonJS definitions for stream sessions, viewers, tips and donations (`:14-71`), structurally aligned with the separately read `schema-vaultlive.ts` on the key status differences, with `rejected` tips and no `refunded` donation state (`:43-65`). The primary `schema.ts` uses `cancelled` for tips, permits `refunded` for donations, and adds payout and confirmation fields (`schema.ts:1688-1743`). No actual database or live stream was checked; duplicate definitions are a drift risk, not proof of a production error.

# `drizzle/schema-multiplatform.js` — 16,644 bytes

Defines credential metadata, platform posts, scheduled posts, timing analytics, creator metrics, monetization milestones and forecasts (`:21-285`), requiring `./schema` for user references (`:5`). The fields named access/refresh token are database columns, not credentials in this file; comments claim encryption (`:34-36`) but the schema does not enforce encryption. A `published` status or external post ID is a stored assertion (`:64-96`), not evidence a provider accepted a post. Thresholds and earnings projections (`:231-251,265-281`) are model/data fields and historical comments, not verified current provider rules or actual payouts. `userPlatformIdx` is an ordinary index, not declared unique (`:53-58`).

# `drizzle/schema-orchestrator.js` — 13,296 bytes

CommonJS definitions of unified content, orchestration runs, performance, platform adaptations and optimization history (`:20-163`) and a wholly commented-out A/B variant definition (`:164-196`). It corresponds on core field shapes to the separately read `schema-orchestrator.ts`, not the incompatible local definitions in `schema.ts`: its text-based platform targets and aggressive/thumbnail defaults (`:30-45`) differ from `schema.ts:1150-1161`; its run and performance IDs/statuses differ from `schema.ts:1166-1227`. The 'single source of truth' comment (`:3-6`) cannot resolve duplicate conflicting declarations. Whether this JS or its TS counterpart loads in any release remains unverified.

# `drizzle/schema-podcasting.js` — 15,689 bytes

CommonJS schemas for shows, episodes, platform destinations, monetization, analytics, sponsors and clips (`:19-266`); episodes and other dependent objects reference parents and users, often with cascade deletion (`:48-51,122-126,240-243`). OAuth-related fields at `:102-105` are schema columns, not literal keys; this declaration does not itself establish encryption. `paymentStatus: paid` (`:145-149`) and episode/clip `published`/`posted` flags (`:65-68,258-259`) are stored states, not proof of external delivery or payment. No integration was contacted.
