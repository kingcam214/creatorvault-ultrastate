Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Administration, age-verification and AI-router source reads

# `server/routers/adminRouter.ts`

**READ: 66 lines, 2,287 bytes. Status REAL intended database calls, live behavior UNVERIFIED.** Mounted as `missionControl` (`server/routers.ts:24,914`). Its local guard requires role `admin` or `king` (`:8-13`); it counts users/content/payments, lists users and recent payments, and updates roles through `assertRoleAssignment` (`:15-65`). The user-list field is suppressed with `@ts-ignore` (`:35-36`); schema compatibility and the actual queries have not been tested. Its role guard and the separate assignment policy are meaningful source checks, not proof that administrative accounts or data access work.

# `server/routers/adultSalesBot.ts`

**READ: 110 lines, 2,496 bytes. Status REAL delegation to uninspected service; SIMULATED conversation list and zero-valued statistics.** Mounted as `adultSalesBot` (`server/routers.ts:25,825`). A signed-in account can invoke inbound handling, request a user/creator conversation, and request a blacklist operation (`:19-73`); caller-selected IDs are not checked against caller ownership in this router. The service could apply its own checks and must be read before judging the full authorization boundary. Active conversations always return `[]` and revenue stats fixed zeroes (`:78-108`), contradicting any interpretation of those results as live measurements. No messages, provider or database were contacted.

# `server/routers/adultVerification.ts`

**READ: 77 lines, 2,257 bytes. Status REAL input/role routing to a SIMULATED service; actual compliance UNVERIFIED.** Mounted as `adultVerification` (`server/routers.ts:256,826`). A signed-in creator submits document type, document URL and selfie URL and can ask for their own status (`:14-36`); pending/approval/rejection procedures require admin or king (`:42-75`). The object sent from the router has `userId`, `documentType`, `documentUrl`, `selfieUrl` (`:23-29`), unlike the service's declared `creatorId` and `idDocumentUrl` (`server/services/adultVerification.ts:6-9`); the mismatch is suppressed (`:24`) and runtime is unverified. More importantly that service is an explicit no-persistence placeholder, so a submission or approval-shaped response does not establish identity, age, consent or an actual review.

# `server/services/adultVerification.ts`

**READ: 58 lines, 1,620 bytes. Status SIMULATED / PLANNED verification.** It declares request/status types (`:6-16`) and is imported by the adult-verification router (`server/routers/adultVerification.ts:8`). Submission returns a success message without uploading or saving (`:21-26`), status always says pending/unverified (`:32-38`), approvals and rejections return success with no update (`:44-54`), and pending list is always empty (`:58`). Comments describe future production behavior; there is no performed document check or consent evidence in this file. The request-shape contradiction with its caller is documented above. This does not establish whether another independent verification mechanism exists.

# `server/routers/agentOrchestratorRouter.ts`

**READ: 26 lines, 1,691 bytes. Status REAL intended DB and AI-request wiring; orchestration and status SIMULATED; runtime UNVERIFIED.** Mounted as `agentOrchestrator` (`server/routers.ts:279,1072`). Signed-in users request account-scoped agent list/insert (`:8-16`). The `orchestrateTask` endpoint sends a prompt asking a model for a breakdown and returns the text with a time-based ID (`:18-24`); it never dispatches or tracks the listed agents. Status is a fixed idle result with zero tasks (`:25`). The DB schema and provider were not tested; a plan and a `taskId` are not proof of execution.

# `server/routers/agentTracker.ts`

**READ: 42 lines, 1,409 bytes. Status REAL intended account-scoped event DB calls; runtime UNVERIFIED.** Mounted as `agentTracker` (`server/routers.ts:36,827`). It lists recent `botEvents`, inserts caller-supplied event names and payloads under the current user, and reads history for that user (`:7-40`). The `agentName` history filter is accepted but never applied (`:31-39`), so asking for one agent does not scope the returned rows by name. A caller-written event is not independent proof an agent acted; DB/schema compatibility was not tested.

# `server/routers/aiAffiliateOptimizer.ts`

**READ: 36 lines, 2,134 bytes. Status REAL external AI-call wiring; real affiliate programs and conversion outcomes UNVERIFIED.** Mounted as `aiAffiliateOptimizer` (`server/routers.ts:37,828`). Signed-in callers ask an AI model for optimization text, an opportunity list including commission/cookie claims, or promotional text (`:7-33`). This file neither checks program terms nor enrolls in programs, saves links, posts content or measures results; generated claims are not verified facts. No AI call was made.

# `server/routers/aiAudienceClone.ts`

**READ: 62 lines, 2,935 bytes. Status REAL external AI-call wiring, not a measured or deployed audience clone.** Mounted as `aiAudienceClone` (`server/routers.ts:38,829`). Signed-in callers generate audience descriptions, hypothetical personas, content and desire predictions from caller text, including at most five sample comments (`:7-59`). No external audience data is retrieved or validated, output is not persisted here, and no audience action is executed. Provider results and deployment are UNVERIFIED.

# `server/routers/aiBot.ts`

**READ: 164 lines, 3,899 bytes. Status REAL delegation to a bot service; service behavior and live results UNVERIFIED.** Mounted as `aiBot` (`server/routers.ts:39,830`). Signed-in users can request chat, day-based onboarding plans, scripts, their own history and context (`:27-67,72-99,104-163`). For the first three, caller-supplied `role` can overwrite the retrieved role in the AI context (`:55-58,91-93,130-132`); that is a prompt/context choice here, not an established authorization escalation. The underlying service has not yet been read and could have additional effects or safeguards; nothing was run.

# `server/routers/aiCloneArmy.ts`

**READ: 81 lines, 2,965 bytes. Status REAL intended creator DB lookup and AI calls; deployed clone claim SIMULATED; runtime UNVERIFIED.** Mounted as `aiCloneArmy` (`server/routers.ts:40,831`). `getClones` actually queries creator rows for the signed-in user (`:10-16`); `deployClone` only requests an AI-generated content calendar and returns a `deployedAt` timestamp (`:19-45`), without scheduling, posting or deploying a clone. Content and writing-clone functions similarly return text or a time-derived ID without persisting a clone (`:48-80`). Source names and response fields therefore overstate what this router itself executes. Neither DB nor model was contacted.
