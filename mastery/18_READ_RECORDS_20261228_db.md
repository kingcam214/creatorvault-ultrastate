Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of Body Cinema gate tests, source-trace tests and shared contracts

# `server/services/bodyCinemaAttestationForgeryGuard.test.ts`

**READ: 57 lines, 3,223 bytes. Status REAL static test; complete forgery prevention UNVERIFIED.** Recursively scans selected code roots and top-level source-like files, exempts the attestation store and pins two legacy writers by SHA-256, and checks their fixed SQL keys (`:6-49`). Negative examples test new table mentions, reserved prefix mentions, and changes to a pinned writer (`:50-56`). The literal/regex scan of listed roots and extensions (`:12-18,26-43`) does not establish coverage of dynamic table or prefix construction, excluded file types or paths, external writers, or deployed database privileges. The test was not run during this read: a full-tree copy risks staging unredacted sensitive source; safe alternatives require additional review.

# `server/services/bodyCinemaAttestationGate.test.ts`

**READ: 101 lines, 8,441 bytes. Status REAL mocked and source-text tests; deployed gate UNVERIFIED.** Mocks the renderer, source capture and attestation service (`:5-19`); asserts resolution/check ordering, denial, snapshot lifetime and classification (`:25-76`). Static string ordering checks the identified Body Cinema sinks and source-hash propagation, not unrelated rendering paths (`:77-100`). This cannot prove current database state, creator consent, every possible dynamically reached sink, or a real render. Some checked source files contain sensitive-looking defaults and must be screened or safely masked before staging; test execution requires that and a socket-denied harness.

# `server/services/bodyCinemaHdBlueprint.test.ts`

**READ: 168 lines, 5,380 bytes. Status REAL synthetic unit tests; creative result UNVERIFIED.** Builds a synthetic frozen source map and rights snapshot (`:7-108`), checks a separate HD recipe, rejects short/repeated/out-of-bounds or excluded edits and unready/unknown plans, and rejects plan-only rights as HD execution authorization (`:109-167`). Synthetic pose measures and hashes are explicitly test data (`:54-57`), not evidence about a creator video. Blueprint implementation transitively imports a database-backed service; execution requires safe mocked isolation and import review first.

# `server/services/bodyCinemaSourceTrace.test.ts`

**READ: 105 lines, 6,037 bytes. Status REAL synthetic test; real creator-media outcome UNVERIFIED.** Generates a one-second local synthetic FFmpeg clip (`:21-27`), mocks the source fetch and Remotion renderer, and checks source hashing/read-only unlinked snapshot (`:28-60`). Other cases exercise a temporary local HTTP source server, ranges, cleanup, low space/empty/oversize input and insecure URL rejection (`:63-104`). The stubs fall through to the original fetch for other URLs (`:34-41`), and cases start a local listener; the present all-sockets-denied harness cannot run the full suite unchanged. No actual footage or network was used.

# `server/services/bodyCinemaSourceTrace.native.test.ts`

**READ: 89 lines, 5,698 bytes. Status REAL opt-in synthetic native test; native output and real creator result UNVERIFIED.** The first case is skipped unless `CV_BODY_TRACE_NATIVE=1`, makes a synthetic FFmpeg clip, mocks external source fetch and runs actual Remotion (`:16-44`). The second additionally requires `CV_BODY_TRACE_NATIVE_GENERIC_ISOLATED=1`, uses hardcoded `/root/uploads` and `/tmp/vaultx-render`, polls the generic renderer, and deletes its created paths (`:46-87`). It is not safe to enable in the present shared sandbox without proving isolated paths/imports and listener behavior. No native render was run.

# `shared/bodyCinemaHd.ts`

**READ: 144 lines, 4,878 bytes. Status REAL shared validation contracts; actual execution UNVERIFIED.** Defines HD grades, segments, bounded non-overlap and exact duration, three supported dimensions, job/candidate metadata and prepare/execute requests (`:3-144`). Execution authorization explicitly asserts watched selected ranges, full head/chin, private review, no publication, zero external cost and no independent verification (`:125-144`); this is a required user assertion, not a measurement or independently verified consent. The schema validates declared inputs and outputs only, not the real media or provider execution. Its separate HD dimensions can involve scaling, unlike the older Crown Reveal plan's explicit no-upscale declaration in `shared/bodyCinemaCandidateLifecycle.ts:115`; the lanes have different contracts rather than proof of identical output behavior.

# `shared/bodyCinemaCandidateLifecycle.ts`

**READ: 378 lines, 13,496 bytes. Status REAL shared lifecycle schemas; stored records and creator outcomes UNVERIFIED.** Defines lifecycle states, creator self-asserted rights, source and candidate hashes, treatment, review, decisions and planning-only handoff (`:9-306`). The separate body-directed v2 rights/analysis/frozen plan records explicitly restrict that lane to source analysis and planning, with null candidate and handoff (`:308-378`). Creator attestation is labeled not independently verified (`:34-60,312-323`); a recorded accept flag is not proof the owner actually watched an output. Actual enforcement and persistence reside in service/router code, not these shapes alone.

# `shared/bodyCinemaBodyDirection.ts`

**READ: 700 lines, 59,557 bytes. Status REAL provider-free registry and schema validation; actual visual quality UNVERIFIED.** Defines nine focus families, named editorial treatments and look identities, plus source-preservation guardrails (`:3-119`). It accepts sampled pose/creator-mark evidence, bounded crops, visibility provenance, source duration and optional embedded crop proofs (`:121-414`). The frozen plan schema validates source identity, selected range/provenance, required regions, exact permitted crops, exclusions and specific ordered patterns (`:416-686`); lookup helpers return registry entries (`:690-700`). It explicitly distinguishes creator-confirmed detail and measured landmarks from unmeasured anatomy, clothing, motion or context (`:54-59,165-175,273-294`), and labels its output planning-only (`:474-493,556-560`). Schemas do not independently verify that supplied observations correspond to real footage or that a candidate was produced.
