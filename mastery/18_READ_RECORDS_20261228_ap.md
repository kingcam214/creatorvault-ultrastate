Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full review of VaultX, flyer, marketplace and podcast analytics sources

# `server/routers/vaultAnalyticsRouter.ts`

**READ: 18 lines, 1,384 bytes. Status SIMULATED storage operations and generic paid-provider request path; deployment and real results UNVERIFIED.** Mounted as `vaultAnalytics` (`server/routers.ts:205,967`). Protected `getData` returns an empty array, `create` merely returns an unsaved object, and update/delete merely echo success (`:8-10,16-17`). `getInsights` calls an AI provider with a generic prompt rather than user performance data (`:11-13`), so it is not evidenced data-driven analytics. No provider was contacted.

# `server/routers/flyerAnalyticsRouter.ts`

**READ: 8 lines, 733 bytes. Status SIMULATED.** Mounted as `flyerAnalytics` (`server/routers.ts:126,324`). All returned stats are zero or empty; `trackView` reports tracked but has no persistence (`:4-7`). This contradicts an interpretation of the successful response as proof a view was stored. No related UI or actual usage verified.

# `server/routers/marketplace/productAnalyticsAI.ts`

**READ: 17 lines, 1,173 bytes. Status SIMULATED forecast and insight list, REAL provider request path with caller-supplied numbers; provider operation UNVERIFIED.** Mounted as `productAnalyticsAI` (`server/routers.ts:271,1047`). The protected analysis mutation sends caller-supplied product ID and metrics to an AI service, not verified sales data from a database (`:7-12`); the insights query returns empty arrays and the forecast returns zero with a fixed medium-confidence label (`:14-15`). An output from these paths would not itself prove product ownership, actual sales or a calibrated forecast. No provider was contacted.

# `server/services/analyticsEditingService.ts`

**READ: 412 lines, 16,300 bytes. Status REAL shell/media and AI call paths, SIMULATED scores/fallbacks; live operation UNVERIFIED.** `server/routers/vaultxRouter.ts:24,4316-4359` wires three protected endpoints to this service and supplies caller-selected URL strings. The service downloads/frames videos using shell commands, produces recut suggestions, generates thumbnail images, and analyzes an opening frame (`:122-245,252-324,330-412`). No app, media, provider or production service was run.

The URL accepted by a protected VaultX route is interpolated into a shell command without shell-safe argument separation (`server/routers/vaultxRouter.ts:4317-4325,4332-4339,4346-4355`; `server/services/analyticsEditingService.ts:143-146,160-162,266-276,342-346`). A harmless isolated, network-blocked demonstration confirmed a synthetic URL can pass the pinned Zod URL validator while shell interpolation executes command substitution; it used a surrogate print command, not the app, `curl`, a provider, or production. This is a source-level command-injection risk at these call sites, not proof of a live exploit. URL-controlled fetching also raises a possible server-side request risk; network policy, deployed code and access are unverified. Thumbnail creation additionally interpolates the user name into its shell command (`:301-304`), whose actual user-controlled character restrictions were not traced.

The first service comment claims real engagement analysis (`:3-10`), yet less than two data points return fixed retention and hook scores (`:42-52`); all-zero multi-point data divides by zero (`:55-59`) and may still report excellent retention because no drop is found (`:96-104`). Recut extracts frames but never includes the frame descriptions or frame contents in the AI prompt (`:151-175,177-198`), while provider failure returns fixed edit and gain suggestions (`:219-244`). The thumbnail predicted CTR is a preset plus random noise (`:289-308`), not measured click-through. Missing hook analysis yields a fixed grade and boost (`:360-380,390-410`). Downloaded temporary inputs are not removed in these functions' shown cleanup; recut removes the frame directory and hook removes its frame (`:143-148,212,220,266-273,342-348,393-403`).

# `server/services/podcastAnalytics.ts`

**READ: 369 lines, 11,698 bytes. Status REAL source database aggregations; data, ownership enforcement and runtime UNVERIFIED.** `server/routers/podcasting.ts:12,375-430` imports this implementation for overview, breakdown, top episodes, trends and growth; its caller must be read separately to assess access controls. `recordAnalytics` inserts a row, and aggregate creation calls it again despite a create-or-update comment (`:48-80,323-368`). Repeated aggregates can therefore be inserted unless an external database constraint or caller prevents them; neither was established.

The breakdown includes the `aggregate` row in the denominator before filtering it out of returned platforms (`:137-163`), so if an aggregate equals the sum of component platforms the returned percentages sum to only 50%. The service also sums per-row unique-listener counts (`:97-109,341-347`), which cannot on its own deduplicate listeners across records or platforms. Overview and trend totals are reliable only if input rows have appropriate non-overlapping semantics, unverified here. Top episodes query forms an `IN` clause from results even if none are found (`:181-202`); empty-query behavior is unverified.

# `server/services/services/podcastAnalytics.ts`

**READ: 369 lines, 11,698 bytes. Status UNVERIFIED duplicate excluded from configured TypeScript roots.** Its complete content is identical to the sibling podcast analytics service just reviewed, including insert-not-update and denominator issues (`:48-80,137-163,323-368`). Because this file sits an extra directory deep, its relative imports point toward `server/services/db` and `server/drizzle/schema-podcasting` rather than the sibling service's paths (`:6-7`); corresponding `.ts` targets are not in the pinned tree. `tsconfig.json:3` excludes this duplicate directory. Other callers, dynamic resolution and deletion safety were not established.
