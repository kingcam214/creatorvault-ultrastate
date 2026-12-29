Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-29 UTC | Purpose: Explain the historical PM2 runtime guard that blocked an October release

# The failing guard checked several things at once

The actual historical release source at [main commit 03eb5aee, `scripts/consolidatedReleaseRunner.ts:599–633`](https://github.com/kingcam214/creatorvault-ultrastate/blob/03eb5aee88157aad39b30f1c913988ac671ed18f/scripts/consolidatedReleaseRunner.ts#L599-L633) reads the PM2 process list, selects exactly one named app, and emits `CONSOLIDATED_PM2_RUNTIME_INVALID` if the combined runtime condition fails. The condition requires online status; fork mode; `instances` exactly numeric `1` or string `"1"`; watch off; the expected working directory and executable entry; a Node interpreter; autorestart on; and no Node, app or interpreter arguments. Metadata errors and nonunique apps have different earlier codes.

[Run 37461734862 attempt 2](./242_OCTOBER_RECOVERY_CLEANUP_AND_RELEASE_FAILURES_20261229.md) returned that combined code at 2026-10-07 00:49:52 UTC. The next read-only diagnosis at 01:10 reported one online fork-mode app but an absent `instances` field and therefore a false literal single-instance check. **That later observation supports a plausible reason the older condition would fail, but it does not prove the field was absent at 00:49 or exclude any other conjunct at that time.** The release log did not identify which condition failed. Neither record establishes current runtime state. The guard's strict field check is distinct from proof that more than one process was running.

No guard was changed or bypassed. This audit did not contact the server, run a deployment or authorize a control change.
