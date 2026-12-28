Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of six media and seed-generation scripts

Each item is **READ**; status describes the source, not a live result. No script was run.

# `scripts/create-vaultx-homepage-audio.py` — 1,273 bytes

**REAL local asset generator, use UNVERIFIED.** Synthesizes a nine-second stereo WAV from trigonometric tones under `public/audio` (`:6-33`). It overwrites that output if run; it has no provider, gate or evidence that a homepage plays it. The asset is separate from actual creator uploads and payment.

# `scripts/cvVideo026LocalProofServer.ts` — 4,968 bytes

**REAL local proof harness; live functionality UNVERIFIED.** Requires test mode, explicit local-proof mode, loopback host, valid port and a `/tmp` storage prefix (`:23-52`), and can create an ephemeral TLS certificate after stricter fixture-root checks (`:55-105`). It mounts authentication, upload, media, workspace, trailer and audio routers with Vite (`:109-143`). Source demonstrates the test harness's intended wiring, not a production journey. Server start and any database access were forbidden and not attempted.

# `scripts/generate-top5-activation-sprint-seed.mjs` — 7,731 bytes

**REAL SQL-file generator; input and application UNVERIFIED.** Reads selected-creator JSON, requires exactly five distinct ranks, renders a SQL upsert and writes a migration-path file (`:5-35,178-193`). It derives `ledger_confirmed` from supplied transaction/revenue fields (`:95-99`) and emits source/evidence labels, but trusts supplied JSON rather than querying the ledger. Active MRR and balances are hard-coded zero (`:159-165`) and are among update columns (`:178-190`), so executing generated SQL can overwrite corresponding stored snapshot fields; source generation alone does not write to a database. This explains a mechanism behind the seed concern in [prior records](./18_READ_RECORDS_20261228_ho.md).

# `scripts/generate_vaultx_native_ai_trailer_clip.ts` — 3,252 bytes

**REAL provider-invoking one-off; actual run UNVERIFIED.** Requires `POLLO_API_KEY`, calls `generateKingCamVideo` for a short VaultX trailer, downloads the result and saves latest/timestamped media and metadata in the client uploads tree (`:7-13,25-53,56-82`). Source labels it production-provider native (`:59-60`), but that is a declaration, not proof a generation occurred or met rights/cost controls. It was not run.

# `scripts/governed-trailer-generation.ts` — 3,237 bytes

**REAL rendering script with SIMULATED governance assertions; execution UNVERIFIED.** Defines three styles from one hard-coded video URL and requires a governed-mode environment flag (`:5-55,63-69`), starts/polls trailer-engine jobs (`:73-104`). It imports `assertGovernedPolloExecution` and `deductPolloCredits` but does not call either (`:1-2,66-82`); the script itself explicitly says the claimed spend authorization is simulated/logged (`:76-80`). `main().catch(console.error)` does not explicitly set a nonzero exit code (`:107`), and polling has no timeout (`:87-97`). A log saying authorized is not evidence of an actual authorization or deduction. No rendering was attempted.

# `scripts/kingcam_ai_native_smoke.ts` — 2,708 bytes

**REAL provider smoke script; production result UNVERIFIED.** Default `env` mode reports whether Replicate and Pollo variables exist, not whether they work (`:20-40`). Explicit image/video modes call provider-backed KingCam services and print truncated source URL representations (`:43-80`); these are not safe offline tests and were not run. Configured flags are not proof of creator output, consent, payment or public availability.
