Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-29 UTC | Purpose: Three August workflow metadata reads with exact unavailable-log evidence

# Failures whose logs GitHub no longer serves

The full redacted metadata and complete returned job inventories were opened for each one-attempt failure below. GitHub's jobs API returned one completed failed job per run, but no failed step in its returned `steps` arrays. The logs endpoint returned the same exact response for all three:

```text
HTTP/2.0 410 Gone
{"message":"Server Error","documentation_url":"https://docs.github.com/rest/actions/workflow-runs#download-workflow-run-logs","status":"410"}
```

The `gh` client also reported `gh: Server Error (HTTP 410)`. These are **log-unavailable-at-source** findings, not missing runs: their metadata and job summaries exist. The exact failing step, cause, actions already taken and production impact cannot be established from the available log endpoint. No run was retried.

| UTC creation | Run | Workflow and branch | Head commit | Returned failed job |
| --- | --- | --- | --- | --- |
| 2026-08-20 11:44:54 | [32365321301](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/32365321301), number 1 | `Preview Deploy to CreatorVault VPS`, workflow 264861071, push to `work` | `e3614e7a0b0afc616b4e0aad8db501336b832a75`, `feat: build caption engine v1` | 96413462646, `preview-deploy` |
| 2026-08-18 20:31:05 | [32182686898](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/32182686898), number 1026 | `Deploy to CreatorVault VPS`, workflow 263120976, push to `main` | `1a42eeb1f9c37378833a78ef8edf3a334a418f74`, `fix: quote action imitation motion lane` | 95859188663, `deploy` |
| 2026-08-17 16:01:51 | [32044128547](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/32044128547), number 963 | `Deploy to CreatorVault VPS`, workflow 263120976, push to `main` | `a6c9cdaf67edeb2f771ba29b4241c57e0f29b5f0`, `fix: preserve completed creator source audit` | 95428440418, `deploy` |

A commit title is not a failure diagnosis or evidence that the named feature worked. The API's retained update dates in December do not themselves reveal when or why the logs became unavailable. Group these three under **failing step and cause unavailable** rather than speculating.
