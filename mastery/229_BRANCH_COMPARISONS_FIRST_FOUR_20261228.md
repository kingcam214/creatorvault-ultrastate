Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-29 UTC | Purpose: Full pinned-main comparisons of four starting branches and their meaning

# Branch comparisons: first four of the 39 starting branches

All comparisons below are **pinned main tree → pinned branch tree**, with the full diff opened, not just filenames. A deletion in this direction can simply mean that the branch predates the main addition; it does not mean the branch proposed deleting it. No branch was pushed, merged or run. Git objects and branch identities are those in the starting inventory; current remote changes have not been inferred.

## `main` — `419198296f5d4c0fb3b7e29baa245349d56b10ac`

The full comparison is empty: main was compared to itself, with identical tree `b33732876c000c65099348b104ac873b2f0b22ef`. Purpose: reference baseline, not a claim about the server's deployed revision.

## `docs/read-first-20261226` — `48fe0565e178b3d0cecbea4f5c5abe813f148a2f`

The full tree comparison is empty. Its tree is also `b33732876c000c65099348b104ac873b2f0b22ef`, although the history has one commit on each side since merge base `4b11712e9f8f0869ba157c1d9f758e484ec2137a`; same tree does not mean identical commit history. Its purpose and PR history are in [PR 54](./211_GITHUB_PULLS_33_43_51_52_54_20261228.md). It adds no differences relative to this main snapshot and proves no production behavior.

## `docs/platform-map-20261225` — `0fdbf64f27b7056c964ea09d065b2f0899e39b00`

Merge base `0a9e6aa73a737860c20242d663a443f4a300ed9c`; two commits on each side. Full diff has two paths. `docs/PLATFORM_MAP.md` lacks only the later one-line read-first pointer at the top; the remainder is the same historical map. `docs/READ_FIRST.md` is absent on this earlier branch, giving a 21-line deletion when comparing main → branch. Its purpose is the original map and docs-only release-trigger change; [PR 53](./228_PLATFORM_MAP_AND_RELEASE_SKIP_PR_53_20261228.md) provides the full discussion and historical forward diff. This comparison does not imply main lacks either document.

## `fix/subscription-payment-return` — `3a90ae9ba52c5a782acb373a4d3219484f837e50`

Merge base is pinned main; branch has one additional commit. The entire 286-line diff covers four paths: `client/src/App.tsx` adds the `/subscription-success` route; `client/src/pages/SubscriptionSuccess.tsx` replaces unconditional benefit-success text with account-owned payment-status states; `server/routers/stripeCheckout.ts` corrects return origin and creator-specific cancellation and adds a protected, read-only Stripe session-status query; `server/routers/stripeCheckout.subscriptionReturn.test.ts` adds mocked tests of URLs, status, ownership, failure and display. The new query reports payment only after checking session information; it neither grants benefits nor writes a payment record. See the [complete PR 55 record](./206_GITHUB_PULL_55_READ_20261228.md) for details and proof limits. The branch was open and unmerged at the earlier GitHub read; a correct-looking return screen, mocks or the branch comparison do not prove payment, access or payout in production.
