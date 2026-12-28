Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Complete creator and member onboarding router reads

# `server/routers/onboarding.ts`

**READ: 106 lines, 6,667 bytes. Status REAL source database artifacts and AI request path; true creator activation and deployed behavior UNVERIFIED.** Mounted as `onboarding` (`server/routers.ts:158,920`), it records step, plan and skip artifacts in the content table, changes a user status, and writes an agent report (`:30-104`). The progress query counts distinct positive recorded step numbers in the 50 most recent step artifacts (`:59-73`), while a `completeStep` call with step 7 immediately marks the user active even if the other six steps have not been recorded (`:76-80`). The seven-step completion boolean and creator-status write therefore are not equivalent, and neither proves actual uploads, payments or creation of the separate profile required by `server/routers/videoUploadRouter.ts`.

Each report call attempts `CREATE TABLE IF NOT EXISTS` and two `ALTER TABLE` statements (`:11-27,47-55`), including from ordinary protected onboarding mutations; no DDL was executed in this audit. Artifact and user updates occur before the report/DDL, without a shown wrapping transaction (`:76-80,90-95,98-102`), so a later error could leave earlier writes despite an error response. The AI plan path records a fixed `revenue_impact` of 497 (`:83-95`), not evidence that the creator earned or received $497. No database or AI provider was contacted.

# `server/routers/onboardingV2Router.ts`

**READ: 97 lines, 6,099 bytes. Status REAL source artifact/report writes and AI request path; actual activation/earnings UNVERIFIED.** Mounted as `onboardingV2` (`server/routers.ts:159,921`). It saves a generated plan and per-step artifacts, computes progress from five canonical IDs and returns XP from the length of the supplied ID (`:9-25,58-95`). `completeV2Step` accepts any nonempty ID and returns completed (`:90-94`), although only five canonical IDs count toward progress (`:79-87`). A progress label of `monetizing` at 60% (`:85-87`) is not proof of sales. The start path writes the smaller of the caller's stated income goal or 10,000 as `revenue_impact` (`:64-76`), an assumption not a transaction. It performs the same repeated report-table DDL (`:28-55`) and has separate untransactional writes. No database/provider was accessed.

# `server/routers/aiOnboardingAssistant.ts`

**READ: 49 lines, 1,748 bytes. Status REAL provider request path plus caller-input checklist; persistence and provider operation UNVERIFIED.** Mounted as `aiOnboardingAssistant` (`server/routers.ts:46,836`). It requests a plan and returns it without a shown save (`:9-30`). Its next-step query derives progress from the raw length of the caller-supplied completed list, including duplicate or unknown entries, and does not cap it (`:32-47`); the number is not verified completion or revenue. No provider call was executed.

# `server/routers/aiOnboardingConcierge.ts`

**READ: 38 lines, 1,855 bytes. Status REAL provider request paths and SIMULATED completion; provider operation UNVERIFIED.** Mounted as `aiOnboardingConcierge` (`server/routers.ts:47,837`). Two endpoints request text plans or advice (`:8-31`); `completeStep` returns a completion and fixed points without saving (`:33-35`). Its success response differs from the persisted artifacts in the main onboarding router and is not evidence that a step was actually done. No provider was contacted.

# `server/routers/dancerOnboardingRouter.ts`

**READ: 44 lines, 1,694 bytes. Status REAL provider request paths; saved plans, deployed access and provider results UNVERIFIED.** Mounted as `dancerOnboarding` (`server/routers.ts:92,866`), it sends caller-provided dance goals or content-idea requests to an AI provider and returns the text (`:8-43`). There is no shown persistence, creation of a dancer profile or independent confirmation of requested trends. No provider was contacted.

# `server/routers/memberOnboarding.ts`

**READ: 17 lines, 1,438 bytes. Status SIMULATED progress/completion and REAL provider request path.** Mounted as `memberOnboarding` (`server/routers.ts:149,911`). It returns AI-generated plan text, constant zero/empty progress, a success echo for any step and a fixed resource-name list (`:6-15`), without storing completion or resource links. Unlike the main onboarding artifacts, this `completed` result does not establish persistence. Provider operation and actual UI use remain UNVERIFIED; no provider was contacted.
