Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-29 UTC | Purpose: Five June–July failed-run investigations with exact unavailable-log evidence

# June–July deployment failures

Each run's complete redacted run metadata and returned attempt-one job JSON were opened. All five are completed failed `main` push runs of `Deploy to CreatorVault VPS` (workflow 263120976), each with one job and one attempt. For each, the logs endpoint returned exactly:

```text
HTTP/2.0 410 Gone
{"message":"Server Error","documentation_url":"https://docs.github.com/rest/actions/workflow-runs#download-workflow-run-logs","status":"410"}
```

The **logs**, not the run records, are unavailable. Step results identify where execution stopped, but do not disclose the error text or exact cause. No conclusion about production effects follows merely from failure or a step title; none was retried.

| Created UTC | Run / number | Head commit | Runner and job | Findings from full job record |
| --- | --- | --- | --- | --- |
| 2026-07-06 21:11:59 | [28823597355](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/28823597355) / 360 | `65a2ee27fbcf4461eaef7282284430a894257f89` | self-hosted `creatorvault-production`; job 85481082297 | Checkout, pnpm, install, stamp, build and artifact verification reported success; step 8 `Deploy to production` failed, after about seven seconds. Its detailed error and any effects are unknown. |
| 2026-07-01 06:01:50 | [28497065369](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/28497065369) / 359 | `54a6015f682c55ccd671093813ab08ce1ba5b0b6` | GitHub-hosted `ubuntu-latest`; job 84465489306 | Step 5 `Preflight deployment secrets` failed after setup, action builds and checkout; pnpm setup, build, upload and installation steps were skipped. Specific failed condition unknown. |
| 2026-06-30 19:13:49 | [28469623089](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/28469623089) / 358 | `a087ff43121429024b3f2b47cf018549481bbfbf` | GitHub-hosted `ubuntu-latest`; job 84378401622 | Step 5 `Preflight deployment secrets` failed; build, upload and install steps were skipped. Specific failed condition unknown. |
| 2026-06-28 12:09:15 | [28321753365](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/28321753365) / 357 | `42b0024924dedc9d2adcd3293e85d929be692934` | GitHub-hosted `ubuntu-latest`; job 83904783853 | Step 5 `Preflight deployment secrets` failed; build, upload and install steps were skipped. Specific failed condition unknown. |
| 2026-06-27 15:25:50 | [28293426991](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/28293426991) / 356 | `1e08feed6aed6914e8a17daa409a592f4e81eca5` | GitHub-hosted `ubuntu-latest`; job 83829178021 | Step 5 `Preflight deployment secrets` failed; build, upload and install steps were skipped. Specific failed condition unknown. |

These four hosted-run results demonstrate a repeated preflight stop before the listed upload and deployment steps, not which secret or other condition caused it. The later self-hosted run reached its deployment step but the unavailable log cannot establish what happened within that step. Historical runner assignments do not establish current runner health.
