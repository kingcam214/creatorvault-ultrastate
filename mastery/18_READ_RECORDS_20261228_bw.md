Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Stories, university and Vault-branded router reads

# `server/routers/storiesCompilationRouter.ts`

**READ: 19 lines, 1,618 bytes. Status REAL AI-text narrative suggestions and static templates.** Mounted `storiesCompilation` (`server/routers.ts:190,953`). Compile sends only the first five provided stories to a model (`:6-12`); sequence is also text and templates are fixed (`:14-18`). No video compilation, persistence or posting in this file; no provider called.

# `server/routers/storyRouter.ts`

**READ: 21 lines, 1,560 bytes. Status intended DB story CRUD with declared-schema mismatch; REAL AI ideas.** Mounted `story` (`server/routers.ts:191,954`). Listing checks `s.type`, and create supplies `body`, `platform`, `type` while omitting required file URL/key (`:8-15` versus `drizzle/schema.ts:168-187`); `mediaUrl` input is not saved in the insert. Story ideas are model text (`:17-20`). Runtime results unverified; no DB/provider called.

# `server/routers/studioSlotsRouter.ts`

**READ: 8 lines, 961 bytes. Status SIMULATED studio scheduling.** Mounted `studioSlots` (`server/routers.ts:193,956`). Availability is fixed and booking/cancel only echo a timestamp ID/success; user's bookings are empty (`:3-7`). No actual reservation, calendar or cancellation is saved.

# `server/routers/templateRecommendations.ts`

**READ: 13 lines, 1,345 bytes. Status REAL AI suggestions; template popularity and save SIMULATED.** Mounted `templateRecommendations` (`server/routers.ts:202,320`). Recommendations request model text (`:6-9`), popular usage counts are fixed, and save returns timestamp without storage (`:10-11`). No provider called.

# `server/routers/thumbnailGenerator.ts`

**READ: 23 lines, 1,978 bytes. Status REAL text concepts, image analysis SIMULATED.** Mounted `thumbnailGenerator` (`server/routers.ts:203,965`). Two model calls return text only (`:6-19`). `analyzeThumbnail` always reports score 7 and says to connect a vision API (`:20`); it does not inspect the image. Fixed templates at `:21`; no thumbnail image generated here or provider called.

# `server/routers/uci.ts`

**READ: 17 lines, 1,036 bytes. Status SIMULATED index/leaderboard; REAL AI-text analysis.** Mounted `uci` (`server/routers.ts:272,1048`). Current score is always zero and leaderboard empty (`:6,15`); supplied metrics go to a model prompt (`:8-13`), not a validated calculation or saved rank. No provider called.

# `server/routers/university/categoryCreatorRouters.ts`

**READ: 25 lines, 1,651 bytes. Status SIMULATED category create, REAL AI outline; seven named departments are aliases.** Seven mounted namespaces `aiCourseGenerator`, `liveCohorts`, `skillVerification`, `mentorship`, `microCredentials`, `aiTutor` and `jobPlacement` (`server/routers.ts:273,1049-1055`) are all the same router (`:13-25`). Its actual methods return a timestamp category without saving, fixed category names, or AI-generated module text (`:5-11`); they do not establish separate tutoring, skill verification, jobs or credentials. No provider called.

# `server/routers/universityV2Router.ts`

**READ: 25 lines, 1,642 bytes. Status intended DB enrollment and course reads with schema mismatch and no payment check here; REAL AI outline.** Mounted `universityV2` (`server/routers.ts:204,966`). Course list selects rows without published/free filtering (`:8-10`); enrollment inserts directly without checking price or payment (`:12-15`), a potential paid-course bypass if this path is deployed and schema permits. The input takes a numeric course ID and writes `userId`, but declared course IDs are strings and enrollment requires `studentId`, not `userId` (`drizzle/schema.ts:405-406,442-448`); `getMyEnrollments` also refers to nonexistent `userId` (`:16-19`). Runtime behavior and any downstream controls unverified. Course content is a model outline (`:21-23`); no DB/provider contacted.

# `server/routers/vaultCommunityRouter.ts`

**READ: 18 lines, 1,386 bytes. Status SIMULATED community CRUD, REAL generic AI text.** Mounted `vaultCommunity` (`server/routers.ts:206,968`). Empty data and timestamp create (`:8-10`), fixed-purpose model prompt (`:11-14`), update/delete acknowledgements without persistence (`:16-17`). No provider used.

# `server/routers/vaultCreatorToolsRouter.ts`

**READ: 18 lines, 1,371 bytes. Status SIMULATED productivity CRUD, REAL generic AI text.** Mounted `vaultCreatorTools` (`server/routers.ts:207,969`). Empty list/timestamp create and acknowledgement-only update/delete (`:8-10,16-17`); static-purpose model prompt (`:11-14`). No provider used.

# `server/routers/vaultCultureRouter.ts`

**READ: 18 lines, 1,390 bytes. Status SIMULATED cultural-content CRUD, REAL generic AI text.** Mounted `vaultCulture` (`server/routers.ts:208,970`). Empty list/timestamp create and unsaved update/delete (`:8-10,16-17`); model prompt is generic rather than based on saved culture data (`:11-14`). No provider used.

# `server/routers/vaultLovesRouter.ts`

**READ: 18 lines, 1,384 bytes. Status SIMULATED likes/favorites CRUD, REAL generic AI text.** Mounted `vaultLoves` (`server/routers.ts:211,973`). Empty data/timestamp create and acknowledgement-only update/delete (`:8-10,16-17`); generic prompt at `:11-14`. This is separate from any actual Social Spine reactions. No provider used.

# `server/routers/vaultMomentRouter.ts`

**READ: 18 lines, 1,357 bytes. Status SIMULATED moment/highlight CRUD, REAL generic AI text.** Mounted `vaultMoment` (`server/routers.ts:213,975`). Data is empty, create returns a timestamp, update/delete only report success (`:8-10,16-17`); AI text at `:11-14` does not generate a highlight. No provider used.

# `server/routers/vaultRemixRouter.ts`

**READ: 18 lines, 1,380 bytes. Status SIMULATED remix/collaboration CRUD, REAL generic AI text.** Mounted `vaultRemix` (`server/routers.ts:216,978`). Empty data, timestamp create, and unsaved update/delete (`:8-10,16-17`); generic text prompt (`:11-14`) does not remix media. No provider used.

# `server/routers/vaultRiseRouter.ts`

**READ: 18 lines, 1,379 bytes. Status SIMULATED growth CRUD, REAL generic AI text.** Mounted `vaultRise` (`server/routers.ts:218,980`). Empty list and timestamp create; update/delete only acknowledge (`:8-10,16-17`); prompt at `:11-14` does not prove audience growth. No provider used.
