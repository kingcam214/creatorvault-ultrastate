Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-29 UTC | Purpose: Three complete October release-run readings and their distinct failure boundaries

# Three releases that built but did not finish

For each run below, the complete GitHub run metadata, the one job’s full available attempt-1 log and its seven-line system log were opened in redacted chunks. These are records of actions taken in 2026, not checks of today's server or database. Earlier passing tests and builds do not establish a working release, real payment, real creator render, or owner acceptance. No deployment or database was accessed for this audit.

## Artifact ownership guard: [run 37153216519](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/37153216519)

Main commit `f440fc58b39e2aca0aca89812a0a89322af4dd81`, workflow `.github/workflows/deploy.yml`, run 1100, attempt 1, job `111291181075`, created 2026-10-03 20:54:35 UTC. Its complete job log contains 1,116 lines. The historical runner checked out main, installed dependencies, ran security and consolidation tests, a whole-project `pnpm check` (`tsc --noEmit`), and built client and server. It then prepared and stamped an artifact in the runner workspace. Its regression suite included a private disposable MariaDB fixture and synthetic media/provider integration; those tests do not prove the real product flow worked.

At 21:00:02 UTC step 17, “Apply reviewed additive migrations and deploy without rotating sessions,” returned `{"result":"FAIL","code":"CONSOLIDATED_ARTIFACT_OWNERSHIP_INVALID","phase":"preflight"}`. At this exact commit, [the artifact walker](https://github.com/kingcam214/creatorvault-ultrastate/blob/f440fc58b39e2aca0aca89812a0a89322af4dd81/scripts/consolidatedReleaseRunner.ts#L805-L825) requires each inspected entry to have root user and group ownership and, for a nondirectory, exactly one hard link. The log does not identify the rejected entry or which condition failed; it is not proof of the actual file's owner, nor of production deployment or database changes. Checkout did remove `dist/` and `node_modules/` from its runner workspace before rebuilding, and the artifact-preparation step wrote there.

## Artifact content guard: [run 37155210285](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/37155210285)

Main commit `186a840a08567e937af7b908173133fc66c1d3af`, same workflow, run 1101, attempt 1, job `111297089458`, created 2026-10-03 21:28:15 UTC. Its complete job log has 1,120 lines. Tests, full type check, and client/server builds passed. At 21:33:11 UTC step 16, “Stamp and validate guarded consolidated artifact,” failed with `Error: UNSAFE_BUILD_METADATA_CONTENT` in the temporary artifact walker. The walker rejects components including `.env`, `node_modules`, `uploads`, and `logs`, and key/certificate-like extensions; the output does not name the offending path. It stopped during the walk, before the later ownership/permission sealing loop and before invoking the deployment controller. Preparation and stamping had already written to the temporary build artifact.

The following run added hash-checked exceptions for baseline static homepage assets and passed the sealing step, but the unidentified rejected path prevents claiming that exception was the proven cause of this failure.

## Dialect recognition at migration phase: [run 37155890155](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/37155890155)

Main commit `5a6e4b42f628656b2aa5436174ed15e21cf1af0b`, same workflow, run 1102, attempt 1, job `111299067663`, created 2026-10-03 21:39:52 UTC. Its complete job log has 1,133 lines. Prior tests, whole-project type check, server/client builds and the temporary artifact ownership seal passed. At 21:45:28 UTC step 17, “Apply reviewed additive migrations and deploy without rotating sessions,” returned `{"result":"FAIL","code":"UNSUPPORTED_DIALECT","phase":"migrating"}`.

At this historical commit [serverInfo](https://github.com/kingcam214/creatorvault-ultrastate/blob/5a6e4b42f628656b2aa5436174ed15e21cf1af0b/scripts/consolidatedMigrations.ts#L1304-L1318) queries the server version and comment and emits that error if it receives other than one row, cannot read both text fields, or its dialect recognizer returns null. The [recognizer](https://github.com/kingcam214/creatorvault-ultrastate/blob/5a6e4b42f628656b2aa5436174ed15e21cf1af0b/scripts/consolidatedMigrations.ts#L868-L881) recognizes MariaDB by name, rejects several other named products, and otherwise requires `mysql` in the combined identity text. The log does not show the actual version/comment or the specific failing condition. It does not establish database state, an incompatible actual database, or whether any database changes occurred.

# Learning

These three failures were different: an ownership/link preflight, an artifact-content walk, and migration dialect recognition. A green build, targeted tests, or an artifact seal was not a release proof. Exact underlying offending files or database identity were not logged; do not fill those gaps by guesswork. Controls or changes are NOT AUTHORIZED by this historical record. See [checkout and already-applied-schema failures](./255_DIAGNOSTIC_CHECKOUT_AND_SCHEMA_FAILURES_20261229.md) for subsequent distinct failure modes.
