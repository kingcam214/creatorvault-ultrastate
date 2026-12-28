Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Evidence and limits for two important historical GitHub Actions failures

# Run 52038618434: why no job started

[Run 52038618434](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/52038618434) was a push to `ops/subscription-preflight-20261226`, at commit `002dfc605a07be8a51f42169e41f49fd36f8e80d`, created and completed as failure at `2026-12-27T01:33:10Z`. GitHub's jobs API returns `total_count: 0` and `jobs: []`; check suite `140686171766` also has zero check runs; timing returns an empty `billable` object. GitHub CLI says **“This run likely failed because of a workflow file issue.”** No runner step or actual preflight result was produced.

The exact workflow at that commit was read in full from GitHub: [ops-subscription-preflight.yml at the run's SHA](https://github.com/kingcam214/creatorvault-ultrastate/blob/002dfc605a07be8a51f42169e41f49fd36f8e80d/.github/workflows/ops-subscription-preflight.yml#L15-L18). Its job-level env uses `runner.temp` at line 18. An independent, socket-blocked `actionlint` check of the exact blob rejects that reference, and GitHub's published context table excludes `runner` at job-level env ([reproduction and qualification](./20_OFFLINE_CHECKS_20261228_ad.md)). This makes an invalid workflow expression a well-supported **likely** cause. GitHub's run output did not supply the actual validation annotation, so it is not established that this was the only defect or the precise platform-reported cause. A separate custom-runner-label warning from the offline linter is not evidence of runner health.

GitHub's `GET /repos/kingcam214/creatorvault-ultrastate/actions/runs/52038618434/logs` returned this exact status and JSON body on 2026-12-28 UTC:

```text
HTTP/2.0 404 Not Found
{"message":"Not Found","documentation_url":"https://docs.github.com/rest/actions/workflow-runs#download-workflow-run-logs","status":"404"}
```

The CLI also returned `gh: Not Found (HTTP 404)`. The **log endpoint only** is UNAVAILABLE-AT-SOURCE; run metadata and the workflow file remain available. A 404 does not distinguish a nonexistent log from retention or another GitHub-side reason. Do not report that the preflight passed, failed a specific test, or reached the server.

# Run 51868065557: the release-controller failure

[Run 51868065557](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/51868065557) has one job. Its API says the final step `Verify existing approved additive schema and deploy without rotating sessions` failed. Its complete available 1,610-line job log and seven-line system log have now been read with sensitive material withheld; see the [full run record](./128_RUN_51868065557_FULL_READ_20261228.md). At `2026-12-26T00:11:43.6927427Z` the job emitted `{"result":"FAIL","code":"INVALID_METADATA","phase":"supervisor"}`, followed by process exit code 1. That code can arise at multiple places and the supervisor phase can be a fallback; the exact underlying cause is not established by the line or full logs. Earlier state codes in the diagnostics are not evidence of this run's cause. No rerun or production access occurred.
