Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of creative-worker activation, readiness and provisioning services

# `server/services/topazProductionActivationService.ts`

**READ: 97 lines, 4,000 bytes. Status REAL source activation helper; production use UNVERIFIED and not authorized here.** Validates UUID-shaped `TOPAZ_API_KEY`, replaces its entry in a runtime environment file via a 0600 temporary file and rename, then sets the running process variable (`:5-7,27-40,51-91`). Owner-gated `governedPolloRouter.ts:125-138` calls it without exposing the optional file-path parameter. Status is a format check, not a provider call. Its path check is only a string prefix (`:68-72`), not canonical-path or symlink containment if another internal caller supplies a path. Missing env file is treated as empty (`:42-47`) despite the comment describing an existing file (`:59-62`). Concurrent read/replace/rename writers can overwrite each other's changes; an error after rename can report failure although the target was already replaced (`:74-90`). No file was read or written by invoking the service.

# `server/services/digitalOceanVaceAutomationService.ts`

**READ: 96 lines, 3,933 bytes. Status REAL source runtime-token setter; actual authentication UNVERIFIED.** Owner route `governedPolloRouter.ts:141-154` supplies the token, while this helper validates character/length format, writes one variable with the same local 0600 temp/rename approach and sets the process environment (`:22-39,51-90`). A valid-looking format does not verify permission or account. As with Topaz, absent file becomes empty, the path check is lexical, concurrent writes may lose another update, and a late chmod error can follow a successful rename (`:42-47,68-90`); the current RPC schema does not expose the optional path. No credential, runtime env or provider used.

# `server/services/digitalOceanVaceProvisioningService.ts`

**READ: 111 lines, 4,049 bytes. Status REAL source read-only provider preflight; no current capacity/cost proven.** Requests a single first page of provider sizes (`:57-67,94-106`), selects available GPU-prefixed, single-GPU options with at least 48 GiB and a region and orders by hourly cost (`:70-91`). `safeToProvision` means only that the returned filtered list is nonempty (`:94-105`); it does not independently establish owner approval, image compatibility, quotas, an exact price ceiling or other pages. Owner route at `governedPolloRouter.ts:157-163`; no network call made.

# `server/services/vaceWorkerConnectionService.ts`

**READ: 124 lines, 4,994 bytes. Status REAL source connection-setting helper; actual worker UNVERIFIED.** Validates a clean HTTPS URL and a length/whitespace-constrained worker token, reports configuration by syntax, and writes the two variables to the runtime environment with a temporary file and rename (`:28-55,67-117`). Owner route `governedPolloRouter.ts:311-325` accepts URL/token, not its optional internal environment path. The string-prefix path, ENOENT, concurrent overwrite and post-rename-error caveats are the same as the Topaz helper (`:58-64,91-112`). No worker or environment file accessed.

# `server/services/vaceWorkerHealthService.ts`

**READ: 76 lines, 2,520 bytes. Status REAL source health probe; live availability UNVERIFIED.** Checks syntactic connection setup and requests `/health`, requiring the exact protocol/model, ready state, GPU and model readiness (`:24-74`); status is worker-reported, not proof of generated video or protected-source fidelity. `CREATORVAULT_VACE_WORKER_TOKEN` at `:19` has an empty fallback, placeholder-shaped. The owner route calls it (`server/routers/governedPolloRouter.ts:328-330`); no probe or provider access was performed.

# `server/services/wanAnimateProofWorkerConnectionService.ts`

**READ: 94 lines, 5,027 bytes. Status REAL source configuration helper; runtime worker UNVERIFIED.** Validates HTTPS URL and token, saves to runtime environment and provides them internally (`:23-93`); `digitalOceanWanProofWorkerProvisioner.ts:130` is a caller. Syntactic `configured` is not evidence of worker health. The path prefix is not canonicalized; missing-file, concurrent-writer and post-rename-error caveats apply (`:53-86`). No environment file or provider accessed.

# `server/services/kingcamPerformerWorkerConnectionService.ts`

**READ: 116 lines, 5,378 bytes. Status REAL source configuration helper; worker availability UNVERIFIED.** Performs the analogous URL/token validation, atomic replacement, process update and internal runtime retrieval (`:23-115`); `digitalOceanKingcamPerformerWorkerProvisioner.ts:132` calls activation. The prefix-only path check, missing-file creation, concurrent lost updates and possible error after rename are source caveats (`:57-62,84-108`). No environment file or worker accessed.

# `server/services/digitalOceanVaceWorkerProvisioner.ts`

**READ: 176 lines, 7,374 bytes. Status REAL source resource-creation/deletion code; actual resources, price and outcomes UNVERIFIED.** Owner-only routes directly call H100 provision and named H200 destroy (`server/routers/governedPolloRouter.ts:175-190`). H100 path selects first existing SSH key, creates a fixed-region/size/image Droplet with generated worker token and cloud-init that downloads/builds a worker and schedules machine shutdown (`:67-96,106-149`). Source states a fixed hourly figure and a four-hour expiry but this is not a live quote or spend cap; it schedules shutdown rather than deleting the Droplet, and cloud-init failure may prevent that schedule. No deletion of the H100 is shown in this function, so shutting it down must not be presented as proven end of billing. Creation can succeed before the later connection update fails (`:114-138`), leaving resource cleanup requiring independent tracking. This route has no separate owner-confirmation input in the shown source; actual policy context is unverified.

The H200 deletion selects by a fixed name and sends DELETE (`:153-169`), without checking in this function that it is completed or the exact previously approved Droplet ID; this contradicts the `destroyCompleted` name as a guarantee and could affect a same-named resource if invoked. `workerUrlForPublicIp` checks only dotted numeric syntax (`:99-104`), not octet ranges or public-address classification, despite the test's wording. No GPU was created, stopped, deleted, or queried, no environment changed, and no expense occurred.
