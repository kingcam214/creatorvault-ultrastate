Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Individually read repeated historical cleanup-result issues

Each issue was individually opened in full with its comments endpoint on 2026-12-28; each was open, created by `github-actions[bot]`, and had zero comments. All are dated 2026-12-21. Each reported that the four previously removed October 14, 21, 22 and 25 app archives were not found, not that another four archives were deleted. Each lists the same 7,876,677,380-byte October 23 file, an October 24 symlink, and eleven zero-byte October 26–November 5 files. These repeated logs do not prove archive integrity, remote backup or the current server state.

- [Issue 28](https://github.com/kingcam214/creatorvault-ultrastate/issues/28), run `50800354467`, created 12:26:40 UTC: before and after both report 87G total, 64G used, 23G available, 74% used; all four targets not found.
- [Issue 29](https://github.com/kingcam214/creatorvault-ultrastate/issues/29), run `50800973463`, created 12:30:14 UTC: before and after both report 87G / 64G / 23G / 74%; all four targets not found.
- [Issue 31](https://github.com/kingcam214/creatorvault-ultrastate/issues/31), run `50801836247`, created 12:35:14 UTC: before and after both report 87G / 64G / 23G / 74%; all four targets not found.
- [Issue 35](https://github.com/kingcam214/creatorvault-ultrastate/issues/35), run `50806450670`, created 13:02:17 UTC: before and after both report 87G / 66G / 21G / 77%; all four targets not found.
- [Issue 38](https://github.com/kingcam214/creatorvault-ultrastate/issues/38), run `50806949363`, created 13:05:12 UTC: before and after both report 87G / 66G / 21G / 77%; all four targets not found.
- [Issue 39](https://github.com/kingcam214/creatorvault-ultrastate/issues/39), run `50807183143`, created 13:06:21 UTC: before and after both report 87G / 66G / 21G / 77%; all four targets not found.

The rounded available space fell between the earlier and later groups; these bodies do not establish why. They should not be summed as six cleanup savings. The original reported deletion and the later abort on a missing or small keep-backup guard are recorded separately in [issues 26 and 50](./207_GITHUB_ISSUES_26_49_50_20261228.md).
