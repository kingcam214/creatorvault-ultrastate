Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Music, notifications, OAuth, orchestration and persona router reads

# `server/routers/musicLibrary.ts`

**READ: 67 lines, 3,129 bytes. Status REAL user-scoped audio-service reads; playlist/add PLANNED and explicitly blocked.** Mounted `musicLibrary` (`server/routers.ts:916`). Lists/searches current creator's canonical audio assets and maps recorded rights and analysis (`:3-22,25-57`); claims about permission derive from returned records, not independent licensing verification. `addTrack` and `createPlaylist` throw rather than claim success (`:59-65`). No service or DB called; audio service behavior not read here.

# `server/routers/nfcCards.ts`

**READ: 16 lines, 1,516 bytes. Status SIMULATED card lifecycle/analytics, REAL AI copy.** Mounted `nfcCards` (`server/routers.ts:322`). Create and update echo fabricated timestamp IDs and success, list is empty and scans zero (`:5-10`); AI returns text (`:11-13`), not programmed physical NFC cards. No provider used.

# `server/routers/notificationRouter.ts`

**READ: 27 lines, 1,722 bytes. Status REAL social-service/SQL wiring, delivery preferences explicitly PLANNED.** Mounted `notification` (`server/routers.ts:918`). Lists and marks user-specific notifications via Social Spine, and bulk mark sends parameterized SQL to its raw helper (`:7-17`); that helper's `$client` branches bind parameters, but its fallback drops `params` (`server/services/socialSpineService.ts:71-82`), so fallback behavior is unverified and may fail. Email/push/SMS preferences return unconfigured/false, not delivery (`:19-26`). No DB or provider contacted.

# `server/routers/oauthCallback.ts`

**READ: 171 lines, 5,452 bytes. Status REAL OAuth/service and credential-record wiring; state validation weak, live integration UNVERIFIED.** Mounted `oauthCallback` (`server/routers.ts:919`). It creates state from user ID, time and `Math.random` but stores no issued nonce (`:25-42`); callback merely checks that supplied state starts with the current user ID (`:48-64`), rather than matching and consuming a securely stored state. This is a source-level OAuth request-forgery/account-linking risk; exploitability depends on routes, provider and runtime and was not tested. Callback exchanges supplied code, looks up remote profile and inserts/updates access and refresh token fields for current user/platform (`:66-117`); actual provider support, encryption at rest and successful connection are not established. Status only returns non-token account metadata (`:137-169`). No token values read, stored or used; no DB/provider contacted.

# `server/routers/oauthProxy.ts`

**READ: 9 lines, 846 bytes. Status SIMULATED OAuth.** Mounted `oauthProxy` (`server/routers.ts:270,1046`). Connected accounts always empty; initiation returns an example-domain URL; disconnect/refresh echo success without doing either (`:3-8`). Do not confuse this with `oauthCallback`'s separate wiring.

# `server/routers/onlyfansIntegration.ts`

**READ: 22 lines, 1,805 bytes. Status REAL model-generated advice, integration SIMULATED by name.** Mounted `onlyfansIntegration` (`server/routers.ts:922`). All three methods produce text strategy, pricing or DM script (`:6-20`); no OnlyFans connection, message sending, posting, revenue or external account verification occurs here. No provider called.

# `server/routers/operatorRouter.ts`

**READ: 5 lines, 190 bytes. Status REAL public ping only.** Mounted `operator` (`server/routers.ts:1013`); returns `{ok:true}` at `:3-5`, not proof of functioning operator tools.

# `server/routers/orchestrator.ts`

**READ: 173 lines, 4,959 bytes. Status REAL service delegation; complete distribution and per-ID authorization UNVERIFIED.** Mounted `orchestrator` (`server/routers.ts:923`). Creation passes authenticated user ID and inputs to `contentOrchestrator` (`:21-65`); current-user list/stats also pass user ID (`:113-171`). However `getContent` and `getOrchestrationRun` pass only caller-provided IDs (`:72-105`) with no user ID to the service, a potential cross-user read risk pending full service review. The claim of a complete pipeline (`:49-54`) requires checking the underlying implementation and provider; no service invoked.

# `server/routers/os.ts`

**READ: 93 lines, 2,521 bytes. Status REAL read-only delegation to OS client, underlying data UNVERIFIED.** Mounted `os` (`server/routers.ts:924`). Truth, people, tasks and validations are signed-in queries (`:12-29,42-87`); sectors and health are public (`:31-40,89-92`). It does not itself validate the truth or prove task execution, and the OS client has not been reviewed here. No OS/DB/network access performed.

# `server/routers/ownerCockpitRouter.ts`

**READ: 21 lines, 1,196 bytes. Status intended owner-only DB reads; health SIMULATED, totals limited.** Mounted `ownerCockpit` (`server/routers.ts:925`). Counts query users, content and payments (`:5-10`); health always labels itself `healthy` and reports this process's uptime/memory without checking dependencies (`:12-14`). Revenue adds amounts from only the 100 most recent payment rows and reports ten recent (`:15-19`), without a paid-status filter here; it is not necessarily lifetime or settled revenue. Schema/runtime and DB behavior untested.

# `server/routers/performanceFeedback.ts`

**READ: 51 lines, 1,527 bytes. Status REAL service delegation, authorization and metric integrity UNVERIFIED.** Mounted `performanceFeedback` (`server/routers.ts:928`). Any signed-in caller can supply arbitrary content ID and performance/revenue metrics for recording, and request a summary by ID without passing current user (`:13-40`); service-level checks require review. Top-content call does pass the current user (`:43-50`). Caller-supplied figures are not verified income. No DB/provider called.

# `server/routers/personaVaultRouter.ts`

**READ: 72 lines, 2,368 bytes. Status REAL authenticated service wiring; actual persona continuity/output UNVERIFIED.** Mounted `personaVault` (`server/routers.ts:287,1092`). Persona and video-chain start/get/update/retry pass user ID to services (`:23-37,43-52`), while chain approval and provider-receipt reconciliation require owner middleware (`:38-42,53-71`). Contract schemas and downstream enforcement require their own full reads; a queued, reconciled or approved segment is not proof of an owner-accepted final output. No service/provider/DB called.
