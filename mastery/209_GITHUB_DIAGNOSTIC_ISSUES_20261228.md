Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full historical diagnostic, preflight and Body Cinema issue readings

Each issue below was individually opened in full with its comments endpoint on 2026-12-28; all were open, created by `github-actions[bot]`, and had no comments. The contents report past observations, not checks performed during this audit.

## [Issue 23](https://github.com/kingcam214/creatorvault-ultrastate/issues/23) — disk diagnostic, run 50711669545

At 2026-12-21 02:04:24 UTC its `df` reports 87G total, 84G used, 2.6G available and 98% used; inode use was 6%. Its depth-three listing identifies `/opt/backups/app` as 27.77 GB, `/root/creatorvault` 15.97 GB, `/var/lib/containerd` 9.21 GB, the runner 5.49 GB and database storage 1.45 GB. It lists one runner release folder as 2.80 GB. `/var/lib/docker` appears as 0.52 GB in one listing and 6.27 GB in another; differing methods or timing may explain this, but the issue does not explain the mismatch. The listing is not a deletion authorization, proof that any backup is usable, or a present disk measurement.

## [Issue 27](https://github.com/kingcam214/creatorvault-ultrastate/issues/27) — diagnostic 3, run 50800354387

At 2026-12-21 12:26:34 UTC it reports 23G available, a running production Actions runner and about 893 MiB available memory. Release state `176330d...` reports `CONSOLIDATED_TRANSACTION_HEALTH_HTTP_403` at phase `migrating`; state `721fb16...` reports verified but explicitly says no production test accounts or authenticated writes. Its December 20 and 21 backup-verification log excerpts report no recent app backup, remote checking skipped because rclone was not configured, and verification failed; they say a recent MySQL backup was found. This is evidence of an alert and a skipped check, not evidence that no independent backup existed elsewhere.

## [Issue 30](https://github.com/kingcam214/creatorvault-ultrastate/issues/30) — diagnostic 4, run 50800973498

At 12:30:19 UTC on December 21, the diagnostic looked for a policy source file absent from the installed app directory, obtained an empty origin and reported HTTP `000curl-failed` for three user agents. It does not establish that the public site actually returned HTTP 000; the probe did not obtain its intended origin.

## [Issue 32](https://github.com/kingcam214/creatorvault-ultrastate/issues/32) — diagnostic 5, run 50801836339

At 12:35:19 UTC, the historical public-origin probe reports Python's user agent receiving HTTP 403 and Node and a browser-like release-check agent receiving HTTP 200. The response says Cloudflare for the 403; it does not explain Cloudflare's rule. Its release-marker output identifies `721fb16...` but is itself cut off mid-field in the issue body. This is a historical differential, not current health or a complete release proof.

## [Issue 34](https://github.com/kingcam214/creatorvault-ultrastate/issues/34) — backup gate zero, run 50805552739

Created 12:57:05 UTC on December 21. It reports HTTP 200 and the `721fb16...` marker, alongside state `CONSOLIDATED_TRANSACTION_FAILED`, phase `migrating`, for `529e6daa67cff914ef5e8426d2c18ec0198b8190`. The phase label alone does not show a database migration ran or that data changed.

## [Issue 36](https://github.com/kingcam214/creatorvault-ultrastate/issues/36) — diagnostic 6, run 50806450819

At 13:02:21 UTC on December 21 it reports 21G available, the `721fb16...` marker, no matching transaction subdirectories and two files in the `529e6da...` controller folder. The issue's journal excerpt reports the release supervisor started at 12:55:38 UTC and exited status 1 at 12:55:42; it also records the historical deployment command and other diagnostic/test commands. This supports a supervisor failure but does not establish the underlying exception. The release-marker excerpt is truncated in the issue itself. A missing matching transaction subdirectory does not mean the parent transaction folder was absent.

## [Issue 37](https://github.com/kingcam214/creatorvault-ultrastate/issues/37) — diagnostic 7, run 50806949326

At 13:05:07 UTC on December 21 it repeats the supervisor start and exit-code failure for `529e6da...`, with peak 290.3M memory, and reports failed listings for wildcard-named paths. The following issue 40 lists many such paths, so the wildcard listing failure must not be interpreted as proof all release folders or state files were absent.

## [Issue 40](https://github.com/kingcam214/creatorvault-ultrastate/issues/40) — diagnostic 8, run 50807183088

At 13:06:26 UTC on December 21 it lists the `529e6da...` state file and controller directory, the parent `.cv-transactions` directory, older state, stage and control entries, and the consolidated-release backup directory. Its newest transaction-folder section is empty. The parent directory's existence is compatible with issue 36 finding no matching child folders and contradicts treating issue 37's failed wildcard listings as proof that every such path was missing. The listing supplies names and dates, not contents, health or safe-deletion status.

## [Issue 41](https://github.com/kingcam214/creatorvault-ultrastate/issues/41) — read-only deploy diagnosis, run 50808884609

Created 13:15:40 UTC on December 21. The body identifies the examined worker by hash and size, reports layout and 501-entry live/candidate immutable scans as OK, and then reports a dependency-manifest `FileNotFoundError` with the last symbolic link `.bin/intent` resolving as missing. It supports a specific missing-link failure in that diagnostic; it does not by itself establish every earlier or later deployment failure had the same cause.

## [Issue 42](https://github.com/kingcam214/creatorvault-ultrastate/issues/42) — full release preflight, run 50823164178

Created 14:33:05 UTC on December 21 for patched worker `f9b423c60bca9f34b0aed1b883673d71084f4946`. Its pre-stop scan reports path, PM2, HTTP, marker, manifest, media and capacity checks passing, requiring 1,577,617,610 bytes with 21,612,048,384 bytes free and 11,390 inodes with 11,048,380 free. The body explicitly says no transaction directory, stop, copy, exchange or notification occurred. An `OVERALL PASS` on that preflight is not a completed release, authenticated journey or current capacity finding.

## [Issue 44](https://github.com/kingcam214/creatorvault-ultrastate/issues/44) — Body Cinema Phase A inspection, run 50844101135

Created 16:17:36 UTC on December 21. It reports release HTTP 200 and SHA `90ac084...`; endpoint probes returned HTTP 405 or 401, and three playback routes returned 401 with private/no-store reported. It reports the selected lifecycle tables and columns present, and `accepted_master_bound_record_exists: false` for its historical query. These endpoint responses and metadata are not proof of working rendering, playback or accepted output, and the false result is limited to that query at that time. Runner Node/FFmpeg versions, about 1.016 GB available memory and 17,918,779,392 free bytes are also reported.

## [Issue 46](https://github.com/kingcam214/creatorvault-ultrastate/issues/46) — first storage inspection, run 50906311932

Created 21:44:07 UTC on December 21 for main `90ac084...`. Rather than schema results, its body returns the exact error code `DATA90ac0841fe02a65aecc96923b25226c79d3fa3a5_METADATA_UNAVAILABLE`. It does not explain why. The later separate [issue 47](./208_GITHUB_ISSUES_24_25_47_20261228.md) contains the reported schema metadata; the failed first attempt must not be counted as successful evidence.
