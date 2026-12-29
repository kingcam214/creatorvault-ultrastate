Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-29 UTC | Purpose: Four further August failed-run metadata and exact unavailable-log evidence

# Four 2026-08-17 failures with unavailable logs

The full redacted run metadata and complete returned job records were opened for each run. All four were one-attempt `main` push events of `Deploy to CreatorVault VPS` (workflow 263120976). Each returned one completed, failed `deploy` job, with an empty `steps` array, assigned to the self-hosted `creatorvault-production` runner. This assignment is historical, not current runner health. For each run the logs endpoint returned:

```text
HTTP/2.0 410 Gone
{"message":"Server Error","documentation_url":"https://docs.github.com/rest/actions/workflow-runs#download-workflow-run-logs","status":"410"}
```

The client also reported `gh: Server Error (HTTP 410)`. The **logs**, not the runs, are unavailable at source. Because no step results or log lines are available, failing steps, causes, operations performed and production side effects remain unknown. No run was retried.

| UTC creation | Run and number | Head commit and recorded title | Returned failed job |
| --- | --- | --- | --- |
| 15:46:11 | [32043314946](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/32043314946), 960 | `432577dd36b0b131122a8996af237538f5f0adf2`, `fix: run creator proof audit from deployed lifecycle` | 95426334267 |
| 15:02:50 | [32041081417](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/32041081417), 958 | `fb4e80f7628b62cf5e0632cae6549ce088480eb6`, `chore: final retry source audit deployment` | 95420377626 |
| 14:53:40 | [32040596048](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/32040596048), 957 | `0e5f67f5d7576d9e840f3fea2c9c68a3c4524bbf`, `chore: retry source audit deployment` | 95419093801 |
| 14:48:06 | [32040287590](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/32040287590), 956 | `75a348570267c56ff260c4b50f1bde5d5e4c83c5`, `feat: audit eligible creator proof source on deploy` | 95418269020 |

The last three metadata records show the same tree ID despite different commits; their titles alone neither reveal why the jobs failed nor prove an audit ran or produced valid evidence. Group under **failing step and cause unavailable**, together with but separately identifiable from [the prior August cases](./295_AUGUST_FAILURE_LOGS_GONE_20261229.md).
