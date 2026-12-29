Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-29 UTC | Purpose: Five July failed-run metadata and exact unavailable-log evidence

# July release failures with unavailable logs

All five full redacted run metadata records and returned job records were opened. Each was a one-attempt `main` push of `Deploy to CreatorVault VPS` (workflow 263120976); each job was assigned to the then self-hosted `creatorvault-production` runner and concluded failure. The logs endpoint for each returned exactly:

```text
HTTP/2.0 410 Gone
{"message":"Server Error","documentation_url":"https://docs.github.com/rest/actions/workflow-runs#download-workflow-run-logs","status":"410"}
```

The log, not the run, is unavailable. Do not infer an underlying cause, operations performed or production effects from a failed result or commit title. No runs were retried.

| UTC creation | Run and number | Commit and recorded title | Job and available step evidence |
| --- | --- | --- | --- |
| 2026-07-31 00:51:46 | [30594747137](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/30594747137), 367 | `b5d027a83269bec3b354a49743596241b0707b3f`, Body Cinema review-first flow (#5) | 91044572481, empty step array |
| 2026-07-30 22:01:00 | [30585595392](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/30585595392), 366 | `d7b0f11f9167fe8aef68ad90459c9b8cc6bf0cfd`, homepage soft-launch changes (#4) | 91016051726, empty step array |
| 2026-07-09 00:48:26 | [28986079276](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/28986079276), 365 | `f70ad02bf16eaf4bc59d12d586c354438686e5e3`, post scheduler | 86015387676, empty step array |
| 2026-07-08 23:54:50 | [28983922263](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/28983922263), 363 | `829737a6c8f8e87e61c59b1534a592f9e8caa52d`, signup, route and Telegram changes | 86008635480, empty step array |
| 2026-07-06 21:16:33 | [28823849474](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/28823849474), 361 | `b2806f44058bbb3c1a3da20e528161162f10bbd7`, release stamp accepts abbreviated or full SHA | 85481923130: step 8 `Deploy to production` failed after checkout, dependency install, release stamp, build and artifact verification reported success. The failure's error and production effects are unknown. |

The last job's step metadata proves the named step failed, not the reason. The other four lack retained step details. A successful historical build or a commit title is not proof of a working live feature. PR #4 and #5 source-level distinctions and proof limitations are retained in [the PR learning navigation](./274_PR_AND_ISSUE_LEARNING_NAVIGATION_20261229.md).
