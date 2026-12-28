Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: KingCam, creative studio and authority router reads

# `server/routers/governedKingcamIdentityRouter.ts`

**READ: 60 lines, 2,724 bytes. Status REAL owner-restricted service delegation; benchmark/render results UNVERIFIED.** Mounted `governedKingcamIdentity` (`server/routers.ts:291,993`). Plan, submit one benchmark, scored review, fetch and list use owner middleware plus a fixed owner-ID check (`:12-60`). Calls go to `governedKingcamIdentityService`, not yet read here; the number-one and review fields are inputs and do not prove actual spending controls, successful identity preservation or acceptance. No operation invoked.

# `server/routers/greatest-show.ts`

**READ: 21 lines, 1,430 bytes. Status REAL AI text requests, show library SIMULATED.** Mounted `greatestShow` (`server/routers.ts:132,895`). Create requests a show concept/bible, and episode planning requests model text (`:6-15,17-20`); `getShows` always returns an empty array (`:16`). This file does not produce or save a show. No provider called.

# `server/routers/greatestShowStudioRouter.ts`

**READ: 15 lines, 994 bytes. Status REAL model-generated text plan and static template estimates.** Mounted `greatestShowStudio` (`server/routers.ts:133,896`). `setupStudio` prompts for layout/lighting/audio recommendations and template budgets are fixed (`:6-14`); it does not construct a studio or establish real equipment/prices. No provider called.

# `server/routers/guidedModeRouter.ts`

**READ: 20 lines, 1,544 bytes. Status REAL AI-text guidance, session/progress SIMULATED.** Mounted `guidedMode` (`server/routers.ts:134,897`). Session and next-step calls request model text (`:6-18`); the generated timestamp ID is not stored and completion simply returns true plus 50 points (`:13,19`), with no session/points update. No provider called.

# `server/routers/hollywoodProductionRouter.ts`

**READ: 35 lines, 2,158 bytes. Status REAL AI planning text, separate named departments SIMULATED.** Mounted under six names: `hollywoodProduction`, `hollywoodRepurposing`, `hollywoodDistribution`, `hollywoodMonetization`, `hollywoodCreator`, `hollywoodAnalytics` (`server/routers.ts:257,1029-1034`). All five aliases point to the very same router (`:27-35`), whose three operations ask a model for a bible, call sheet or budget template (`:6-25`). They do not provide independent distribution, analytics, production or payment behavior. No provider called.

# `server/routers/hollywoodReplacement.ts`

**READ: 66 lines, 1,914 bytes. Status REAL delegation to an unreviewed estimates service; direct central mount not found.** It exposes public fixed-service capabilities/value proposition and estimate/timeline calls (`:15-65`), with a `not implemented` fallback for cost comparison (`:36`). Central `server/routers.ts` imports the distinct `hollywoodReplacementRouter.ts` file instead (`:135,900`); other uses are unverified. Cost/quality claims and service computation not independently established.

# `server/routers/hollywoodReplacementRouter.ts`

**READ: 116 lines, 3,286 bytes. Status REAL model-text requests and service estimate wiring; delivered production UNVERIFIED.** Mounted `hollywoodReplacement` (`server/routers.ts:135,900`). Public capabilities/value and estimate delegate to `services/hollywoodReplacement` (`:4-8,24-38`); signed-in production plan, script outline and casting strategy are model prompts (`:42-115`), not filmmaking or verified savings. No provider or database contacted.

# `server/routers/homepageMotionPilotRouter.ts`

**READ: 84 lines, 4,708 bytes. Status REAL owner-restricted governed draft wiring; execution/spend/acceptance UNVERIFIED.** Mounted `homepageMotionPilot` (`server/routers.ts:33,843`). Owner middleware and fixed owner IDs gate creation and lookup (`:5,20-28,78-83`). Creation delegates a fixed prompt, 6-second 1080p one-output plan and 150-credit estimate/cap metadata to the governed Pollo service (`:29-59`); it labels quality review and owner acceptance required before public placement (`:60-70`). Those descriptions alone do not prove the provider, cap or output was exercised or accepted. No source, provider, job or live site contacted.

# `server/routers/imageLabRouter.ts`

**READ: 21 lines, 1,542 bytes. Status REAL AI prompt text, SIMULATED image analysis and static prompts.** Mounted `imageLab` (`server/routers.ts:136,328`). Prompt generation calls a model (`:6-14`); image analysis returns text saying a vision API must be connected, with no inspection (`:15`), and batch prompts are templates (`:17-19`). No images generated/analyzed and no provider called.

# `server/routers/kingAuthority.ts`

**READ: 215 lines, 6,007 bytes. Status REAL authority-router delegation; central mount not found, actual shutdown/payout effects UNVERIFIED.** No direct import or mount in the read `server/routers.ts`; another path remains possible. A `king` role guard wraps kill switch, overrides and commission setting (`:16-25,35-67,108-117,126-168,203-214`); public status and signed-in component checks delegate to `services/king/killSwitch` (`:70-103`), while admin logs/stats delegate to `kingOverride` (`:173-188`). Those services and actual call sites have not been read here; a router labeled kill switch is not proof payments or uploads are stopped. No action invoked.

# `server/routers/kingLifeRouter.ts`

**READ: 29 lines, 1,837 bytes. Status REAL AI plan/routine request; dashboard SIMULATED.** Mounted `kingLife` (`server/routers.ts:254,1028`). Zero stats and a fixed achievement/date and goal are hardcoded (`:6,20-27`), not actual earnings or accomplishment. Two methods request AI text (`:7-19`). No provider called.

# `server/routers/kingcamCategoryCreating.ts`

**READ: 16 lines, 1,469 bytes. Status REAL AI idea requests, static categories.** Mounted `kingcamCategoryCreating` (`server/routers.ts:137,901`). The create and content methods return model text (`:6-9,11-14`); the list is hardcoded (`:10`) and no category is persisted or posted here. No provider called.

# `server/routers/kingcamImportRouter.ts`

**READ: 16 lines, 1,086 bytes. Status intended DB import, validation/history SIMULATED, schema compatibility UNVERIFIED.** Mounted `kingcamImport` (`server/routers.ts:250,1018`). It attempts up to 50 concurrent inserts using content fields `type`, `body` and `platform` (`:6-11`), absent from declared `drizzle/schema.ts:168-187`, which also requires `fileUrl` and `fileKey`; actual failure or behavior is not tested. History is empty and validation always succeeds without inspection (`:13-15`); partial DB effects are possible if inserts are not transactional. No DB used.

# `server/routers/kingcamPerks.ts`

**READ: 44 lines, 3,024 bytes. Status SIMULATED perks, vehicle, grants and housing; REAL AI credit advice request.** Mounted `kingcamPerks` (`server/routers.ts:140,904`). The perk list and activation are fixed/echoed with no persistence (`:4-15`); the vehicle status is hardcoded (`:16-20`); grant and apartment entries are static examples using caller input, not verified real offers (`:33-41`). Credit analysis asks a model and adds static recommendations (`:21-31`); it is not evidence that disputes or credit repair occurred. No provider called.

# `server/routers/kingcamDemos.ts`

**READ: 222 lines, 5,124 bytes. Status REAL service/DB wiring with source-level cross-user risks; live effect UNVERIFIED.** Mounted `kingcamDemos` (`server/routers.ts:139,903`). Generation delegates to `kingcamDemoEngine` with current user (`:24-100`), whose result has not been verified. Any signed-in caller's `getAll` selects completed video-generation jobs globally, not filtered by `userId`, and returns video URL and prompt-derived title (`:105-139`); `getById` returns prompt and video URL without ownership check (`:145-179`). `delete` removes a video-generation job by ID without checking its user (`:184-203`). These are serious source-level privacy and destructive-authorization risks, not proof of a live leak or deletion. No DB or demo provider contacted.

# `server/routers/kingcamToursRouter.ts`

**READ: 5 lines, 198 bytes. Status REAL public ping only.** Mounted `kingcamTours` (`server/routers.ts:275,898`). It returns fixed ok (`:3-5`); no tour generation is implemented in this file.
