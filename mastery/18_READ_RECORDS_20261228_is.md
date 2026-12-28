Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full-read media-OS contracts, planning, queue and governance records

These source files are REAL code, but the particular media-OS operational layer mainly computes SIMULATED/PLANNED manifests, not a proven durable job service or accepted creator result. No provider, application, server or database was contacted. Potential discrepancies below are source-level findings, not proof an incident occurred; effect at a real sink needs separate tracing.

# `server/media-os/contracts/creatorVaultDeliveryContract.ts` — 8,718 bytes
Builds segment-specific sales/deliverable requirements, source-rights and proof checklists, Telegram route/payload metadata, and hold/refund language (`:1-41,43-59,69-160`); called by the trailer orchestrator. The returned status says sellable when fulfillment inputs exist (`:73`), but the builder does not verify those inputs or execute a sale or fulfill a delivery. Checklist language such as blocking render and payment proof (`:81-86,149-159`) is a contract assertion, not an independently enforced gate here. Unknown segments fall back to indie text (`:61-67,100-111`); no current offer or price is proven.

# `server/media-os/contracts/mediaContracts.ts` — 7,163 bytes
Defines scene/timeline/pacing, voiceover, clone, retention, validation, render and distribution shapes, stage boundaries and event/envelope/architecture-guard fields (`:1-250`). Connects the trailer orchestrator to operational and delivery contracts (`:199-234`). These are TypeScript shapes and named statuses, not evidence of execution; `normalizeWarning` stringifies nonstrings (`:252-257`), and the scope does not establish that guard booleans actually enforce anything. No separate runtime failure is established here.

# `server/media-os/contracts/operationalContracts.ts` — 7,958 bytes
Defines job states/transitions, queue, replay, dead-letter, provider, metrics, cost, storage and recovery manifest shapes and coverage (`:1-300`), plus warning normalization (`:302-307`). Used by queue, governance and the command-center builder. Fields named `PersistedJobLedger`, `rollbackReady`, provider success or circuit state are declarations, not proof of persistent storage, a restored artifact or actual provider health; no runtime failure is established from the types alone.

# `server/media-os/costs/mediaCostGovernance.ts` — 2,688 bytes
Builds a cost estimate with default $5 limit, provider estimates, formulaic retry/failure exposure and fixed storage allowance (`:9-51`), consumed by the operational builder. A budget-exceeded flag and warning are returned (`:37-51`); this function does not prevent spending or query actual prices. Cost estimates and budget safety must not be presented as measured billing or an enforced provider limit.

# `server/media-os/events/mediaEvents.ts` — 2,496 bytes
Names media planning/validation/render/distribution events and constructs ordered event payloads with selected IDs and a deterministic reference (`:3-72`). The orchestrator creates these objects in its manifest; event names alone do not prove an event occurred. In particular names include `VALIDATION_PASSED` and `RENDER_COMPLETE` even when the payload status is a handoff or blocked; examine the status and actual evidence (`trailerMediaOSOrchestrator.ts:444-454`).

# `server/media-os/events/operationalEvents.ts` — 1,849 bytes
Defines operational event names and immutable-looking payload construction/sorting (`:3-44`) for the operational manifest. No publisher, listener, durable event log or job executor is implemented here. A generated health/budget event describes manifest evaluation, not real monitoring or a provider operation.

# `server/media-os/jobs/mediaDeadLetterQueue.ts` — 1,764 bytes
Constructs dead-letter records for an already dead-lettered job or failed job with exhausted attempts, using a blocking warning or fallback root-cause text (`:3-20`), and collects them into a manifest (`:24-35`). This is an in-memory representation, not a persistent queue, actual root-cause investigation or automatic repair. `manualInterventionRequired` is always true for included records; no separate runtime failure is established.

# `server/media-os/jobs/mediaJobPersistence.ts` — 1,356 bytes
`buildPersistedJobLedger` sorts snapshots and returns them alongside a string called `deterministicDigest` (`:3-25`); restore only sorts the supplied object (`:29-30`). No file, database or durable store is written by this module, and the digest is joined JSON rather than a cryptographic hash. Thus wording about snapshots 'persisted' or 'restore proof' is descriptive only (`:24-25`), not proof that recovery survives a process restart.

# `server/media-os/jobs/mediaJobQueue.ts` — 3,901 bytes
Computes job keys and a queue snapshot with counts, warnings, priority order and dependency blockers (`:11-78`). Source-level discrepancy: `runnableJobIds` filters only state and capacity (`:46-49`), whereas `blockedJobIds` separately flags unfinished dependencies (`:50-52`); a job can be listed in both and the scheduler uses runnable IDs. It also names the duplicate count `duplicateSuppressed` but returns every input job and only warns (`:37-39,54-55,71-77`), and does not check `nextRetryAt` is due (`:45-49`). This planning helper by itself is not a durable queue or actual concurrent executor.

# `server/media-os/jobs/mediaJobReplay.ts` — 1,820 bytes
Builds replay recommendations based on job state, eligibility, provider reference and retry exhaustion (`:3-36`). It emits a plan, never runs a retry or restores a snapshot; the reason string's reference to a persisted snapshot (`:25`) depends on an external persistence step not present in `mediaJobPersistence.ts`. A completed job can receive a no-op recommendation; attempts exhausted imply expected dead-letter despite initial eligibility (`:4-15`).

# `server/media-os/jobs/mediaJobScheduler.ts` — 1,036 bytes
Selects highest-priority IDs already listed as runnable, limited by remaining capacity, and reports deferred IDs (`:3-19`). It does not execute jobs or independently recheck dependencies and retry times. Since `mediaJobQueue.ts:46-52` can place the same ID in runnable and blocked lists, its selection may include a blocked ID; operational consequence outside this planner is unverified.

# `server/media-os/jobs/mediaJobStateMachine.ts` — 3,474 bytes
Defines legal state changes, validates and constructs transition records, and flags illegal transitions without applying them (`:9-100`). The operational builder applies them while creating derived snapshots. `completed` is terminal in the transition table (`:9-20`) but transitions into it are marked replayAllowed (`:58`) and the replay planner maps a completed job to a no-op; this is not evidence the system can rerun a completed job. No durable state transition occurs here.

# `server/media-os/observability/mediaObservability.ts` — 3,679 bytes
Combines queue, provider, cost, storage and recovery snapshots into metrics, traces, alerts and dashboard panels (`:11-56`). The output reflects supplied/derived manifests; it does not query real jobs, provider health, billing, files or alert infrastructure. For example, pending jobs are always `info` regardless of count (`:32`); it is not comprehensive operational monitoring.

# `server/media-os/operational/operationalMediaOS.ts` — 10,650 bytes
Derives six synthetic job snapshots from a trailer manifest, transitions several straight to completed, builds queue/scheduler/ledger/provider/cost/storage/recovery/metrics/event outputs, then reports readiness (`:70-142`). No work is enqueued or performed by this function. A validation job completes for any status other than exactly `blocked` (`:80`), even a `handoff_prepared` input, and clone/storage jobs are declared complete locally (`:82-84`). Its `canReplaySafely` relies on the derived `rollbackReady` flag (`:129-135`), not an independently demonstrated restore. This makes the dashboard's operational language materially broader than the actual in-memory evidence.

# `server/media-os/orchestration/trailerMediaOSOrchestrator.ts` — 31,681 bytes
Transforms a blueprint into scene, pacing, voiceover, clone, retention, timeline, validation, render, distribution, packages, B-roll and event manifests; then derives an operational command center (`:41-278,293-406,424-534`). It does not itself make a provider call or render. A voice generation status containing `render`, including a status such as `planned_not_rendered`, is labelled complete (`:109-114`); a clone registry status containing `available`, including `unavailable`, is labelled complete (`:119-125`). A sent/tracking pair can make distribution status complete without checking render/validation first (`:256-269`), although other returned fields express stricter intent (`:381-405,418-420`); whether any external sink trusts these fields is not established here. Event names including validation/render completion appear even when the associated status is only handoff (`:444-454`), and many architecture-guard booleans are literal assertions (`:491-503`). Package prices and `priced_and_ready_for_checkout_or_invoice` are generated metadata (`:293-350,518-527`), not payment or delivery proof.

# `server/media-os/providers/providerReliabilityManager.ts` — 4,532 bytes
Derives provider health from input status strings and returns fixed illustrative latency, success/failure counters, fallback names and estimates (`:15-20,34-116`); used by operational manifests. Storage is unconditionally labelled healthy with success count 1 (`:78-90`), and the clone registry has success count 1 regardless of its derived health (`:50-62`). Merely naming fallbacks or a circuit state does not test provider health, failover, circuit behavior or actual spend. `handoff` is mapped healthy (`:17`), which is not a successful provider operation.

# `server/media-os/recovery/mediaRecoveryPlanner.ts` — 1,811 bytes
Combines replay plans, fallback-name counts, dead letters and storage metadata to create recovery/rollback readiness (`:12-36`). `rollbackReady` requires a claimed durable manifest record plus unique job keys (`:23`), not an actual backup or verified restore; the called storage builder creates such a record without a path (`mediaStorageGovernance.ts:9-18`). `deadLetterReviewCount` can count a matching replay and dead-letter record twice (`:19-21`). This is planning metadata, not completed recovery.

# `server/media-os/storage/mediaStorageGovernance.ts` — 2,014 bytes
Creates a claimed durable manifest and job-artifact classifications using job state (`:8-42`), with all `storagePath` values null and no storage read/write/delete. Failed/dead-letter partials are marked cleanup-eligible while their retention policy says retain until recovery/review (`:20-30`); this is a contradictory signal requiring external safeguards, not authorization to delete. `durable: true` is a metadata claim, not proof a real file exists.
