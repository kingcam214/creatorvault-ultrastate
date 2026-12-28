Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of Wan proof, media session, creator safety and clone worker helpers

# `server/services/wanAnimate2ProofService.ts`

**READ: 89 lines, 4,873 bytes. Status REAL source worker/provider/storage/DB orchestration; output and availability UNVERIFIED.** Owner-facing `governedPolloRouter.ts:75-77` uses worker probe, launch, status and output collection. The collector requires a completed/review state and worker-reported hash/visual metadata, downloads the result, checks its SHA-256, stores it, and inserts a `review_pending` media asset (`:26-87`). It loads the full response into memory before applying its 1.5-billion-byte limit (`:75-81`), and storage occurs before DB insert, so insert failure may leave a stored orphan (`:85-87`). Worker-reported visual proof is not owner acceptance. `DATABASE_URL` fallback at `:6` is credential-shaped or of unknown validity; value was withheld and not used. No worker, provider, storage or DB accessed.

# `server/services/mediaSession.ts`

**READ: 42 lines, 1,248 bytes. Status REAL schema/types, not a media processor.** Defines Zod scene shot, Johanny media-session and job-type shapes (`:3-42`); `server/routers/mediaPipeline.ts:7` imports the session schema. Assignment/approval/status fields do not themselves save media or render a job.

# `server/services/services/mediaSession.ts`

**READ: 42 lines, 1,248 bytes. Status UNVERIFIED duplicate schema, not a media processor.** Its Git blob is byte-identical to `server/services/mediaSession.ts`; it defines the same shots, session and job enums (`:3-42`). The observed router imports the non-nested path; independent runtime use of this nested copy remains unverified. Duplication is not permission to delete.

# `server/services/culturalVoiceService.ts`

**READ: 39 lines, 1,451 bytes. Status REAL LLM calls with SIMULATED numerical cultural-fit score; provider result UNVERIFIED.** The presentation router imports generation/detection (`server/routers/presentationEmpireRouter.ts:26`); this service calls OpenAI for copy, fit analysis and detection (`:4-38`). `analyzeCulturalFit` always returns score 7 (`:18-27`) regardless of the model's analysis, so the number is not the requested measured score. No provider called.

# `server/services/services/culturalVoiceService.ts`

**READ: 39 lines, 1,451 bytes. Status UNVERIFIED duplicate LLM service; fixed score SIMULATED.** Byte-identical to the preceding path, including fixed score at `:27`; the observed presentation import points to the non-nested path. No provider or output verified, and no deletion inference.

# `server/services/contentProtection.ts`

**READ: 55 lines, 1,463 bytes. Status SIMULATED protection service; reachability UNVERIFIED.** Despite the header promising watermark, screenshot, geography and DMCA protection (`:1-3`), enable/update simply return success, settings are hardcoded, and IP check always returns false (`:18-54`). These functions do not persist, watermark, prevent screenshots or block addresses. A separate router has a similar name, but no import connecting it to this helper was found in the checked router/service paths; do not conflate them or claim live exposure from this source alone.

# `server/services/services/contentProtection.ts`

**READ: 55 lines, 1,463 bytes. Status SIMULATED duplicate; runtime connection UNVERIFIED.** Same Git blob as the non-nested content-protection helper; returns success and permissive IP response rather than implementing protection (`:18-54`). No proof that either file is in the live path.

# `server/services/safetyFeatures.ts`

**READ: 70 lines, 1,821 bytes. Status SIMULATED safety helper; reachability UNVERIFIED.** Reports a random incident ID, returns success for user/IP blocks, panic and resolution, and returns no incidents without persisting changes (`:24-69`). Thus its header and method names do not demonstrate that a creator is protected, hidden or that an incident was recorded. Similar-named router existence does not establish a connection to this service.

# `server/services/services/safetyFeatures.ts`

**READ: 70 lines, 1,821 bytes. Status SIMULATED duplicate; runtime connection UNVERIFIED.** Byte-identical to `server/services/safetyFeatures.ts`; its report/block/panic/resolve methods are acknowledgements, not implemented controls (`:24-69`). Do not delete based on duplication alone.

# `server/services/services/adultVerification.ts`

**READ: 58 lines, 1,620 bytes. Status SIMULATED duplicate verification helper; independent runtime use UNVERIFIED.** It returns submission, approval and rejection acknowledgements, a fixed pending/false state and an empty pending list without saving or contacting any verifier (`:21-58`). The non-nested `server/services/adultVerification.ts` has the same blob, and the router imports that non-nested path (`server/routers/adultVerification.ts:8`). This file does not prove actual ID review, age or consent verification, or any effect on creator attestation.

# `server/services/cloneTrainingLab.ts`

**READ: 62 lines, 2,209 bytes. Status REAL directory/statistics helper, not the advertised full orchestration; runtime UNVERIFIED.** The clone-training router imports it (`server/routers/cloneTrainingLabRouter.ts:12`). It creates local storage directories if called (`:9-25`) and queries five DB aggregates (`:28-61`); it does not implement the header's extract/score/dataset/train/evaluate/promote sequence (`:1-4`). SQL and deployed schema compatibility need a separate integration check. It was not imported or executed and no directory or database was touched.

# `server/services/personaContinuityWorker.ts`

**READ: 71 lines, 2,323 bytes. Status REAL source polling scheduler, enabled only by two environment settings; provider and runtime UNVERIFIED.** Imported by `server/_core/index.ts:33`; it selects up to four authorized pending/generating chains with expired/no lease and due processing time, calls `processVideoChain`, and reschedules every five seconds (`:7-70`). It requires both explicit autorun settings (`:8-12`), not proof that a chain renders or that a provider is funded. Source catches/logs bounded errors (`:46-53`), and process-level synchronization is not established here. This worker was not started.
