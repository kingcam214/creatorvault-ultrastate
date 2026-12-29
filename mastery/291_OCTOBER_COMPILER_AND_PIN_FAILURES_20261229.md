Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-29 UTC | Purpose: Complete reads of three October deployment runs and their causal sequence

# Three adjacent failures, 2026-10-03

Full redacted run metadata, every available attempt's job inventory, both archive entries and every log line were opened for each run. The workflow was `Deploy to CreatorVault VPS`, ID 263120976, main-push event, one attempt each, with the self-hosted `creatorvault-production` runner. The source lines below refer to `0_deploy.txt` in the linked run; the seven-line `deploy/system.txt` confirms the job was picked up. No job was rerun during this audit.

## Run 1088 — security compiler ran out of JavaScript heap

[37121307331](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/37121307331), commit `0d15c7d66d80c88fa446b3725833de25d0edd750`, failed job 111197806735 step 8, `Strict security type check`. At 11:58 UTC, `pnpm check:security` invoked `scripts/check-security-types.ts` (lines 373–384); garbage collection reported about 981 MB in use and Node printed `FATAL ERROR: Ineffective mark-compacts near heap limit Allocation failed - JavaScript heap out of memory` (389–396), then exit 134 (411–412). It did not yield a completed security type-check result. The preceding security suite reported 48 tests passing (368–369). No build or release step appears after the failure.

Before that failure the runner's checkout reported a modified `client/public/release.json` in its workspace (50–51), then `git clean -ffdx` removed workspace `dist/` and `node_modules/`, and `git reset --hard HEAD` ran (56–61). The log does not establish the previous contents or whether the modification was valuable; these are runner-workspace actions, not proof that the live application tree was removed. Dependency installation followed and reported ignored build scripts for core-js, esbuild and sharp (168–182, 323–325).

## Run 1089 — hard-coded previous-commit guard blocked the next push

[37123029056](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/37123029056), commit `966bb94f361cf87cd13d0aef5816be4c6fe59706`, failed job 111202737820 step 3, `Verify direct production-baseline child`, exit 1 (104–134). Its script set baseline `46d3021a1bd09222a61ff1390c9cfe8f82d06422` and required the push's `CREATORVAULT_RELEASE_BEFORE` to equal it before checking the head's parent (106–112). The redacted environment was checked nonliterally: the before value matched the immediate parent `0d15c7d66d80c88fa446b3725833de25d0edd750`, not the required `46d3021…` (environment line 132); the metadata confirms a main push. The first two conditions in the displayed script were main-ref and push-event checks. Thus the hard-coded before comparison could not pass for this push. Independently, local Git confirms `966bb94`'s parent was `0d15c7d`, not `46d3021`, so the subsequent parent test also could not pass if reached. The shell gave no named predicate error; exit 1 is the actual logged error. This is a guard tied to an earlier baseline, not evidence that the memory change was deployed.

Before the guard, checkout ran `git clean -ffdx`, removed the runner-workspace `node_modules/`, and reset the workspace (55–59); install, build and release were not reached.

## Run 1090 — security check passed but whole-project compiler ran out of heap

[37123428015](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/37123428015), commit `695d03386191ae065618ff56091abae8d8d3c83a`, failed job 111203876745 step 10, `Mandatory whole-project type check`. Checkout and the revised direct-parent gate ran, followed by dependency installation. Security tests reported 48 passing (348–349); the security-only type check reported zero diagnostics in 12 owned files and 43 dependency diagnostics, explicitly saying it did not replace the whole-project compiler (357–368). Its redacted environment was checked nonliterally and specifies a 1,536 MiB maximum heap for that targeted check (line 361). The release suite then reported 559 passing, and the workflow preflight suite 18 passing (384–403).

`pnpm check` invoked `tsc --noEmit` (404–415). Node then reported garbage collection around 980–982 MB and the same `JavaScript heap out of memory` fatal error (418–426), aborted and exited 134 (441–443). The actual configured limit for this whole-project invocation is not exposed by these log excerpts, so do not infer it from the targeted check. Build and release did not run. Checkout used a clean/reset in the runner workspace (55–58), but unlike the previous run the log does not report a removed directory.

## Understanding and limits

These runs illustrate three different successive obstacles: a memory crash, a baseline-pinned guard preventing the next corrective commit from reaching its checks, and a second memory crash in a different compiler stage after the guard was revised. Passing the focused security tests did not prove the complete project built or that production changed. The logs establish historical runner actions and failures only; they do not establish current memory capacity, server health, deployment state or any live product flow.
