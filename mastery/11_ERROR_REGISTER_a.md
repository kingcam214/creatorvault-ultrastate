Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Generated: 2026-12-28 UTC | Purpose: Selected risks plus location-only secret and configuration candidates

# Error and candidate register

**FACT:** Findings are bounded and source-only; severity is an audit prioritization, not a finding of actual production harm.

Part 1 of 7.

## Prioritized selected source findings

- **FACT / HIGH — secret exposure:** `CREATORVAULT_MASTER_LEARNING_LOG.md`, section 1, contains a server address and root SSH password; values omitted. History also has a private-key-block marker in `.github/workflows/deploy.yml:22`, blob `23b75540fe548ee60e92704d95f5146dd30e4d27`, commit `257e24874244b916e40cef0f1776177cd8ae8fd9`. **UNKNOWN:** whether the historical key is valid or current. Other matches below are unreviewed candidates, not confirmed usable credentials.
- **FACT / HIGH — access risk:** public discovery selects `uncensored_url` as a latest video without the purchaser predicate visible in protected access (`server/routers/vaultxRouter.ts:3134-3160,3267-3317`). Actual exposure UNKNOWN.
- **FACT / HIGH — money:** Dominican-specific rate components nominally sum to 105% before rounding (`server/services/recruiterCommissions.ts:27-41`); completion can accept operator-provided proof text (`server/routers/payouts.ts:89-113`; `server/services/payoutService.ts:300-351`). Actual use UNKNOWN.
- **FACT / MEDIUM — unreachable or mismatched UI:** `/subscription-success` is not a literal App route although checkout uses it (`server/routers/stripeCheckout.ts:131`; `client/src/App.tsx:673`); `/adult-sales-bot` and GSOE apply/subscribe redirect (`client/src/App.tsx:419,551-552`).
- **FACT / MEDIUM — simulation:** WhatsApp broadcast returns a delivered state without making a WhatsApp send in the reviewed handler (`server/routers/whatsappContentRouter.ts:575-612`); GSOE application and subscription are stubs (`client/src/pages/greatest-show/CreatorApplication.tsx:74-77`; `client/src/pages/greatest-show/FanSubscription.tsx:95-103`).
- **FACT / MEDIUM — duplicate declarations:** `/king/clone-command` appears twice (`client/src/App.tsx:558,716`); duplicate VaultLive SQL table names are declared (`drizzle/schema.ts:1637-1743`; `drizzle/schema-vaultlive.ts:14-74`). Runtime resolution is UNKNOWN.
- **UNKNOWN:** An isolated TypeScript check was not run. Missing imports, all unregistered routers and unrouted pages, other duplicates including backup files, all mocks/hardcodes, environment-versus-doc mismatches, deployed schema/migration drift, skipped or failing tests, dead scripts, all release contradictions, and every money path were not exhaustively checked. Regex matches are candidates only, not equivalent to these analyses. No app or network/DB test was run.

## Pinned-main candidate secret-shaped locations

**FACT:** Location-only regex scan, not a confirmation that a string is secret or usable. All values intentionally excluded.
- `CREATORVAULT_BIBLE.md:741` — candidate `literal_sensitive_assignment`; review status UNKNOWN.
- `LEARNING_LOG.md:97` — candidate `literal_sensitive_assignment`; review status UNKNOWN.
- `dist.old/index.js:53648` — candidate `literal_sensitive_assignment`; review status UNKNOWN.
- `dist.prev/index.js:54500` — candidate `literal_sensitive_assignment`; review status UNKNOWN.
- `dist_temp/routers.js:8962` — candidate `literal_sensitive_assignment`; review status UNKNOWN.
- `dist_temp/services/monetizationBundleService.js:6740` — candidate `literal_sensitive_assignment`; review status UNKNOWN.
- `docs/CREATORVAULT_BIBLE.md:739` — candidate `literal_sensitive_assignment`; review status UNKNOWN.
- `scripts/securityRelease.test.ts:255` — candidate `literal_sensitive_assignment`; review status UNKNOWN.
- `server/_core/authenticationRoutes.security.test.ts:109` — candidate `literal_sensitive_assignment`; review status UNKNOWN.
- `server/_core/authenticationRoutes.security.test.ts:138` — candidate `literal_sensitive_assignment`; review status UNKNOWN.
- `server/routers/polloRouter.ts:17` — candidate `literal_sensitive_assignment`; review status UNKNOWN.
- `server/services/stripeCreatorPayouts.integration.test.ts:68` — candidate `literal_sensitive_assignment`; review status UNKNOWN.

## Historical candidate secret-shaped locations

**FACT:** One representative path per blob, so historical renames may be absent. These are pattern hits, not confirmed credentials. Values omitted. Binary and oversized blobs were not scanned.
- blob `01db2b2511bbebeda752022acf59989ff37de407`, `CREATORVAULT_BIBLE.md:741` — candidate `literal_sensitive_assignment`; validity UNKNOWN.
- blob `01db2b2511bbebeda752022acf59989ff37de407`, `CREATORVAULT_BIBLE.md:741` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `24a5ad06845f805dd85101034be338be19d1861c`, `DEPLOY_ACCESS.md:7` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `52b99a7f66c66ab7bcb4d6ef47b4603038781f18`, `LEARNING_LOG.md:97` — candidate `literal_sensitive_assignment`; validity UNKNOWN.
- blob `52b99a7f66c66ab7bcb4d6ef47b4603038781f18`, `LEARNING_LOG.md:97` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `52b99a7f66c66ab7bcb4d6ef47b4603038781f18`, `LEARNING_LOG.md:119` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `52b99a7f66c66ab7bcb4d6ef47b4603038781f18`, `LEARNING_LOG.md:145` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `6f704b62f48433090db3f11ad582fbd1b79e4879`, `backups/activation-war-room-20260509T123718Z/server/routers.ts:312` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `419caa45085b957015790528a825c0cc43249c90`, `backups/conversion-engine-20260509T075020Z/server/routers.ts:310` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `6acbbcda4dbb03c2be44d651e05ced3eaab5639a`, `backups/conversion-engine-20260509T075224Z/server/routers.ts:311` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `d8be905c22bc8d1599837e57c0f50e7a99b4dc6e`, `backups/recruiter-os-20260509T041023Z/server/routers.ts:309` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `c18ab99cf320c1af38a4d4b31ef508215c620f98`, `client/src/pages/Login.tsx:104` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `d7403d666d0c05a7ff8b4ea35f1dba32a89fa29f`, `creatorvault_disable_3usd_proof_tier.mjs:4` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `be27da47607fddfc6bc1600ee4133332a5fa4765`, `creatorvault_phase1_tier_audit.mjs:27` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `3e25f360a1863721255c6c24bfc7602a6eca37ca`, `creatorvault_verify_3usd_payment.mjs:19` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `3e25f360a1863721255c6c24bfc7602a6eca37ca`, `creatorvault_verify_3usd_payment.mjs:19` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `3e25f360a1863721255c6c24bfc7602a6eca37ca`, `creatorvault_verify_3usd_payment.mjs:35` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `be4b57d1c808f14ed3af43862d25beb0674f07d9`, `dist.old/index.js:53648` — candidate `literal_sensitive_assignment`; validity UNKNOWN.
- blob `be4b57d1c808f14ed3af43862d25beb0674f07d9`, `dist.old/index.js:9824` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `be4b57d1c808f14ed3af43862d25beb0674f07d9`, `dist.old/index.js:16190` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `be4b57d1c808f14ed3af43862d25beb0674f07d9`, `dist.old/index.js:16200` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `be4b57d1c808f14ed3af43862d25beb0674f07d9`, `dist.old/index.js:16272` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `be4b57d1c808f14ed3af43862d25beb0674f07d9`, `dist.old/index.js:16272` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `be4b57d1c808f14ed3af43862d25beb0674f07d9`, `dist.old/index.js:16272` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `be4b57d1c808f14ed3af43862d25beb0674f07d9`, `dist.old/index.js:17683` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `be4b57d1c808f14ed3af43862d25beb0674f07d9`, `dist.old/index.js:22355` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `be4b57d1c808f14ed3af43862d25beb0674f07d9`, `dist.old/index.js:22366` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `be4b57d1c808f14ed3af43862d25beb0674f07d9`, `dist.old/index.js:22374` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `be4b57d1c808f14ed3af43862d25beb0674f07d9`, `dist.old/index.js:39977` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `be4b57d1c808f14ed3af43862d25beb0674f07d9`, `dist.old/index.js:53648` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `be4b57d1c808f14ed3af43862d25beb0674f07d9`, `dist.old/index.js:54506` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `dde7312a3bd63f3b8322a31cbc55f3e0a44e038d`, `dist.prev/index.js:54500` — candidate `literal_sensitive_assignment`; validity UNKNOWN.
- blob `dde7312a3bd63f3b8322a31cbc55f3e0a44e038d`, `dist.prev/index.js:9938` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `dde7312a3bd63f3b8322a31cbc55f3e0a44e038d`, `dist.prev/index.js:16962` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `dde7312a3bd63f3b8322a31cbc55f3e0a44e038d`, `dist.prev/index.js:16972` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `dde7312a3bd63f3b8322a31cbc55f3e0a44e038d`, `dist.prev/index.js:17044` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `dde7312a3bd63f3b8322a31cbc55f3e0a44e038d`, `dist.prev/index.js:17044` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `dde7312a3bd63f3b8322a31cbc55f3e0a44e038d`, `dist.prev/index.js:17044` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `dde7312a3bd63f3b8322a31cbc55f3e0a44e038d`, `dist.prev/index.js:18455` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `dde7312a3bd63f3b8322a31cbc55f3e0a44e038d`, `dist.prev/index.js:23205` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `dde7312a3bd63f3b8322a31cbc55f3e0a44e038d`, `dist.prev/index.js:23216` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `dde7312a3bd63f3b8322a31cbc55f3e0a44e038d`, `dist.prev/index.js:23224` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `dde7312a3bd63f3b8322a31cbc55f3e0a44e038d`, `dist.prev/index.js:40827` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `dde7312a3bd63f3b8322a31cbc55f3e0a44e038d`, `dist.prev/index.js:54500` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `dde7312a3bd63f3b8322a31cbc55f3e0a44e038d`, `dist.prev/index.js:55358` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `ac00f6fcd0068c4dec41058b7028f06deb0cac1b`, `dist.prev/public/assets/charts-PgCfreOm.js:39` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `b05c9f481e4075b340489262367bdd964eb3466e`, `dist.prev/public/assets/index-Do7qsHsS.js:9` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `b05c9f481e4075b340489262367bdd964eb3466e`, `dist.prev/public/assets/index-Do7qsHsS.js:30` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:8962` — candidate `literal_sensitive_assignment`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:12794` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:12853` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:12991` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:24103` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:24762` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:25481` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:25558` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:25614` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:25647` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:26012` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:26023` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:26109` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:28073` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:28089` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:28095` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:28944` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:42074` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:42217` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:42226` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:42234` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:42246` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:42265` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:42705` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:42969` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:68095` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:68099` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:69744` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:69752` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `7779bf6842f8f2c957d4986102f8346697185e0d`, `dist_temp/routers.js:102154` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `e6ae9ce06ebba96a57464c3be7590152dcc7bbb9`, `dist_temp/services/monetizationBundleService.js:6740` — candidate `literal_sensitive_assignment`; validity UNKNOWN.
- blob `39dd52ea9b9f341d0ff9011484248eadc796b26e`, `docs/CREATORVAULT_BIBLE.md:739` — candidate `literal_sensitive_assignment`; validity UNKNOWN.
- blob `39dd52ea9b9f341d0ff9011484248eadc796b26e`, `docs/CREATORVAULT_BIBLE.md:739` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `e70e166846acaf4051cbe9ff50a430fcd3cb47bd`, `public/index-BZFUjC5X.js:9` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `e70e166846acaf4051cbe9ff50a430fcd3cb47bd`, `public/index-BZFUjC5X.js:23` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `64349ab1fa5f7e34294e47c8c89c73d1d95f45c9`, `scripts/consolidatedReleaseRunner.ts:976` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `64349ab1fa5f7e34294e47c8c89c73d1d95f45c9`, `scripts/consolidatedReleaseRunner.ts:1004` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `64349ab1fa5f7e34294e47c8c89c73d1d95f45c9`, `scripts/consolidatedReleaseRunner.ts:1070` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `64349ab1fa5f7e34294e47c8c89c73d1d95f45c9`, `scripts/consolidatedReleaseRunner.ts:1494` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `c528f92e8eae0fa1dac51be7b595114b1eed1cba`, `scripts/run-body-cinema-phase-a-tests.sh:65` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `c528f92e8eae0fa1dac51be7b595114b1eed1cba`, `scripts/run-body-cinema-phase-a-tests.sh:68` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `c528f92e8eae0fa1dac51be7b595114b1eed1cba`, `scripts/run-body-cinema-phase-a-tests.sh:68` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `d9287abc5dea17585896812274e8c78964e4526c`, `scripts/runCvVideo026LocalProof.ts:77` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `d9287abc5dea17585896812274e8c78964e4526c`, `scripts/runCvVideo026LocalProof.ts:340` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `0f82ce81f9be967e4fae34e0c1b0d81093973667`, `scripts/runVisualDnaLocalProof.ts:59` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `0f82ce81f9be967e4fae34e0c1b0d81093973667`, `scripts/runVisualDnaLocalProof.ts:374` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `0f82ce81f9be967e4fae34e0c1b0d81093973667`, `scripts/runVisualDnaLocalProof.ts:1207` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `502925240e9fd72a71c2d5a1e9596489b850d600`, `scripts/securityRelease.test.ts:255` — candidate `literal_sensitive_assignment`; validity UNKNOWN.
- blob `502925240e9fd72a71c2d5a1e9596489b850d600`, `scripts/securityRelease.test.ts:102` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `502925240e9fd72a71c2d5a1e9596489b850d600`, `scripts/securityRelease.test.ts:255` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `502925240e9fd72a71c2d5a1e9596489b850d600`, `scripts/securityRelease.test.ts:1280` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `502925240e9fd72a71c2d5a1e9596489b850d600`, `scripts/securityRelease.test.ts:1307` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `502925240e9fd72a71c2d5a1e9596489b850d600`, `scripts/securityRelease.test.ts:3715` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `502925240e9fd72a71c2d5a1e9596489b850d600`, `scripts/securityRelease.test.ts:3731` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `502925240e9fd72a71c2d5a1e9596489b850d600`, `scripts/securityRelease.test.ts:4424` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `aaba53ed39315dc188142e3a64f2d12fdb4a3a80`, `scripts/securityReleaseRunner.ts:1547` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `6bfc17f4a83e18e97750950c171751a034c5dd6f`, `scripts/securityReleaseVerification.ts:21` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `6bfc17f4a83e18e97750950c171751a034c5dd6f`, `scripts/securityReleaseVerification.ts:55` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `6bfc17f4a83e18e97750950c171751a034c5dd6f`, `scripts/securityReleaseVerification.ts:89` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `6bfc17f4a83e18e97750950c171751a034c5dd6f`, `scripts/securityReleaseVerification.ts:123` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `6bfc17f4a83e18e97750950c171751a034c5dd6f`, `scripts/securityReleaseVerification.ts:242` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `6bfc17f4a83e18e97750950c171751a034c5dd6f`, `scripts/securityReleaseVerification.ts:358` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `1f7b4593102bb6fc7d501bbb5c9ee9fd7d862f26`, `server/_core/authenticationRoutes.security.test.ts:109` — candidate `literal_sensitive_assignment`; validity UNKNOWN.
- blob `1f7b4593102bb6fc7d501bbb5c9ee9fd7d862f26`, `server/_core/authenticationRoutes.security.test.ts:138` — candidate `literal_sensitive_assignment`; validity UNKNOWN.
- blob `1f7b4593102bb6fc7d501bbb5c9ee9fd7d862f26`, `server/_core/authenticationRoutes.security.test.ts:109` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `1f7b4593102bb6fc7d501bbb5c9ee9fd7d862f26`, `server/_core/authenticationRoutes.security.test.ts:138` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `b583f428d10ac4262e2ed5609a3dce6048b309a8`, `server/_core/emailAuthRoutes.ts:20` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `b583f428d10ac4262e2ed5609a3dce6048b309a8`, `server/_core/emailAuthRoutes.ts:20` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `b583f428d10ac4262e2ed5609a3dce6048b309a8`, `server/_core/emailAuthRoutes.ts:20` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `0ead353542bd652795cf9669d1fb5395e269f120`, `server/_core/localAuth.ts:27` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `0ead353542bd652795cf9669d1fb5395e269f120`, `server/_core/localAuth.ts:38` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `0ead353542bd652795cf9669d1fb5395e269f120`, `server/_core/localAuth.ts:89` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `739d8605f9714551277248c2e8fb9c149fa2cd0c`, `server/routers.ts:338` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `739d8605f9714551277248c2e8fb9c149fa2cd0c`, `server/routers.ts:345` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `fcea843bbf24418a9e817d6a037b9b3d62c9c336`, `server/routers/captionStageRouter.ts:67` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `8d6d66e20132f6af89adc8a1f3d424243dbb82af`, `server/routers/flyerStudioV2Router.ts:36` — candidate `password_prose_marker`; validity UNKNOWN.
- blob `1d8c95e3f9c1bfb1d3b4f7556a8f6bb82973ad6c`, `server/routers/polloRouter.ts:17` — candidate `literal_sensitive_assignment`; validity UNKNOWN.
- blob `1d8c95e3f9c1bfb1d3b4f7556a8f6bb82973ad6c`, `server/routers/polloRouter.ts:17` — candidate `password_prose_marker`; validity UNKNOWN.
