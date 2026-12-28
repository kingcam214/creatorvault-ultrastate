Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Content, community and clone-router source reads

# `server/routers/brollGenerator.ts`

**READ: 48 lines, 1,585 bytes. Status REAL AI text-request wiring; footage generation absent here.** Mounted as `brollGenerator` (`server/routers.ts:72,848`). It generates shot-list and stock search-term suggestions (`:8-47`); no stock site is searched, and no footage is created or downloaded. Output and provider behavior UNVERIFIED; no call made.

# `server/routers/businessCardsRouter.ts`

**READ: 51 lines, 1,874 bytes. Status REAL AI copy-request wiring, static templates and SIMULATED card history.** Mounted as `businessCards` (`server/routers.ts:73,318`). It sends caller-supplied contact data to a model for layout/copy suggestions (`:8-35`), returns static color templates (`:38-47`), and returns an empty card list (`:48-50`). It does not render, save or print cards in this file. No provider contacted.

# `server/routers/campaignRouter.ts`

**READ: 62 lines, 1,983 bytes. Status REAL intended draft DB and model wiring, campaign launch UNVERIFIED.** Mounted as `campaign` (`server/routers.ts:74,849`). It lists current-user campaign rows and attempts to insert drafts (`:10-37`) and requests strategy text (`:40-60`). `endDate` is accepted and echoed in the response but is not included in the insert (`:25,27-37`), so this source does not save it there. It does not place ads or spend the supplied budget; DB/provider were not contacted.

# `server/routers/categoryCreator.ts`

**READ: 43 lines, 1,569 bytes. Status REAL model request wiring; saved categories PLANNED.** Mounted as `categoryCreator` (`server/routers.ts:75,850`). It returns model-generated category names and content ideas (`:8-42`), with no category persistence or posting here. The generated names and claimed relevance are unverified.

# `server/routers/channelsRouter.ts`

**READ: 44 lines, 1,309 bytes. Status REAL intended Telegram-channel DB calls; statistics SIMULATED.** Mounted as `channels` (`server/routers.ts:76,317`). Signed-in users list their own rows or attempt to add an active channel row (`:7-30`); `url` is accepted/echoed but not saved in the shown insert (`:16-30`). Stats always return zeros (`:33-42`), not a provider measurement. A type suppression appears in the user filter (`:10-11`); DB and Telegram were not contacted and active status is not provider proof.

# `server/routers/chicaCockpitRouter.ts`

**READ: 5 lines, 198 bytes. Status REAL public diagnostic response only.** Mounted as `chicaCockpit` (`server/routers.ts:104,878`). Its only procedure is a public fixed `ok` ping (`:1-5`), so the response establishes no cockpit functionality or underlying health. No runtime check performed.

# `server/routers/chicasEmpireRouter.ts`

**READ: 40 lines, 1,416 bytes. Status REAL AI plan request and static resource titles; underlying resources UNVERIFIED.** Mounted as `chicasEmpire` (`server/routers.ts:116,883`). A signed-in caller may request a 90-day strategy (`:8-28`), while the resources endpoint returns four labels/types only, without content or links (`:30-38`). No work is executed and no resource's existence or accessibility follows from these labels. Provider not contacted.

# `server/routers/chuuchMembersRouter.ts`

**READ: 30 lines, 1,436 bytes. Status REAL intended membership DB calls; authorization and runtime UNVERIFIED.** Mounted as `chuuchMembers` (`server/routers.ts:252,1026`). All procedures require sign-in only; they attempt global member listing/count, insert for any supplied user ID and tier, and update any supplied member's tier, with no ownership or admin check in the router (`:5-29`; `server/_core/trpc.ts:14-29`). This is a source-level authorization risk, not proof of a successful live change; multiple type checks are suppressed (`:7-8,14,20,26`). No DB was contacted.

# `server/routers/cloneLabRouter.ts`

**READ: 48 lines, 2,580 bytes. Status REAL intended model/creator-row wiring; clone training/deployment UNVERIFIED.** Mounted as `cloneLab` (`server/routers.ts:26,1020`). It queries current-user creator rows, requests a profile and attempts to insert an active creator row (`:10-27`); `trainClone` generates a style guide from supplied text without training or saving a model (`:28-39`). `generateCloneContent` sends the clone ID as text rather than fetching its profile or training data (`:40-47`). Schema/provider/runtime were not tested.

# `server/routers/clonePassportRouter.ts`

**READ: 136 lines, 4,516 bytes. Status REAL service delegation; memory persistence/authorization UNVERIFIED pending service review.** Mounted as `clonePassport` (`server/routers.ts:30,1023`). Signed-in calls pass `ctx.user.id` to retrieve/upsert passports and add, list, search or archive memories (`:25-134`), with input limits for IDs and paging (`:59-70,86-116,130-133`). The service's actual ownership, storage and memory semantics have not been read, so this router alone does not prove isolation or persistence. Nothing was run.

# `server/routers/cloneSuccessSystem.ts`

**READ: 61 lines, 2,046 bytes. Status REAL intended creator query and AI advice; performance outcomes UNVERIFIED.** Mounted as `cloneSuccessSystem` (`server/routers.ts:78,852`). `getClonePerformance` returns at most ten current-user creator rows and their array length (`:10-16`), not measured clone performance or an uncapped total. The optimization request uses caller-provided metrics and the blueprint is model text (`:18-59`); neither proves growth or revenue. No calls were made.

# `server/routers/cloneToursRouter.ts`

**READ: 42 lines, 1,560 bytes. Status REAL AI planning; tour creation/history SIMULATED.** Mounted as `cloneTours` (`server/routers.ts:79,853`). `createTour` generates a tour plan only (`:8-30`), `getAllTours` always returns none (`:32`), and templates contain three static suggested prices (`:33-40`). Nothing books an event, issues a ticket or saves a tour here. No provider contacted.

# `server/routers/collabAI.ts`

**READ: 51 lines, 1,754 bytes. Status REAL AI text requests; actual partner matching UNVERIFIED.** Mounted as `collabAI` (`server/routers.ts:80,854`). It asks for partner types and a pitch from supplied information (`:8-49`); there is no search against real creator accounts, message send or persisted match in this file. No provider contacted.

# `server/routers/commentRouter.ts`

**READ: 65 lines, 2,291 bytes. Status REAL model request wiring; moderation fail-open risk, actual use UNVERIFIED.** Mounted as `comment` (`server/routers.ts:83,857`). It generates replies, with a batch capped to the first ten comments (`:8-43`), and asks a model for moderation JSON (`:45-58`). If JSON parsing throws, it returns `safe: true` and `action: approve` (`:59-63`); valid but incomplete JSON also passes without schema validation. This is a source-level moderation risk, not proof that content was published. The router does not itself post or hide comments, and no model was called.
