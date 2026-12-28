Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Shared lesson on what guarded release checks do and do not prove

# A green release is not a customer journey

At this source commit, the consolidated release controller can check release identity, application availability, PM2 stability and recent error logs, and it requires the approved schema to already be present. But its active verification passes no authentication proof into `verifyLive` (`scripts/consolidatedReleaseRunner.ts:1733-1744,1763-1765`), and its result explicitly states `authenticatedChecks: NOT_RUN` (`:2058-2080`). The code branches for retained session, fresh login, ordinary/owner access and persona route exist but are conditional on the absent proof (`:1479-1526`). Source-level evidence is in [the complete-file record](./18_READ_RECORDS_20261228_ib.md). Do not report a release PASS as proof that login, actual upload/playback, a fan payment, access delivery, or creator payout succeeded.

The corresponding `consolidatedRelease.test.ts` checks for some authentication-related source markers (`:220-229`), but finding text in a file does not show that those branches execute during a release. Historical quality reports had a related problem: display or unauthenticated-page evidence became broader PASS language ([quality learning bridge](./101_QUALITY_LEARNING_BRIDGE_20261228.md)).

An `INVALID_METADATA` and `supervisor` result is not a diagnosis by itself: the generic object-checking helper can fail at several call sites, while absent state can also leave a supervisor-phase result (`scripts/securityReleasePolicy.ts:94-99`, `scripts/consolidatedReleaseRunner.ts:2011-2045,2089-2132`). Run 51868065557's known failure therefore needs its exact logs and context; do not assert the failing input or blame production state without them.

**Control ideas are NOT AUTHORIZED:** distinguish release health from an owner-visible journey, preserve narrow evidence, and record each untested link explicitly. No change is made or authorized by this learning note.
