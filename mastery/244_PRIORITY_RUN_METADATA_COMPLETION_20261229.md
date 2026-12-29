Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-29 UTC | Purpose: Close two priority workflow metadata reads without confusing unavailable logs and unavailable runs

# Two important failures, fully opened metadata

The complete individual GitHub run metadata was opened again for both records, including their head commits and actor/repository objects. Both have a single attempt. Jobs and log availability were rechecked; no workflow was rerun and no site, server, database or provider was contacted.

- [51868065557](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/51868065557): main push `4b11712e9f8f0869ba157c1d9f758e484ec2137a`, created 2026-12-26 00:02:41 UTC, failed. The single `deploy` job failed step 24 with `INVALID_METADATA` and `supervisor`; its entire available 1,610-line job log and seven-line system log had already been opened. [Detailed evidence and limits](./128_RUN_51868065557_FULL_READ_20261228.md). No specific underlying invalid object is established.
- [52038618434](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/52038618434): `ops/subscription-preflight-20261226` push `002dfc605a07be8a51f42169e41f49fd36f8e80d`, created 2026-12-27 01:33:10 UTC, failed before any of the zero jobs began. Its log endpoint alone is UNAVAILABLE-AT-SOURCE: HTTP/2.0 404 Not Found with body `{"message":"Not Found","documentation_url":"https://docs.github.com/rest/actions/workflow-runs#download-workflow-run-logs","status":"404"}`. The run metadata itself is available and read. The job-level `runner.temp` context is a likely validation cause supported by isolated actionlint, not a GitHub diagnostic proving the exact cause. [Full explanation](./127_GITHUB_FAILURE_LEARNING_BRIDGE_20261228.md).

These dated failures do not establish current service health or a completed subscription purchase.
