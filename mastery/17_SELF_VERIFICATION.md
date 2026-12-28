Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Generated: 2026-12-28 UTC | Purpose: Report exact manifest checks, 40 source rechecks, and remaining gaps

# Self-verification

**FACT — independent tree comparison:** A second `git ls-tree -r -l` inspection matched all 2,756 unique manifest paths and every recorded byte size to the pinned tree. The status rows are READ 1, PARTIAL 2,421, UNREAD 334. Supplemental record inventory has 39 branches, 31 PRs, 24 issues, and 1,228 workflow runs, all UNREAD as full records. Branch path diffs total 21,046. These counts describe the snapshot, not the number of fully read source files.

**FACT — source spot checks:** The following 40 narrow source assertions were randomly sampled with seed 4417, stratified as 20 atomic claims from file 10, 10 App route declarations from file 06, and 10 schema declarations from file 07. Source was reopened at the pinned commit. Checks compare the stated symbol/text with the actual cited source lines, not merely whether a citation exists. Results are 40 PASS and 0 FAIL. This intentionally narrow sample does not validate production behavior, unseen claims, money movement, semantic completeness, or all notes.

1. **PASS** — `C12`: Dominican commission calculator includes 2 percent recruiter (`server/services/recruiterCommissions.ts:30`). Source text reopened and checked against the specific assertion.
2. **PASS** — `C23`: Greatest Show subscription route redirects to home (`client/src/App.tsx:552`). Source text reopened and checked against the specific assertion.
3. **PASS** — `C06`: Greatest Show subscription source explicitly says Stripe redirect is simulated (`client/src/pages/greatest-show/FanSubscription.tsx:100`). Source text reopened and checked against the specific assertion.
4. **PASS** — `C05`: Greatest Show subscription handler contains a Stripe TODO (`client/src/pages/greatest-show/FanSubscription.tsx:96`). Source text reopened and checked against the specific assertion.
5. **PASS** — `C14`: Dominican commission calculator optionally includes 5 percent Emma (`server/services/recruiterCommissions.ts:32`). Source text reopened and checked against the specific assertion.
6. **PASS** — `C32`: The later duplicate KingCam route redirects elsewhere (`client/src/App.tsx:716`). Source text reopened and checked against the specific assertion.
7. **PASS** — `C04`: Greatest Show application handler displays a success toast (`client/src/pages/greatest-show/CreatorApplication.tsx:76`). Source text reopened and checked against the specific assertion.
8. **PASS** — `C08`: Payout computation subtracts Stripe fee from gross (`server/services/stripeCreatorPayouts.ts:29`). Source text reopened and checked against the specific assertion.
9. **PASS** — `C24`: Greatest Show landing route redirects to creators (`client/src/App.tsx:534`). Source text reopened and checked against the specific assertion.
10. **PASS** — `C29`: University route mounts University (`client/src/App.tsx:395`). Source text reopened and checked against the specific assertion.
11. **PASS** — `C27`: Trailer Maker route mounts TrailerStudio (`client/src/App.tsx:692`). Source text reopened and checked against the specific assertion.
12. **PASS** — `C30`: The adult sales bot route redirects to dashboard (`client/src/App.tsx:419`). Source text reopened and checked against the specific assertion.
13. **PASS** — `C28`: Marketplace route mounts Marketplace (`client/src/App.tsx:390`). Source text reopened and checked against the specific assertion.
14. **PASS** — `C26`: Body Cinema canonical route mounts VaultXDrop (`client/src/App.tsx:682`). Source text reopened and checked against the specific assertion.
15. **PASS** — `C18`: VaultX protected feed nulls uncensored URL without access (`server/routers/vaultxRouter.ts:3157`). Source text reopened and checked against the specific assertion.
16. **PASS** — `C22`: Greatest Show application route redirects to home (`client/src/App.tsx:551`). Source text reopened and checked against the specific assertion.
17. **PASS** — `C31`: KingCam clone command route mounts KingCamClone (`client/src/App.tsx:558`). Source text reopened and checked against the specific assertion.
18. **PASS** — `C25`: Presentation builder route redirects to content (`client/src/App.tsx:459`). Source text reopened and checked against the specific assertion.
19. **PASS** — `C02`: Marketplace page says its sale room is not open (`client/src/pages/Marketplace.tsx:12`). Source text reopened and checked against the specific assertion.
20. **PASS** — `C17`: VaultX discovery subquery selects uncensored URL (`server/routers/vaultxRouter.ts:3293`). Source text reopened and checked against the specific assertion.
21. **PASS** — `route`: App declares route /vaultx/video-editor (`client/src/App.tsx:707`). Source text reopened and checked against the specific assertion.
22. **PASS** — `route`: App declares route /vaultx/trailers (`client/src/App.tsx:691`). Source text reopened and checked against the specific assertion.
23. **PASS** — `route`: App declares route /vault-x/editor (`client/src/App.tsx:697`). Source text reopened and checked against the specific assertion.
24. **PASS** — `route`: App declares route /outreach (`client/src/App.tsx:431`). Source text reopened and checked against the specific assertion.
25. **PASS** — `route`: App declares route /podcasting (`client/src/App.tsx:508`). Source text reopened and checked against the specific assertion.
26. **PASS** — `route`: App declares route /owner-status (`client/src/App.tsx:522`). Source text reopened and checked against the specific assertion.
27. **PASS** — `route`: App declares route /vaultlive (`client/src/App.tsx:440`). Source text reopened and checked against the specific assertion.
28. **PASS** — `route`: App declares route /presentation-empire (`client/src/App.tsx:591`). Source text reopened and checked against the specific assertion.
29. **PASS** — `route`: App declares route /loyalty-command (`client/src/App.tsx:635`). Source text reopened and checked against the specific assertion.
30. **PASS** — `route`: App declares route /profile/edit (`client/src/App.tsx:581`). Source text reopened and checked against the specific assertion.
31. **PASS** — `table`: Schema declares table marketplace_products (`drizzle/schema.ts:293`). Source text reopened and checked against the specific assertion.
32. **PASS** — `table`: Schema declares table message_unlocks (`drizzle/schema.ts:1815`). Source text reopened and checked against the specific assertion.
33. **PASS** — `table`: Schema declares table creator_conversion_intelligence (`drizzle/schema.ts:1943`). Source text reopened and checked against the specific assertion.
34. **PASS** — `table`: Schema declares table creators (`drizzle/schema.ts:662`). Source text reopened and checked against the specific assertion.
35. **PASS** — `table`: Schema declares table safety_logs (`drizzle/schema.ts:959`). Source text reopened and checked against the specific assertion.
36. **PASS** — `table`: Schema declares table recruiter_commissions (`drizzle/schema.ts:1017`). Source text reopened and checked against the specific assertion.
37. **PASS** — `table`: Schema declares table scene_shot_media (`drizzle/schema.ts:1757`). Source text reopened and checked against the specific assertion.
38. **PASS** — `table`: Schema declares table vaultx_body_cinema_collections (`drizzle/schema.ts:46`). Source text reopened and checked against the specific assertion.
39. **PASS** — `table`: Schema declares table live_stream_viewers (`drizzle/schema-vaultlive.ts:33`). Source text reopened and checked against the specific assertion.
40. **PASS** — `table`: Schema declares table thumbnail_analyses (`drizzle/schema.ts:875`). Source text reopened and checked against the specific assertion.

## Unread and unverified

**FACT:** The main location scan covered 2,422 text blobs; 323 binary and 11 blobs over 12 MB were skipped. The reachable-history scan considered 5,666 candidate-size blobs, scanned 5,420 text blobs, skipped 246 binary blobs, and separately skipped 14 blobs over 12 MB. It records one representative path per blob; historical paths, binary content, escaped/encoded secrets and unsupported patterns can be missed. The 696 historical pattern hits are candidates, not confirmed secrets. No matched values are retained in this pack.

**UNKNOWN:** The semantics of nearly all tracked files; most of the 1.19 MB map; the bodies/discussions of the 31 PRs and 24 issues; full branch content/history; most of the 1,228 run logs and the causes of the 400 failed runs; complete incident history; migration/deployed-table state; emptiness/orphan status of tables; full document authority/staleness and every completion claim; exhaustive imports, reachability, hardcodes, env-vs-doc comparisons, tests and duplicate code; actual live release, site/runner health, data and user outcomes; provider/payment/media operation; all 9 attested IDs. These were not checked because the investigation was bounded to permitted source and selected evidence, and/or because the owner prohibited live/provider/database access.

**FACT:** A location-only history search found no tracked path named `CREATORVAULT_RECOVERY_2026-10-03` in reachable branch history. Untracked files, inaccessible/deleted remote storage, alternate spellings and Git objects unreachable from those branches cannot be ruled out. No TypeScript check or test was run. No runtime, migration, deploy, production, database, payment or provider connection was made.

**UNKNOWN:** The requested full forensic audit, every-item claims review, complete source/history semantic reading, and end-to-end platform mastery are not established by this pack.
