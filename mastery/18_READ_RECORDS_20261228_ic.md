Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of Body Cinema schema gates and security release policies

All items are **READ, REAL source/tests; production state UNVERIFIED**. Database operations and releases were not executed. Isolated mocked test results are [here](./20_OFFLINE_CHECKS_20261228_y.md).

# `scripts/bodyCinemaPhaseAMigration.ts` — 41,466 bytes

Defines exact SQL/journal hashes for lifecycle migration 0026 and scoped-key migration 0027 (`:17-40`) and expected lifecycle columns/indexes and creation-project/media/trailer prerequisites (`:72-388`). A bounded expression lexer permits only vetted representations of generated `plan_scope` (`:440-482`), and metadata checks enforce exact columns, order, index and selected JSON validity (`:662-833`). The mutating helper requires a backup callback, verifies 0024/0025 first, takes an advisory lock, applies only pinned DDL, records completion and handles limited interrupted-DDL recovery (`:932-1002,1069-1214`). Its row fingerprint and negative-timestamp preservation intent protect the recorded historical lifecycle fields around 0027 (`:1004-1067,1099-1115`), though DDL itself implicitly commits (`:979-988`) and the advisory lock does not control arbitrary DDL writers. The separate read-only inspector requires both 0026/0027 already recorded, scoped schema and preservation intent (`:1216-1268`); it checks a point-in-time database state, not customer rendering. `scripts/consolidatedReleaseRunner.ts:1737-1744` calls that inspector rather than this module's writer on the routine path. Historical tests or source statements do not prove deployed state.

# `scripts/bodyCinemaPhaseAMigration.test.ts` — 43,084 bytes

Contains extensive expression-equivalence/mutation tests (`:20-111`) and database fixture tests covering backup, idempotence, conflicting metadata, historical-row preservation, generated-key behavior, interrupted DDL, drift and concurrency (`:150-898`). The suite calls `nativeFixtureDatabaseUrl()` at module load (`:113-150`) and globally calls a DB-reset hook (`:317-319`), even for the ostensibly pure expression tests; running it as written requires database access, which is forbidden here. It was not run. The three masked containment assertions at `:612-614` are source-test literals; their values were not copied. A test fixture claim about observed production metadata (`:20`) is historical attribution, not independently established current production evidence.

# `scripts/readonlySchemaGate.test.ts` — 4,392 bytes

Mocks both MySQL connection and consolidated migration inspection, refuses fake non-SELECT SQL, and tests missing 0026, missing 0027 and missing lifecycle table with lock release (`:4-53`). Three tests passed in a socket-blocked sandbox; the fake connection makes these source-level behavioral tests, not database or deployed-schema proof ([result](./20_OFFLINE_CHECKS_20261228_y.md)).

# `scripts/routineReleasePolicy.test.ts` — 6,403 bytes

Creates a temporary synthetic Git history to test successive, batched and merge commits, path fences, sensitive side branches, rejected force pushes and stale ancestry (`:11-81`). A separate pure assertion checks matching live/disk release stamp and verified state (`:83-92`). It imports the actual policy and supervisor controller, and cloning the full source tree as this suite expects would also copy material outside the current narrow fixture; the suite was not run. Source assertions are neither a real release nor evidence of account branch-protection settings.

# `scripts/securityReleasePolicy.ts` — 13,746 bytes

Defines the historical one-time security-release exact parent/path controls (`:3-80,111-157`), private secret-file and environment-source checks (`:158-236`), runtime profile validation (`:237-297`), failure-stop state rules and a supervised release command (`:314-395`), plus the ordered key-rotation state machine (`:397-446`). This one-time rotation policy is distinct from the later non-rotating consolidated release path; do not infer a fresh rotation from its existence. `record` returns `INVALID_METADATA` for non-object, null or array input (`:94-99`), but the controller uses it at multiple call sites, so the historical supervisor error is not a uniquely identified root cause. A fixed exact-parent guard (`:123-147`) is historical policy and should not be confused with the broader routine successor policy in `scripts/consolidatedReleasePolicy.ts:129-189`.
