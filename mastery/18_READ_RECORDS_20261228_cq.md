Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Body Cinema reliability and provider-activation test reads

# `server/services/bodyCinemaReliability.ts`

**READ: 97 lines, 3,255 bytes. Status REAL pure helper logic; runtime/persistence UNVERIFIED.** Normalizes provider job states and builds ready/in-flight query fragments with creator, image, prompt and render identity parameters (`:13-64`); `vaultxRouter.ts:88` uses the lookup and checkout helpers at `:2199-2263`. Package-specific keys are deterministic; completeness checks only two nonblank strings (`:66-80`), not provider validity or actual payment. The upload helper strips directory and unsafe characters, while the video selector accepts an extension and declared MIME (`:83-97`); `videoUploadRouter.ts:864-870` calls them, but these helpers alone do not inspect bytes or prove ownership or playback. Testing is recorded separately.

# `server/services/bodyCinemaReliability.test.ts`

**READ: 124 lines, 5,607 bytes. Status REAL pure test.** The 31 parameterized cases cover state normalization, reusable job identity, checkout idempotency/key validation, nonblank checkout fields, filename cleanup, and extension/MIME filtering (`:20-124`). All 31 passed in an isolated, network-blocked Node/Vitest environment; no provider, DB, real upload or payment was tested. The assertions do not demonstrate that the separately supplied query parameters are honored by the DB adapter; that remains a distinct integration concern.

# `server/services/bodyCinemaLifecycleBoundaries.test.ts`

**READ: 83 lines, 3,661 bytes. Status REAL static source-text test; not run in this batch.** Looks for candidate-lifecycle exclusions in project/media source, authenticated playback text, a Trailer Studio planning view and release-worker protections (`:8-82`). It examines strings, not runtime access control or media output; the requested source fixtures must be screened and safely staged before running. It cannot prove those boundaries are correctly enforced in all execution paths.

# `server/services/topazProductionActivationService.test.ts`

**READ: 25 lines, 1,061 bytes. Status REAL pure-assertion test source; not run pending full review of its imported service and dependencies.** Exercises replacement of one environment setting and malformed-key rejection (`:7-24`), not a real activation. Synthetic/placeholder-shaped `TOPAZ_API_KEY` and `POLLO_API_KEY` test values appear in `:10,12,16-18,22`; no real provider or file touched.

# `server/services/digitalOceanVaceAutomationService.test.ts`

**READ: 25 lines, 1,189 bytes. Status REAL pure-assertion test source; not run pending full import review.** Tests replacing one environment assignment while preserving unrelated fields and rejecting malformed tokens (`:7-24`), not DigitalOcean access. `DIGITALOCEAN_VACE_AUTOMATION_TOKEN` and `TOPAZ_API_KEY` occur as synthetic/placeholder-shaped test values at `:10,12,17-18,22`; values not copied into the record.

# `server/services/vaceWorkerConnectionService.test.ts`

**READ: 30 lines, 1,410 bytes. Status REAL pure-assertion test source; not run pending full import review.** Tests replacing worker URL/token settings and rejects a non-HTTPS URL and short token (`:7-29`). `CREATORVAULT_VACE_WORKER_TOKEN` and `POLLO_API_KEY` have synthetic/placeholder-shaped values at `:10,13,18,20,27`; names and locations only recorded, no worker contacted.

# `server/services/digitalOceanVaceProvisioningService.test.ts`

**READ: 17 lines, 1,445 bytes. Status REAL synthetic filter test source; not run pending import review.** Uses mock GPU sizes to expect one available single GPU with at least 48 GiB and a region (`:4-16`). The prices/regions are invented test inputs, not current prices or evidence of a provisioned server. No provider called.

# `server/services/digitalOceanVaceWorkerProvisioner.test.ts`

**READ: 24 lines, 1,476 bytes. Status REAL source test of generated bootstrap text, IPv4 and SSH-key selection; not run pending import review.** Assertions look for model, guarded worker, timed shutdown and key-selection requirements (`:4-23`); none demonstrates an actual machine, cost, shutdown or security. A synthetic worker-token input at `:6` is placeholder-shaped. The historical password comparison at `:12` is credential-shaped with unknown validity. That line was inadvertently displayed by the initial heuristic reader; it was not used or copied into this pack. The reader was tightened to mask literal containment comparisons and embedded assignments before further source reads; the earlier tool transcript cannot be treated as erased.
