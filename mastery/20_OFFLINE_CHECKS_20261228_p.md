Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Isolated Body Cinema direction and renderer test results and database exclusions

# Source-aware direction

The original `server/services/bodyCinemaBodyDirection.test.ts` and its source-map, blueprint, evidence and shared-definition dependencies were staged outside the repository. A local stub throws on any database access; inherited credentials were excluded, and Linux seccomp denied network socket creation, connection and listeners. Vitest 2.1.9 ran **14 cases: 14 passed, zero skipped**, exit 0. They check synthetic pose data, cautious treatment support, frozen plans and no fetch. These are plan computations, not a customer-facing run or owner acceptance of a video.

# Database-required suites not run

`server/services/bodyCinemaCreatorAttestation.mysql.test.ts` requires a MySQL socket and creates a synthetic database and tables (`:9-34`). `server/services/bodyCinemaHdLifecycle.test.ts` requires a MySQL URL and creates tables (`:19-105,300-307`). `server/services/bodyCinemaCandidateLifecycle.test.ts` requires MySQL and some tests start local HTTP listeners (`:36-74,244-251,473-529,1220-1304`). All were **not run**, because the owner's audit forbids any database and running servers. Their assertions are not results or production proof.

# HD render engine

Vitest 2.1.9 completed **66 passed, zero skipped, zero failed**, one file passed, exit 0, in 226.02 seconds. The suite checked recipe/filter compilation, input and output safety, and native FFmpeg with synthetic video: four finite color grades and two fully rendered candidates, one silent and one with audio. Socket creation, connection and listeners were blocked and inherited credentials excluded. Two example token-bearing URLs in the test were replaced with uncredentialed synthetic URLs during temporary staging; all other test and engine code were retained. No original secret-shaped literal was printed or saved to the pack. This is a local synthetic result, not a real creator's footage, production verification, or owner acceptance.
