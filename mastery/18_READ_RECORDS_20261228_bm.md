Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Emma, Empire, discovery and flyer router reads

# `server/routers/emmaContentRouter.ts`

**READ: 51 lines, 1,756 bytes. Status REAL AI request and intended DB persistence; schema compatibility UNVERIFIED.** Mounted `emmaContent` (`server/routers.ts:98,872`). Its signed-in generation calls OpenAI and attempts to save a draft, while history queries the current user (`:9-50`). The insert uses `type`, `platform` and `body` (`:31-38`), but the declared `content` schema instead requires `fileUrl` and `fileKey` and does not declare those fields (`drizzle/schema.ts:168-187`); whether the deployed DB/adapter rejects or alters this insert was not tested. No provider or DB called.

# `server/routers/emmaDashboardRouter.ts`

**READ: 52 lines, 1,634 bytes. Status intended DB counters, SIMULATED insights.** Mounted `emmaDashboard` (`server/routers.ts:99,873`). Current-user content/network/lead counts and recent activity are queried (`:7-37`), but the lead filter references `leads.userId` (`:16-19`), absent from declared `drizzle/schema.ts:646-658`; a TypeScript suppression accompanies it. Fixed empty top content, zero revenue/growth and generic actions are returned at `:40-50`. DB behavior untested.

# `server/routers/emmaLeadsRouter.ts`

**READ: 57 lines, 1,934 bytes. Status intended DB operations and REAL AI-message request; schema compatibility UNVERIFIED.** Mounted `emmaLeads` (`server/routers.ts:100,874`). List and insert attempt to scope/create leads (`:10-40`); they refer to `userId` and insert `phone`, `platform` and `notes`, none declared in `drizzle/schema.ts:646-658`. The list has an explicit type suppression at `:13`; actual DB effect is untested. The message endpoint returns model text only, not a sent message (`:42-55`). No DB/provider call made.

# `server/routers/emmaNetwork.ts`

**READ: 152 lines, 3,799 bytes. Status REAL admin-gated DB/import wiring; actual network size UNVERIFIED.** Mounted `emmaNetwork` (`server/routers.ts:101,875`). `:19-25` requires `admin` or `king` for all shown procedures; `:31-54` reads network and associated full user rows; `:59-86` delegates CSV parsing and import to the service, and `:92-150` fetches, updates and deletes a network record. A caught bad-input error is rethrown as internal error (`:70-85`). The 2,000+ claim at `:4` is not verified by code. Underlying service, actual records and provider connections not tested; no records modified.

# `server/routers/emmaOsRouter.ts`

**READ: 37 lines, 1,330 bytes. Status REAL AI chat request, fixed capability status SIMULATED.** Mounted `emmaOs` (`server/routers.ts:102,876`). Chat sends a user message and last 10 supplied history entries to a model (`:8-27`); no business actions are performed here. Its online/version/capabilities response is fixed (`:29-35`), not operational verification. No provider called.

# `server/routers/emmaVoiceRouter.ts`

**READ: 14 lines, 1,191 bytes. Status REAL AI text script request; voice/settings persistence SIMULATED.** Mounted `emmaVoice` (`server/routers.ts:276,1057`). The model outputs words (`:6-10`), not audio. Get settings is fixed and update returns success/input without saving (`:12-13`). No provider called.

# `server/routers/empireAgents.ts`

**READ: 205 lines, 8,771 bytes. Status REAL DB/model wiring, activation PLANNED, privacy and schema side effects UNVERIFIED.** Mounted `empireAgents` (`server/routers.ts:253,1027`). Deploy and resume are guarded by king/admin and explicitly return `deployed: false` or `resumed: false`; they save model plan or request, not launch an agent (`:8-16,74-111,131-143`). Stop sets a DB status inactive and writes a report (`:124-129`). `getAgentReports` is signed-in-only, not owner-only, queries reports globally without user filtering (`:113-121`); possible disclosure depends on contents/runtime. A report read itself invokes `CREATE TABLE IF NOT EXISTS` and four `ALTER TABLE` statements (`:27-45,113-120`), so it is not a read-only DB operation. Challenge progress sums rows and calls the result verified revenue (`:183-200`) without verifying payment in this file; upstream writers must be examined. No DB/model was contacted.

# `server/routers/empireBrain.ts`

**READ: 21 lines, 1,450 bytes. Status REAL AI-text requests and SIMULATED empty insights.** Mounted `empireBrain` (`server/routers.ts:122,888`). Think and supplied-metric analysis prompt a model (`:6-9,13-19`), while insights/recommendations are fixed empty (`:11`). No autonomous operation or provider result was proved.

# `server/routers/empireBrainIntegrationRouter.ts`

**READ: 12 lines, 965 bytes. Status REAL text planning and SIMULATED integration/diagnostic.** Mounted `empireBrainIntegration` (`server/routers.ts:121,889`). A model writes an integration plan (`:6-8`); integrations are empty and diagnostic always reports healthy (`:10-11`) without checking systems. No integration was created and no provider called.

# `server/routers/empireState.ts`

**READ: 15 lines, 991 bytes. Status intended DB-derived calculation, SIMULATED save and level.** Mounted `empireState` (`server/routers.ts:123,890`). `getState` sums the first 100 current-user payment amounts without a status filter or ordering (`:6-10`), so it is not established paid revenue. `updateState` reports success without storage, and the separate level endpoint returns a fixed level (`:12-13`). No DB tested.

# `server/routers/empireWeeklyBriefRouter.ts`

**READ: 16 lines, 1,113 bytes. Status REAL model request after intended DB query; weekly brief history SIMULATED.** Mounted `empireWeeklyBrief` (`server/routers.ts:124,891`). It sums at most 20 user payment rows without a date, status or order and describes that figure to the model as total revenue (`:8-13`); this does not establish weekly, verified or complete revenue. Saved brief list is always empty (`:15`). No DB/provider called.

# `server/routers/eventBus.ts`

**READ: 10 lines, 853 bytes. Status SIMULATED messaging bus.** Mounted `eventBus` (`server/routers.ts:261,1038`). It returns published/subscribed flags and a timestamp ID without sending, retaining or delivering an event (`:3-8`); history and stats are fixed empty/zero. It cannot prove automation ran.

# `server/routers/exploreRouter.ts`

**READ: 20 lines, 1,285 bytes. Status intended REAL public DB queries; privacy and DB behavior UNVERIFIED.** Mounted `explore` (`server/routers.ts:125,892`). Feed selects full rows marked published but does not apply the requested category or filter/censor locked rows (`:6-8`). Public trending selects the ten newest **full content rows without any status or lock filter** (`:15-17`); the declared row contains `fileUrl`, `fileKey`, `isLocked` and metadata (`drizzle/schema.ts:168-187`). This is a source-level potential private/paid-content disclosure, not proof of a production leak or that a URL is accessible. Public text search references a non-declared `content.body` column (`:10-13`; schema `:168-187`) with a type suppression; execution is untested. Categories are static (`:19`).

# `server/routers/flyerBatchExportRouter.ts`

**READ: 7 lines, 725 bytes. Status SIMULATED export.** Mounted `flyerBatchExport` (`server/routers.ts:127,325`). The request returns a time-derived ID and processing; status then reports ready with `downloadUrl: null`, and history is empty (`:3-6`). No archive, image or file is made.

# `server/routers/flyerComposerRouter.ts`

**READ: 17 lines, 1,197 bytes. Status REAL text composition request, SIMULATED save.** Mounted `flyerComposer` (`server/routers.ts:128,329`). It asks a model for flyer text (`:6-14`), lists three fixed templates (`:15`), and `saveComposition` only echoes input with a timestamp ID (`:16`). It does not save or render a flyer; no provider called.

# `server/routers/flyerGeneratorEnhanced.ts`

**READ: 24 lines, 1,347 bytes. Status REAL AI-text requests; design rendering UNVERIFIED.** Mounted twice as `flyerAI` and `flyerGenerator` (`server/routers.ts:129,323,893`). It requests a textual design plan or textual improvements (`:6-22`), not a finished rendered image. No provider called.

# `server/routers/followRouter.ts`

**READ: 47 lines, 2,525 bytes. Status REAL delegated social follow DB wiring; behavior UNVERIFIED.** Mounted `follow` (`server/routers.ts:131,894`). The current user is the follower in the follow/unfollow/status queries (`:7-20,40-45`); followers/following query the current user's relationships, returning up to 200 and count only of returned rows (`:22-38`). It delegates SQL execution and toggle behavior to `socialSpineService` (`:3`), not yet fully reviewed in this record; persistence, concurrency, identity checks and DB behavior unverified.

# `server/routers/gemEngineRouter.ts`

**READ: 5 lines, 192 bytes. Status REAL public ping only.** Mounted `gemEngine` (`server/routers.ts:244,1012`). The only operation returns a fixed ok (`:3-5`); it does not demonstrate a gem engine.

# `server/routers/godModeRouter.ts`

**READ: 134 lines, 5,312 bytes. Status SIMULATED console and planning; creator access REAL source guard.** Mounted `godMode` (`server/routers.ts:32,1025`). Signed-in `king`, `admin` **and creator** roles pass `requireCreatorAccess` (`:5-11`), despite the internal `ownerRoles` name. Console returns static marketing statuses and a fixed plan (`:13-98`); it does not check the systems or render a Body Cinema master. `launchCreatorAttack` returns instructions and an ID, with no upload, generation, checkout or launch (`:107-133`). Selection searches button IDs for the first part of the selected system; no button ID contains `vaultx`, so that selection falls back to the Body Cinema button (`:23-30,107-125`). Its advertised trailer/clone/payment outcomes are not proof those features work.
