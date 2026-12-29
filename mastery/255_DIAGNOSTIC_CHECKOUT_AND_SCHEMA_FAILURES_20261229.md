Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-29 UTC | Purpose: Three complete historical failed-run metadata and available log reads with causal limits

# Three distinct failed workflow runs

For each, the full redacted run metadata and the complete attempt-1 job and system logs were opened. These are historical GitHub records, not current production checks. A failed job can have performed actions before failing; a build or test pass is not proof of an owner-observed result. No live system or provider was accessed for this audit.

## Read-only diagnostic itself stopped: [run 50807183088](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/50807183088)

Workflow `.github/workflows/diag-disk-readonly.yml`, branch `diag/disk-readonly`, head `cb6a499d1992044fbcc3b6e35eaec92bd2c14138`, created 2026-12-21 13:06:17 UTC, run 9, attempt 1, job `156795811582`. The complete job log has 57 lines and its system log 7. Step 2, “Read the failed deploy journal (read-only),” failed. The job redirected diagnostics to a temporary runner file, and subsequently created [issue 40](https://github.com/kingcam214/creatorvault-ultrastate/issues/40), whose newest transaction folder section is empty ([issue record](./209_GITHUB_DIAGNOSTIC_ISSUES_20261228.md)).

Its command was `sudo -n bash -c 'T=$(ls -dt /root/creatorvault/.cv-transactions/*/ 2>/dev/null | head -1); echo "$T"; [ -n "$T" ] && ls -la "$T"'`. In the outer shell's `-e` execution, an empty match causing the final conditional to return nonzero is a plausible reason the step stopped; the redirected output does not provide an explicit exception proving it. The run wrote a temp file and posted an issue, so it is inaccurate to describe the whole workflow as side-effect-free. The diagnostic failure does not establish the underlying release failure.

## Checkout could not clean the runner workspace: [run 37156489930](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/37156489930)

Main head `cb624c55029c3b43a700ab147905c8ae8ac8162b`, workflow `.github/workflows/deploy.yml`, created 2026-10-03 21:52:10 UTC, run 1103, attempt 1, job `111300816458`; full job log 605 lines and system log 7 lines. Step 2, “Checkout repo,” failed. `git clean -ffdx` reported `Permission denied` for many `dist/` files while removing `node_modules/`; checkout warned it would recreate the repository. The deletion/recreation sequence then produced `fatal: --local can only be used inside a git repository`, `fatal: not a git repository`, and Git exit 128. The log proves the permission failures and workspace actions, not the files' exact ownership or production-data loss. A later October 4 workflow explicitly restored ownership of the disposable build workspace before checkout and progressed beyond this point; that does not establish that all later releases succeeded.

## Approved additive schema was not established as already applied: [run 37179754199](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/37179754199)

Main head `291d23f6e653a54dcf9a49a70ad2434a2b54115e`, workflow `.github/workflows/deploy.yml`, created 2026-10-04 05:23:39 UTC, run 1105, attempt 1, job `111369742703`; full job log 1,176 lines and system log 7 lines. Historical tests, complete `pnpm check`, client/server builds and artifact sealing passed. At 05:29:43 UTC step 18, “Verify existing approved additive schema and deploy without rotating sessions,” returned `{"result":"FAIL","code":"CONSOLIDATED_ADDITIVE_SCHEMA_NOT_ALREADY_APPLIED","phase":"migrating"}`.

The [historical runner, lines 1145–1163](https://github.com/kingcam214/creatorvault-ultrastate/blob/291d23f6e653a54dcf9a49a70ad2434a2b54115e/scripts/consolidatedReleaseRunner.ts#L1145-L1163), requires zero pending migrations, equal expected and already-applied counts, and every approved migration in the applied list before table verification. Its own comment says this successor inspects, rather than applies, those approved migrations. The run does not identify which condition failed, the precise database state, prior side effects, or the state today; do not extend that version-specific behavior to every other release runner.

# Learning

A diagnostics script's shell behavior, workspace permissions at checkout, and a migration-state guard caused different stoppages. Earlier passing tests and builds did not guarantee a completed deployment, and a failing workflow is not automatically harmless. See [other October and December failure records](./248_OCTOBER_PHASE_A_SCOPE_ROOT_AND_DISK_FAILURES_20261229.md) for additional distinct causes. No corrective action is authorized by this record.
