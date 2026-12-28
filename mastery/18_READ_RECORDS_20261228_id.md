Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of workflow permission, quality governor and regression launchers

All six items are **READ, REAL tracked scripts/tests; actual deployment or historical execution UNVERIFIED**. No launcher or remote GitHub write probe was run.

# `scripts/githubWorkflowPermissionPreflight.ts` — 6,379 bytes

Parses clean GitHub CLI stdout and exact base64, distinguishes diagnostics and permission denials, then GETs the main workflow and attempts an intentionally wrong-SHA PUT to the contents endpoint; only an exact 409 is interpreted as permission verified (`:49-122,154-204`). This is a write-method request even though intended not to create a commit. The current audit authorizes read-only GitHub except its explicit audit-branch pushes, so this remote probe was not run. Exact stderr matching can fail if GitHub's wording, format or CLI behavior changes; it is permission evidence only, not proof of deployment or checks.

# `scripts/githubWorkflowPermissionPreflight.test.ts` — 5,231 bytes

Tests parsing, noise, base64, denied permissions, exact conflict and failure handling using an injected synthetic executor (`:15-176`). Despite a test title referring to a real endpoint (`:151`), it calls the injected fake (`:153-156`). In a socket-blocked isolated copy all 18 tests passed, exit zero ([evidence](./20_OFFLINE_CHECKS_20261228_z.md)); that does not verify actual permissions.

# `scripts/quality-governor.mjs` — 9,358 bytes

Static local repository checker for Telegram outbound firewall import order, approval/quality source markers, brand and messaging-law words, touchpoint patterns, visual-gate presence, package scripts and dry-run proof text (`:16-209`). Its result names some checks `approvalStateEnforced` and `qualityGateEnforced` (`:217-233`), but the implementation predominantly uses string/regex presence and file counts, not proof every sender executes the guard or any message was delivered (`:33-168`). This is a similar evidence/claim gap to the historical quality-engine reports in [the learning bridge](./101_QUALITY_LEARNING_BRIDGE_20261228.md). Not run here.

# `scripts/run-body-cinema-phase-a-tests.sh` — 5,157 bytes

Creates a private temporary MariaDB data directory/socket and storage fixtures, obtains local or portable database binaries, generates fresh test-only credentials and executes lifecycle Vitest suites (`:1-80`); cleanup terminates the fixture and deletes bounded temp paths (`:19-39`). This audit forbids all database access, so it was not run. Masked `:65` is generated `password`, `:67` generated `jwt_secret`, `:68` derives `url` using environment references, and `:73` supplies dynamically derived test `JWT_SECRET`; values were not printed, copied or used. Fixture success would not demonstrate a production journey.

# `scripts/run-consolidation-regressions.sh` — 4,580 bytes

Unsets named provider credentials and uses either specifically named local test database URLs or creates a private socket-only MariaDB fixture, then runs payout, persona, video-studio and consolidated-release suites (`:7-63`). Cleanup stops the test daemon and removes the bounded fixture (`:11-20`). Not run because even a local disposable database is forbidden in this audit. Masked `:58` is a static boundary status message, not a stored provider credential; no value was copied.

# `scripts/run-historical-security-release-checks.sh` — 1,001 bytes

Archives a pinned security baseline into a temporary directory, links dependencies and runs historical security/workflow tests plus type/shell checks (`:4-20`). It is not a deployment, but it extracts an archive to disk and follows linked dependencies; this audit did not run it under the no-archive-extraction/no-follow-symlinks boundary. A historical test PASS would only apply to that baseline and test scope.
