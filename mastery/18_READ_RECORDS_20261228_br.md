Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Grant, KingCam, live, loyalty and media router reads

# `server/routers/grants/autoGrantApplicatorRouter.ts`

**READ: 36 lines, 1,742 bytes. Status REAL model-text calls, application tracking SIMULATED.** Mounted `autoGrantApplicator` (`server/routers.ts:57,1060`). Grant discovery and application are text completions based on supplied information (`:8-32`), not verified current grant listings or applications actually submitted; tracking is always empty/zero (`:33-35`). No provider called.

# `server/routers/kingcamEditorTrpc.ts`

**READ: 51 lines, 2,075 bytes. Status REAL text suggestions; fallback score SIMULATED.** Mounted `kingcamEditor` (`server/routers.ts:60,1063`). Protected methods ask a model for edits, stronger hooks and a content score (`:7-42`). If the requested JSON fails to parse the returned overall score is fixed at 7 (`:43-47`), not a measured quality result. This is text advice, not media editing; no provider called.

# `server/routers/kingcamSupremeSystemRouter.ts`

**READ: 76 lines, 2,724 bytes. Status REAL owner-restricted service delegation; assets and verified state UNVERIFIED.** Mounted `kingcamSupremeSystem` (`server/routers.ts:293,995`). Owner middleware and fixed owner-ID set gate command center, list, asset registration and capsule creation (`:11-15,29-75`); typed caller data includes rights, source URL and a user-selectable state `verified` (`:40-54`). Delegated service constraints, persistence, rights verification and actual output were not tested; caller-supplied state alone is not proof of verification. No DB or provider contacted.

# `server/routers/kingcamVault.ts`

**READ: 25 lines, 1,592 bytes. Status intended DB operations with incompatible declared fields; source authorization risk.** Mounted `kingcamVault` (`server/routers.ts:141,905`). Listing and stats filter by user (`:6-8,19-22`), but `removeFromVault` deletes by item ID alone (`:15-17`), so any authenticated caller could potentially delete another user's content if the deployed DB/wiring permits. The add call supplies `type` and `body` and omits required `fileUrl`/`fileKey` (`:10-13`; `drizzle/schema.ts:168-187`); declared content has `contentType`, not `type`, also used in stats. Runtime success, live reachability and actual deletion are unverified. No DB used.

# `server/routers/kingframe.ts`

**READ: 13 lines, 1,173 bytes. Status SIMULATED frame creation/static templates, REAL text generation.** Mounted `kingframe` (`server/routers.ts:142,906`). Create echoes a timestamp and metadata without saving (`:6`); model-generated content and fixed template list are `:7-11`. No rendered frame or saved output is implemented here. No provider called.

# `server/routers/liveSessionScheduler.ts`

**READ: 22 lines, 1,747 bytes. Status SIMULATED scheduling/list, REAL outline/promo text request.** Mounted `liveSessionScheduler` (`server/routers.ts:144,908`). `scheduleLive` returns scheduled and timestamp but stores nothing; `getLiveSessions` is always empty (`:6-7`). Outline and promotion use AI text (`:8-20`), not a real scheduled stream or message. No provider called.

# `server/routers/loyaltyRouter.ts`

**READ: 53 lines, 2,863 bytes. Status SIMULATED points, rewards, discipline and profiles.** Mounted `loyalty` (`server/routers.ts:1,880`). Balance is always zero/bronze, add and redeem only echo success, and fixed rewards are not fulfilled (`:10-25`). Profiles/events are empty; warning, deduction, lie and removal responses fabricate IDs/success without persistence (`:26-51`). Not proof any reward, penalty or membership action happened; no DB/provider used.

# `server/routers/markCubanAgent.ts`

**READ: 24 lines, 1,965 bytes. Status REAL AI text requests, not verified human advice.** Mounted `markCubanAgent` (`server/routers.ts:146,910`). Advice, business assessment and deal structure are model prompts using caller inputs (`:5-23`); naming/persona does not mean the named person gave advice or a deal was executed. No provider called.

# `server/routers/mediaCoreRouter.ts`

**READ: 132 lines, 5,199 bytes. Status intended DB/media processing; source-level risks and schema incompatibility.** Mounted `mediaCore` (`server/routers.ts:85,859`). Reads use `videoAssets.userId` (`:16-23,55-64`) and insertion uses `userId`, `filename`, `type`, `size` (`:26-43`), none declared on `videoAssets`, which instead requires `jobId` and `assetType` with string UUID ID (`drizzle/schema.ts:793-809`); operation compatibility unverified. Deletion filters by ID only, without user/owner check (`:46-52`), another potential cross-user deletion if the deployed schema and ID handling permit. Signed-in `detectScenes` fetches an arbitrary caller-supplied URL and loads the whole response in memory before local FFmpeg processing (`:69-95`) without host/private-network validation or an explicit size limit: source-level server-side request and resource-exhaustion risks, not evidence of exploitation. The first ffprobe produces JSON while the parser expects `pts_time:` lines (`:90-105`), so successful JSON output may lead to only a zero timestamp; behavior untested. No network, binary, file-processing job or DB invoked.

# `server/routers/mediaPipeline.ts`

**READ: 66 lines, 2,075 bytes. Status intended public DB mutations, direct mount not found; execution UNVERIFIED.** No `mediaPipelineRouter` call site found in literal server search; alternate/dynamic usage remains possible. Public callers supply job/scene and media URL; matching shot is updated without caller or owner verification (`:10-38`). Public creation similarly accepts an arbitrary creator ID (`:41-57`). It assumes `insertId` can identify a job despite the schema's UUID primary key and its own warning (`:59-62`; `drizzle/schema.ts:1746-1755`); may produce the wrong ID. These are potential authorization/ID risks if mounted and functional, not evidence of a live vulnerability. No DB called.

# `server/routers/multiTenant.ts`

**READ: 9 lines, 756 bytes. Status SIMULATED tenancy.** Mounted `multiTenant` (`server/routers.ts:269,1045`). Create uses a timestamp, switch echoes success, lists/settings are empty and no persistence or isolation occurs (`:3-8`); not evidence of tenant separation.

# `server/routers/musicAI.ts`

**READ: 31 lines, 2,163 bytes. Status REAL model-text requests; music/audio generation UNVERIFIED.** Mounted `musicAI` (`server/routers.ts:152,915`). Lyrics, text critique, titles and model-generated trend suggestions use prompts (`:6-29`); there is no audio generation or current data source in this router. No provider called.
