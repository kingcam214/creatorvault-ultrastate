Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full-file records for all GPU worker source and configuration files

No worker, container, GPU, media URL, provider or production host was started or contacted. Source is not proof of deployment or real output.

# `workers/kingcam-performer/Dockerfile` — 2,079 bytes

**READ; REAL container recipe / UNVERIFIED build.** Builds CUDA/Python with Wan and MuseTalk, runs the local BF16 patch, installs dependencies and starts FastAPI as an unprivileged user (`:1-49`). Shallow upstream clones use no pinned commit (`:24,30`), so a future build may fetch different code; the patch then fails if expected text differs. The Docker `MUSE_MODEL_DIR` value (`:9`) differs from the server code's fallback which includes an additional `models` component (`app/main.py:24`); actual packaged model layout must be checked before claiming readiness.

# `workers/kingcam-performer/app/main.py` — 14,555 bytes

**READ; REAL worker implementation / UNVERIFIED real output.** Token-protected endpoints queue one in-process job and expose status/output (`:53-60,264-298`); source assets initially must be HTTPS on the allowed host and selected path prefixes (`:63-75`). The worker downloads and hashes identity/motion/voice, checks model and GPU, runs Wan then MuseTalk, checks readable vertical video, and labels completion as requiring five-gate review (`:164-246`). It stores source URLs and output paths in memory, and status hides only the output path (`:232-244,284-289`), so token holders can receive source URLs. Requests follow redirects by default but this function checks the initial URL, not a redirect destination (`:63-76`); exposure requires an actual redirect and reachable worker, neither tested. The lock and job history are process-local, not durable or necessarily global across multiple processes (`:54-55,264-280`), and no review-clear endpoint is shown. The declared negative prompt (`:41`) is not included in the constructed Wan command (`:190-205`); YAML has its own negative prompt. A readable vertical file is not proof of identity fidelity, consent, mouth sync or five-gate acceptance.

# `workers/kingcam-performer/app/patch_wan_bf16.py` — 627 bytes

**READ; REAL build-time patch / UNVERIFIED against upstream.** Reorders default BF16 selection before transformer creation, failing closed if the expected literal upstream sequence is absent (`:3-9`). Dockerfile executes it during image build; no build or upstream inspection occurred. The separately tracked WAN-proof copy has identical bytes but was opened individually.

# `workers/kingcam-performer/app/wan_animate_2_performer.yaml` — 2,475 bytes

**READ; REAL model configuration / UNVERIFIED readiness.** Specifies local model paths, transformer parameters, BF16, a 720×1280, 177-frame, 24-fps ten-step performer benchmark (`:1-72`). Its `clip_tokenizer` at `:14` is a local model path, not a credential value; it was classified in memory without printing the path. This differs intentionally from the smaller proof configuration. Parameters are intent, not a rendered or quality-approved video.

# `workers/kingcam-performer/requirements.txt` — 105 bytes

**READ; REAL dependency list / UNVERIFIED installation.** Pins FastAPI, Uvicorn, requests, Pydantic, Hugging Face hub and PyYAML (`:1-6`), installed by its Dockerfile. It does not pin the separately cloned upstream projects or their entire transitive environment. No install or network call was performed.

# `workers/vace/Dockerfile` — 1,639 bytes

**READ; REAL container recipe / UNVERIFIED build.** Defines CUDA/Python, pulls VACE and another upstream package, installs selected pinned numerical packages and worker requirements, copies app and starts as an unprivileged user (`:1-37`). Shallow Git clone and Git package references are not pinned to commits (`:20-22`); this recipe does not prove the model or image exists. No image was built.

# `workers/vace/app/main.py` — 15,872 bytes

**READ; REAL but HELD worker execution / UNVERIFIED prior benchmark.** Defines token-protected status/output endpoints and a lighting-only, five-second maximum source/preservation contract (`:19-95,150-158,302-342`). `VACE_EXECUTION_HELD` is hard-coded true (`:28-31`); POST checks it and returns 409 before enqueuing (`:316-325`). Even if called directly, execution raises after source clipping and before inference (`:203-236`), leaving the following inference/mux code unreachable in this revision. Comments report a black-output benchmark (`:141-146,227-235`), not independently verified here. The hypothetical downloader validates only HTTPS and a nonempty host (`:97-106`) and follows redirects by default; any SSRF/redirect consequence depends on an enabled lane, deployment and network, none established. Sample luminance checks (`:161-200`) are not quality or consent proof.

# `workers/vace/requirements.txt` — 77 bytes

**READ; REAL dependency list / UNVERIFIED installation.** Pins FastAPI, Uvicorn standard, Pydantic and requests (`:1-4`) for the VACE Docker image; it does not pin model or upstream Git revisions. No install was run.

# `workers/wan-proof/Dockerfile` — 1,508 bytes

**READ; REAL proof-worker container recipe / UNVERIFIED build.** Defines CUDA, Python and Torch, shallow-clones Wan, applies the local BF16 patch, installs worker requirements and runs as an unprivileged user (`:1-38`). The upstream clone is not commit-pinned (`:19`), and the image recipe does not prove model availability or a successful render.

# `workers/wan-proof/app/main.py` — 11,807 bytes

**READ; REAL proof-worker implementation / UNVERIFIED real output.** Token-protected endpoints execute one in-process controlled proof using fixed source URLs, hash downloads, check GPU/model and BF16 patch, run Wan, remove audio, and inspect container and three sampled luminance points (`:18-128,131-244`). Success is explicitly `completed_requires_visual_quality_review` (`:181-190`), not owner acceptance or an audio-enabled performer result. Initial HTTPS host check does not independently validate redirect targets (`:49-59`); risk depends on actual redirects and reachability, neither tested. Job state and lock are in memory and the source shows no review-clear endpoint (`:39-41,210-227`); restart/multiprocess behavior and prior output are unverified. Technical nonblack sampling is not identity or creative quality proof.

# `workers/wan-proof/app/patch_wan_bf16.py` — 627 bytes

**READ; REAL build-time patch / UNVERIFIED against upstream.** Separately opened byte-identical patch that reorders BF16 initialization and exits on unmatched source (`:1-9`); its Dockerfile runs it. It is not a test of the worker or GPU.

# `workers/wan-proof/app/wan_animate_2_proof.yaml` — 2,490 bytes

**READ; REAL proof-model configuration / UNVERIFIED readiness.** Uses local Wan checkpoints, BF16 and a 480×640, 121-frame, 24-fps ten-step proof configuration (`:1-72`), unlike the performer settings. The masked `clip_tokenizer` line `:14` was classified as a local model path in memory, not a credential value. The configuration does not prove a render.

# `workers/wan-proof/requirements.txt` — 91 bytes

**READ; REAL dependency list / UNVERIFIED installation.** Pins FastAPI, Uvicorn, requests, Pydantic and Hugging Face hub (`:1-5`), omitting the performer's PyYAML requirement. Upstream source and model state are not established by these pins.

**Connections:** performer provisioner and service are `server/services/digitalOceanKingcamPerformerWorkerProvisioner.ts` and `server/services/kingcamFullBodyPerformerService.ts`; WAN proof has its own provisioner/connection service; VACE has worker contract, connection/health and provisioner plus `server/services/governedPolloService.ts`. These references and repository declarations do not establish that any external worker currently exists.
