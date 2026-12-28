Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Video studio, viral, waitlist and WhatsApp router full reads

# `server/routers/videoStudioRouter.ts`

**READ: 441 lines, 26,661 bytes. Status REAL technical FFmpeg handlers, partially deliberately held; access and runtime UNVERIFIED.** Express mounts this router at `/api/video-studio` without a route-local authentication middleware (`server/_core/index.ts:184-193,264-269` and this file); verify any external reverse-proxy controls before concluding actual exposure. Multipart input uses memory storage up to 500 MiB per file (`:40`) and output is written under a resolved parent-of-CWD uploads directory and returned as a URL (`:43-45,67-75`). This differs from the unconditional comment at `:4-6` claiming `/root/creatorvault/uploads`; actual location depends on working directory. The app serves that parent-of-CWD directory at `/uploads` (`server/_core/index.ts:382`), potentially exposing generated URLs to anyone who knows them.

The string guard (`:23-37`) rejects commands containing named creative operations. Thus the watermark, caption, speed and color-grade command paths (`:153-210,270-300,373-438`) are held by their own command strings. Most blur/beauty filters are held, while pixelate/mosaic use only scale and are not rejected by this list (`:98-118`). Audio normalization and mixing are held; mute/volume may pass (`:302-370`). Trim and conversion invoke FFmpeg (`:134-151,213-268`) and need actual execution to establish success. Values used as `platform`, `resolution`, and audio `mode` are interpolated into output filenames and `path.join` without a filename containment check (`:67-72,218-220,266,311,369`), a potential path traversal/write risk if those routes are reachable and the resulting FFmpeg work succeeds; not tested. Concurrent large uploads/FFmpeg work may exhaust memory, CPU or disk. The separate authenticated asset route (`server/_core/index.ts:202-257`) does not wrap these handlers. No media, server or FFmpeg was executed.

# `server/routers/videoStudioV2Router.ts`

**READ: 22 lines, 1,690 bytes. Status intended DB queue with schema conflict; REAL script-text call.** Mounted `videoStudioV2` (`server/routers.ts:240,1009`). User-filtered list and create at `:8-15`; create uses nonexistent `type`/`input` and lacks the required `prompt` in `drizzle/schema.ts:216-248`, and ignores priority. Text script and fixed capability list are at `:17-21`; no worker dispatch here. No DB/provider contacted.

# `server/routers/viralMechanics.ts`

**READ: 22 lines, 1,674 bytes. Status REAL AI-text suggestions.** Mounted `viralMechanics` (`server/routers.ts:260,1037`). Three authenticated procedures request analysis, trigger ideas or loop design from model prompts (`:6-19`). This is suggested text, not proof of measured virality, fetching real analytics, execution or saved output. No provider contacted.

# `server/routers/viralOptimizer.ts`

**READ: 33 lines, 1,270 bytes. Status UNVERIFIED delegation and deliberately held history/detail.** It delegates authenticated analysis to `server/services/viralOptimizer` with user ID (`:3,12-22`), returns an empty history and throws the service's held message for detail (`:24-32`). The central router imports the different canonical `viralOptimizerRouter.ts` (`server/routers.ts:243,1011`), not this file. The delegated service must be read independently; no production effect established.

# `server/routers/viralOptimizerRouter.ts`

**READ: 36 lines, 1,372 bytes. Status deliberately held / PLANNED.** Canonically mounted as `viralOptimizer` (`server/routers.ts:243,1011`). All four analysis/formula/video methods throw the explicit held message and history is empty (`:4-8,18-35`); it does not analyze or forecast. The hold intentionally avoids earlier invented results (`:11-16`).

# `server/routers/viralPerformance.ts`

**READ: 15 lines, 1,188 bytes. Status REAL intended user-filtered content count with SIMULATED tracking/metrics.** Mounted `viralPerformance` (`server/routers.ts:262,1039`). It reads up to 20 user's content rows and reports their count as posts alongside constant zero engagement (`:6-9`); count is capped, not total. Tracking only echoes inputs, score is zero and trends empty (`:11-13`), without persistence or measured outcome. No DB contacted.

# `server/routers/waitlist.ts`

**READ: 49 lines, 1,289 bytes. Status REAL intended DB signup; unmounted legacy router, access risk if mounted elsewhere.** Imported but the central `waitlist` namespace is a separately defined router (`server/routers.ts:247,442`), so this specific router's active exposure is unverified. Join checks email, attempts storage and notifies owner (`:7-35`), but DB helper returns null if unavailable and caller does not check insert success (`server/db.ts:215-220`). Contrary to the `admin only` comment, `getAll` is `publicProcedure` and returns all waitlist rows (`:38-42`; `server/db.ts:231-235`), including email and possible phone/name per `drizzle/schema.ts:147-159`. Potential privacy risk if this legacy router is mounted elsewhere; no disclosure or DB access was performed.

# `server/routers/waitlistEngine.ts`

**READ: 23 lines, 1,603 bytes. Status intended DB operations with declared-schema conflicts.** Mounted `waitlistEngine` (`server/routers.ts:246,1015`). Public signup and position lookup refer to `position` and insert `source` (`:6-11,17-20`), neither present in declared `waitlist` (`drizzle/schema.ts:147-159`); owner-only stats count records (`:13-15`). Public lookup can reveal whether an email is registered if the path works. Position is count-plus-one without concurrency protection (`:9-10`). No DB contacted; runtime behavior unverified.

# `server/routers/whatsappContentRouter.ts`

**READ: 639 lines, 31,570 bytes. Status REAL provider-call and DB integration code, with misleading delivery status and unverified isolation.** Mounted `whatsappContent` (`server/routers.ts:249,1017`). It submits external image, video, clone and voice predictions and optionally translates prompts (`:21-50,83-408`), then writes generation metadata to DB; polling looks up any supplied prediction ID without verifying ownership (`:410-423`). Clone-video defaults to image output when using the clone model (`:218-231`), not necessarily a finished video. Provider/schema availability, billing, actual media and access controls are unverified; no service or database was contacted.

Generated-history filter uses `audience LIKE 'user_<id>%'` (`:467-477`): a prefix for user 1 can match user 10 and other longer IDs; SQL `_` is also a wildcard. This is a potential cross-user history exposure if the table and route work. Copy generation instead stores its platform in `audience` (`:450-455`), so its own history filter will normally miss those copy rows. Channel creation saves records (`:489-503`), but scheduled drops do not store `scheduledFor`, and do not verify channel ownership in this handler (`:506-522`). Broadcast checks channel ownership, then records `delivered` without sending a WhatsApp message (`:575-612`); analytics counts these records as delivered or broadcasts (`:614-636`). Bot configuration stores a supplied access token in the database and `getBots` selects full rows (`:533-573`); encryption/access behavior is not established. The file's `Full Production` claim (`:2-5`) exceeds the source evidence.
