Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: AI planning, content and engagement router reads

# `server/routers/aiContentDirector.ts`

**READ: 28 lines, 1,863 bytes. Status REAL external AI request wiring, output UNVERIFIED.** Mounted as `aiContentDirector` (`server/routers.ts:263,1058`). Signed-in callers can generate a strategy, brief or content review (`:5-27`); this file saves and posts nothing and cannot establish whether requested schedules, KPIs or reviews are valid. No model call was made.

# `server/routers/aiContentImport.ts`

**READ: 58 lines, 2,004 bytes. Status REAL intended AI and draft-database wiring; URL import SIMULATED; runtime UNVERIFIED.** Mounted as `aiContentImport` (`server/routers.ts:41,832`). When only a URL is supplied, `analyzeExternalContent` sends a text phrase containing the URL to the model, rather than fetching the content (`:9-26`); neither source nor analysis is verified. `importAndTransform` sends caller-provided text to a model and attempts to save its answer as a current-user content draft (`:29-56`); it does not itself post externally. Schema compatibility and results were not tested.

# `server/routers/aiDealCloser.ts`

**READ: 28 lines, 1,776 bytes. Status REAL external AI request wiring, deal closing SIMULATED.** Mounted as `aiDealCloser` (`server/routers.ts:264,1040`). Three signed-in mutations generate a closing script, objection answer or deal analysis from user input (`:5-27`). Requested proof points and closing probabilities are model text, not verified evidence; this file neither communicates with a buyer nor closes a deal. Provider and live behavior were not checked.

# `server/routers/aiEmpireOrchestrator.ts`

**READ: 77 lines, 2,932 bytes. Status REAL intended model/DB calls; action orchestration and health claim SIMULATED; runtime UNVERIFIED.** Mounted as `aiEmpireOrchestrator` (`server/routers.ts:42,833`). Status selects a content row's ID as `count`, not an aggregate count, then returns a fixed `empireHealth: active` (`:10-25`). The first orchestration asks a model for a plan and attempts to save an orchestration-run row labeled completed (`:28-58`); the second returns a plan and time-derived ID (`:60-75`). Neither dispatches the recommended actions here. Therefore completed can mean a generated plan, not executed work, and the health label is not a health check. Schema/provider behavior was not tested.

# `server/routers/aiEngagementMultiplier.ts`

**READ: 65 lines, 2,291 bytes. Status REAL AI request wiring, predicted performance UNVERIFIED.** Mounted as `aiEngagementMultiplier` (`server/routers.ts:44,834`). It requests post improvements, hooks, and a pattern analysis using up to five caller-supplied posts (`:8-64`); the accepted current engagement rate is not included in the optimization prompt (`:11,17-21`). A predicted lift is generated text, not a measured result; no social account is read or updated here.

# `server/routers/aiPlatformDominator.ts`

**READ: 65 lines, 2,598 bytes. Status REAL AI request wiring, real platform investigation UNVERIFIED.** Mounted as `aiPlatformDominator` (`server/routers.ts:48,838`). It asks a model for strategy, competitive analysis and algorithm guesses (`:8-64`), but the accepted competitor handles and sample content are not used in the corresponding prompts (`:33-46,48-63`), nor does this file fetch competitor accounts or platform algorithms. Returned analysis and target outcomes are not independent observations. No provider was contacted.
