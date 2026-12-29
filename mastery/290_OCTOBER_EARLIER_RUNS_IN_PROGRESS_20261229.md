Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-29 UTC | Purpose: Resume three partially opened October release-run investigations

# Work in progress — not complete run reads

The complete redacted run metadata and job/log-entry inventories were opened for these GitHub Actions runs. Their actual log lines were **not yet opened at this record**. Do not add these runs to the complete-run tally until all available logs have been individually read and causes documented. Each is a main-push `Deploy to CreatorVault VPS` workflow 263120976, one attempt, one failed self-hosted deploy job on 2026-10-03.

| Run | Run number / head | Failed job and step from API inventory | Available log entries |
| --- | --- | --- | --- |
| [37123428015](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/37123428015) | 1090 / `695d03386191ae065618ff56091abae8d8d3c83a` | 111203876745, step 10 `Mandatory whole-project type check` | `0_deploy.txt` 457 lines; `deploy/system.txt` 7 lines |
| [37123029056](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/37123029056) | 1089 / `966bb94f361cf87cd13d0aef5816be4c6fe59706` | 111202737820, step 3 `Verify direct production-baseline child` | `0_deploy.txt` 148 lines; `deploy/system.txt` 7 lines |
| [37121307331](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/37121307331) | 1088 / `0d15c7d66d80c88fa446b3725833de25d0edd750` | 111197806735, step 8 `Strict security type check` | `0_deploy.txt` 426 lines; `deploy/system.txt` 7 lines |

Open all lines with `/tmp/cv-gh-log-read.py RUN ENTRY START END` in bounded, redacted chunks and investigate any sensitive-context status fields nonliterally. Distinguish the failure code and what is proven from assumptions. Do not rerun the jobs or access production. Add a separate completion record; do not overwrite a pushed record.
