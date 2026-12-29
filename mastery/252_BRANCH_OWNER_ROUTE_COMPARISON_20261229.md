Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-29 UTC | Purpose: Complete pinned-main comparison of the historical Body Cinema owner-route branch

# `fix/body-cinema-stage0-owner-route`

Starting branch head: `34b81eb8e1493fb41de64223ca98f0da4db9f12a`; merge base with pinned main: `428a8bd07744d71464b5879541baa62a41ee0ca6`. The full main-to-branch diff was opened file by file, with the 3,750-line map diff opened continuously in bounded ranges. Sensitive contexts were withheld from output; the pinned-main map had separately been fully read and classified without preserving secret values. No branch was executed, changed or merged during this audit.

The branch's forward change from its merge base is [PR 52](./211_GITHUB_PULLS_33_43_51_52_54_20261228.md): owner-only attestation coverage, a specified revocation note, privilege inventory and release-policy pin/test updates. It is a historical code change, not proof of current attestation coverage or a successful real render.

Compared in the requested **pinned main → old branch** direction, only three paths differ:

1. `.github/workflows/deploy.yml`: the old branch lacks the two later `paths-ignore: docs/**` lines. That is a difference in workflow triggering, not a proposed change newly made by PR 52 or evidence a release actually ran.
2. `docs/READ_FIRST.md`: the old branch predates the 21-line read-first file, so the comparison displays it as absent. The pinned-main copy exists and establishes the read-check, connection-card and map-last rules.
3. `docs/PLATFORM_MAP.md`: the branch predates the later 3,744-line pinned-main map and read-first pointer, so the comparison shows its removal. This is historical absence, not evidence that PR 52 proposed deleting the map. Its detailed source inventories and claims remain an index of source evidence, not proof of current production. For example, its greatest-show sections identify hardcoded projections and randomly displayed view counts as unverified or fabricated displays, while its challenge page describes a webhook-based ledger as live-unproven. They do not demonstrate actual income or a working payment.

Thus there are no Body Cinema application-file differences in this main-to-old-branch tree comparison: the owner-route change itself had already been incorporated in main. Comparing trees does not by itself prove the exact merge mechanics, production deployment, or the branch's entire history. [PR 52's record](./211_GITHUB_PULLS_33_43_51_52_54_20261228.md) preserves its forward diff and test limitations.
