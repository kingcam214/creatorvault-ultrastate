Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Script, creator assistance and brand-router source reads

# `server/routers/aiScriptSurgeon.ts`

**READ: 71 lines, 2,691 bytes. Status REAL AI request wiring; results UNVERIFIED.** Mounted as `aiScriptSurgeon` (`server/routers.ts:50,840`). Signed-in mutations request script edits, hook variants and viral-element suggestions (`:7-70`); they return generated text and neither measure performance nor save or publish content here. No model was contacted.

# `server/routers/aiTrendProphet.ts`

**READ: 43 lines, 2,072 bytes. Status REAL AI-call wiring; live trend feed SIMULATED by prompt.** Mounted as `aiTrendProphet` (`server/routers.ts:51,841`). It requests predictions, analysis and a list of topics 'right now' from a model using the caller's inputs (`:7-40`), but connects no trend data source in this file. Generated scores and timeliness are not verified trends. No provider was contacted.

# `server/routers/aiVideoDirector.ts`

**READ: 22 lines, 1,316 bytes. Status REAL AI request wiring; actual video creation UNVERIFIED.** Mounted as `aiVideoDirector` (`server/routers.ts:258,1035`). Two signed-in calls request video direction and shot-list text (`:5-21`); no video render, production, storage or dispatch is implemented in this file. Provider was not contacted.

# `server/routers/animatedFlyerRouter.ts`

**READ: 44 lines, 2,159 bytes. Status REAL AI-copy request wiring and static template descriptions; jobs SIMULATED.** Mounted as `animatedFlyer` (`server/routers.ts:53,327`). It returns model-generated copy/animation suggestions and four named static templates (`:8-40`), while `getMyJobs` always returns an empty array (`:41-43`). This router itself does not render an animated flyer or persist jobs. No provider was contacted.

# `server/routers/apparelRouter.ts`

**READ: 58 lines, 3,387 bytes. Status HELD / PLANNED; no generation or fulfillment.** Mounted as `apparel` (`server/routers.ts:54,842`), it reports a held state and explicitly disables external generation, fulfillment and persistent project storage (`:5-28`). Its concept, pricing, project, design, campaign, order and brand endpoints all throw the held error (`:30-57`). This is an intentional containment boundary, not a functioning apparel shop; the earlier-bad-implementation narrative in comments (`:12-19`) has not been checked against history.

# `server/routers/appleQRouter.ts`

**READ: 38 lines, 1,236 bytes. Status REAL AI request wiring; capabilities are static claims, UNVERIFIED.** Mounted as `appleQ` (`server/routers.ts:118,886`). It sends a user question/context to the same model with a larger output allowance for deep mode (`:8-29`) and returns a fixed capability list (`:32-36`). 'Research' in that list does not establish access to current external sources or actual work beyond model text. No call was made.

# `server/routers/artistMusic.ts`

**READ: 50 lines, 2,328 bytes. Status REAL lyrics/concept/marketing-text requests; music library SIMULATED.** Mounted as `artistMusic` (`server/routers.ts:55,846`). Lyrics, song concept and marketing plan are generated text (`:10-33,38-46`); library is always empty with zero tracks (`:35-37`). No audio generation, distribution or saved track is implemented here. Provider and DB were not contacted.

# `server/routers/autoCreditRepairExecutor.ts`

**READ: 44 lines, 2,256 bytes. Status REAL AI-text requests; credit repair execution PLANNED / absent here.** Mounted as `autoCreditRepairExecutor` (`server/routers.ts:56,1059`). It sends caller-entered credit profile data to a model for a plan, dispute letter and score-improvement guidance (`:8-40`). Despite 'executor' in the name, no bureau communication or action is sent here; a prompt asking for legally sound language is not legal verification (`:23-31`). No model was contacted.

# `server/routers/autoHousingFinder.ts`

**READ: 41 lines, 2,094 bytes. Status REAL AI-text requests; real listing search and applications not implemented here.** Mounted as `autoHousingFinder` (`server/routers.ts:58,1061`). It generates a search strategy, application letter or relocation guide from caller input (`:8-38`), without fetching listings, confirming availability or submitting an application. Returned 'results' are model text, not verified housing; nothing was sent.

# `server/routers/batchGeneration.ts`

**READ: 31 lines, 1,350 bytes. Status REAL AI generation request; scheduling SIMULATED.** Mounted as `batchGeneration` (`server/routers.ts:68,321`). `generateBatch` asks for up to 20 captions/hooks/scripts/emails/posts (`:8-23`), but `scheduleBatch` simply echoes item count with `queued` (`:26-29`), without saving a job or scheduling any posting. No provider was contacted.

# `server/routers/brandCoordination.ts`

**READ: 36 lines, 1,178 bytes. Status REAL AI plan request; partners SIMULATED empty.** Mounted as `brandCoordination` (`server/routers.ts:69,847`). It returns a model-generated multi-brand plan (`:8-30`) and a permanently empty partner list (`:33-35`); the router neither contacts partners nor runs campaigns. No model was contacted.

# `server/routers/brandDNARouter.ts`

**READ: 39 lines, 1,542 bytes. Status HELD / PLANNED.** Mounted as `brandDNA` (`server/routers.ts:70,326`). All three signed-in extraction, application and profile operations throw a held error (`:4-8,18-38`), so this legacy route cannot currently produce or retrieve brand DNA in the inspected source. Its comments refer to owner-authored visual law (`:11-16`), which has not been read here. Other brand endpoints may still generate unrelated model text; this hold is not global.

# `server/routers/brandDealEmailAutomation.ts`

**READ: 54 lines, 2,916 bytes. Status REAL AI draft requests; actual email automation absent.** Mounted as `brandDealEmailAutomation` (`server/routers.ts:59,1062`). It requests outreach, follow-up sequence, negotiation and confirmation email text (`:8-50`); it has no sender, queue or persistence in this file. An email/sequence response is not proof that a message was sent or a deal reached. No provider was contacted.

# `server/routers/brandDealsRouter.ts`

**READ: 32 lines, 2,106 bytes. Status REAL intended account-scoped DB and AI wiring; deal outcomes UNVERIFIED.** Mounted as `brandDeals` (`server/routers.ts:266,1042`). It attempts to list/create current-user deals with initial status negotiating and generate pitch/negotiation text (`:8-30`). DB declarations are suppressed with `@ts-ignore` (`:9-10,14-15`) and the accepted deal ID is not used by the negotiation prompt (`:26-30`). No actual outbound email or completed deal is established; DB/model not contacted.

# `server/routers/brandEngine.ts`

**READ: 49 lines, 2,092 bytes. Status REAL AI brand-text requests; asset production UNVERIFIED.** Mounted as `brandEngine` (`server/routers.ts:66,1068`). It generates identity, refinements and asset specifications as text (`:8-46`); despite the endpoint's name, no actual logo file or design asset is created or saved. It is separate from the held legacy Brand DNA router (`server/routers/brandDNARouter.ts:18-38`). No provider was contacted.

# `server/routers/brandExtraction.ts`

**READ: 45 lines, 1,493 bytes. Status REAL AI-text requests; inferred brand identity UNVERIFIED.** Mounted as `brandExtraction` (`server/routers.ts:71,319`). It asks a model to infer a style from at most five supplied text samples or from a supplied bio/username (`:8-43`); it does not retrieve the profile or verify brand ownership. The optional platform field on content extraction is unused (`:8-19`). It can still generate text while the separate `brandDNA` router is held. No provider was contacted.
