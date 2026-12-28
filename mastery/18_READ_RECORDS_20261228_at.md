Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Complete reads of nested podcast-service copies

# `server/services/services/podcastDistribution.ts`

**READ: 314 lines, 9,739 bytes. Status UNVERIFIED duplicate excluded from configured TypeScript roots.** Its complete Git blob matches `server/services/podcastDistribution.ts`; the code builds a feed, offers manual submission instructions, and only changes a local sync status rather than contacting a podcast platform (`:19-85,171-294`). It still contains the source-level missing-owner checks and unsupported 24-hour claim described in `18_READ_RECORDS_20261228_ar.md`. Relative imports now resolve toward `server/services/db` and `server/drizzle/schema-podcasting` instead of the corresponding sibling files (`:6-7`); neither `.ts` target is tracked. `tsconfig.json:3` excludes the nested directory, and the mounted podcasting router imports the parent service. Other usage and deletion safety are unverified.

# `server/services/services/podcastManagement.ts`

**READ: 256 lines, 6,606 bytes. Status UNVERIFIED duplicate excluded from configured TypeScript roots.** Its full blob matches the parent `server/services/podcastManagement.ts`; it defines show/episode CRUD and URL bookkeeping (`:40-256`), including unscoped post-update return queries (`:60-69,143-156,197-207`) and episode creation without a parent ownership check (`:110-135`). Relative database, schema and storage imports differ in effective resolution because of this extra directory (`:6-9`); the database and schema `.ts` targets are not present at the resolved tracked locations. The mounted router imports the parent copy (`server/routers/podcasting.ts:8`); no conclusion that deleting this copy is safe is made.

# `server/services/services/podcastMonetization.ts`

**READ: 332 lines, 10,187 bytes. Status UNVERIFIED duplicate excluded from configured TypeScript roots.** Its full blob matches the parent `server/services/podcastMonetization.ts`; it records ad and sponsor bookkeeping, reads revenue, and returns preset match scores and sponsor scripts (`:33-332`). The sponsor-scoped update returns an ID-only read (`:152-179`); ad insertion computes but does not persist or transfer its split (`:45-69`), and a paid label is not verified provider payment (`:267-280`). The relative database and schema imports resolve to untracked `.ts` targets (`:6-7`) in this nested position. The inspected podcast router imports the parent file (`server/routers/podcasting.ts:11`); other consumers and deletion safety remain unverified.
