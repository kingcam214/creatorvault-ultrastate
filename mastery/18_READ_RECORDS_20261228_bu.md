Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Post, safety, creative, scheduling and auth router reads

# `server/routers/postRouter.ts`

**READ: 32 lines, 2,104 bytes. Status intended DB CRUD, SIMULATED feed/like; serious source authorization risk.** Mounted `post` (`server/routers.ts:171,933`). List filters by current user (`:6-8`); update/delete/publish use only caller-supplied ID with no owner condition (`:14-24`). A signed-in caller could potentially change, delete or mark another user's content published if deployed and functional; no actual access or deletion shown. Create uses nonexistent declared content fields `body`, `platform`, `type` and omits required file URL/key (`:10-12`; `drizzle/schema.ts:168-187`); updating `body` similarly mismatches. Publish only updates local status, not external distribution. Feed always empty and like merely echoes success (`:26-31`). No DB contacted.

# `server/routers/propertyRouter.ts`

**READ: 5 lines, 190 bytes. Status REAL public ping only.** Mounted `property` (`server/routers.ts:274,1056`); `:3-5` has no property search or purchase.

# `server/routers/realEstateEmpireAgent.ts`

**READ: 37 lines, 2,382 bytes. Status REAL AI text, property listing SIMULATED.** Mounted twice, `realEstateEmpire` and `realEstateEmpireAgent` (`server/routers.ts:937-938`). Three methods ask AI for analysis, plan and pitch (`:6-32`); property finder fabricates one address, price and ROI using caller input (`:33-35`). It is not a real listing or substantiated investment return. No provider called.

# `server/routers/realGPT.ts`

**READ: 14 lines, 1,163 bytes. Status REAL model-text request; outcomes UNVERIFIED.** Mounted `realGPT` (`server/routers.ts:176,939`). Chat sends a persona prompt, last ten history messages and user message (`:6-10`); capabilities are a static list (`:12`), not evidence tasks or monetary results occurred. No provider called.

# `server/routers/renderGraphRouter.ts`

**READ: 62 lines, 2,335 bytes. Status REAL graph/service and adapter delegation; actual render UNVERIFIED.** Mounted `renderGraph` (`server/routers.ts:231,997`). Authenticated caller builds or validates a graph (`:13-42`), or submits arbitrary `z.any()` graph to registered best adapter (`:44-54`); it does not pass caller identity into submit or assert graph ownership here. The service/adapter and whether it renders must be reviewed separately. Cost and time are estimates (`:56-60`), not actual charges. No adapter/provider called.

# `server/routers/safetyFeatures.ts`

**READ: 9 lines, 922 bytes. Status SIMULATED security, central import commented out.** `server/routers.ts:297` comments out a similarly named router as a service stub; alternate mounting unverified. It returns `enabled: true` for 2FA without configuring it, and fabricated block/report success with empty blocked list (`:3-8`). No 2FA, block or report actually established in this file.

# `server/routers/scheduler.ts`

**READ: 172 lines, 4,498 bytes. Status REAL creator/admin-role scheduler delegation; actual posting UNVERIFIED.** Mounted `scheduler` (`server/routers.ts:177,940`). Role guard `:20-26`; schedule/list/cancel/reschedule/bulk pass current user and propagate reported failures (`:35-115,139-171`), while timing recommendations delegate (`:121-134`). Service, worker and connected-platform delivery require independent review. No service/DB/provider called.

# `server/routers/scriptAI.ts`

**READ: 32 lines, 2,284 bytes. Status REAL AI-text script, hook and teleprompter prompts.** Mounted `scriptAI` (`server/routers.ts:178,941`). It returns model text (`:6-30`), not a finished video, recorded performance or saved project. No provider called.

# `server/routers/scriptToVideoRouter.ts`

**READ: 28 lines, 2,235 bytes. Status REAL model planning text, video/project SIMULATED.** Mounted `scriptToVideo` (`server/routers.ts:179,942`). Despite `convertScriptToVideo`, it asks a model for a written production plan and returns a timestamp job ID; the job list is always empty (`:6-16`). Storyboard and project similarly return text and a fabricated project ID with no persistence/render (`:17-27`). No provider called.

# `server/routers/simpleAuth.ts`

**READ: 14 lines, 886 bytes. Status intended profile lookup and session check, password update SIMULATED.** Mounted `simpleAuth` (`server/routers.ts:180,943`). `getMe` selects user fields by current ID (`:6-9`); `checkAuth` reflects context (`:11`). `updatePassword` returns `updated: true` without checking or changing the supplied passwords (`:12`): a dangerous false success if used as a real password-change flow. No DB used.

# `server/routers/smartAlbumRouter.ts`

**READ: 17 lines, 1,308 bytes. Status SIMULATED albums, REAL AI cover concept text.** Mounted `smartAlbum` (`server/routers.ts:181,944`). Create/organize echo success and IDs, list is empty (`:6-7,16`); cover method generates a textual description, not an image (`:8-15`). No provider called.

# `server/routers/standaloneAuth.ts`

**READ: 45 lines, 2,066 bytes. Status intended public registration and protected profile; compatibility update failure swallowed, runtime UNVERIFIED.** Mounted `standaloneAuth` (`server/routers.ts:63,1065`). Register checks for an existing email before normalizing case/whitespace (`:11-13`), hashes input and inserts a user (`:14-25`), then attempts a parameter-bound users password compatibility update but catches errors and continues (`:26-30`), so an acknowledged account is not proof the compatibility write succeeded. Public email-availability lookup and protected profile are `:33-42`; profile removes the `password` property, while other fields/deployed shape need separate review. No literal credential values exist at flagged lines `:9,19,27`; those lines contain input schema, hashed variable or bound dynamic value respectively. No DB contacted, registration or login attempted.
