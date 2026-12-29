Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-29 UTC | Purpose: Record full metadata reads and the successful release following the Body Cinema fixture failure

# Eight individually opened GitHub run records

Each row below was individually opened through the full GitHub run metadata API, and all available job/system log ZIP entries for these runs were separately opened in full with sensitive lines withheld. The run SHA identifies the workflow-triggering push; the two hosted tests explicitly checked out the different candidate noted in [the failure record](./231_FAILURE_LOG_LEARNING_20261229.md). All eight are completed push events, attempt 1. The table is a read record, not a substitute for the remaining 1,220 starting runs.

| Run, UTC created | Branch and workflow SHA | Result and substantive interpretation |
|---|---|---|
| [50906311932](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/50906311932), Dec 21 21:44:03 | `ops/bodycinema-store-readonly-20261221`, `0fd9f05be834cce9149ad0699dc5cd6ce91f0851` | Failed storage metadata probe; error suppressed, exact cause unknown. |
| [51011944172](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/51011944172), Dec 22 08:34:08 | `ops/body-cinema-hash-tests-04af2292`, `934e76f045950f80c3ccfba51807fd46dbc03a5f` | Failed pnpm setup before testing. |
| [51012115545](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/51012115545), Dec 22 08:35:03 | Same ops branch, `f42123802972a6a997fba0c4488f83117bc88c2d` | Failed source-trace tests due to missing `ffmpeg`; the previous pnpm setup problem had been addressed. |
| [51033744029](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/51033744029), Dec 22 10:26:09 | `ops/body-cinema-pr48-preflight-7000cd94`, `208cdd0a3ad777ee20b3e119363ae068ad95d9e9` | Failed read-only public-release request with `HTTPError`; no status or exact cause logged. |
| [51391872774](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/51391872774), Dec 23 17:15:27 | `main`, `9d6f31606c8ca28a09bcbdf03bf2b63fd35a3bf0` | Production workflow stopped on the HD lifecycle test fixture before build/controller. |
| [51424906457](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/51424906457), Dec 23 19:57:57 | `main`, `428a8bd07744d71464b5879541baa62a41ee0ca6` | Successful follow-up release after PR #51; details and limits below. |
| [51437159977](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/51437159977), Dec 23 21:01:24 | `ops/body-cinema-owner-attest-20261223`, `8de88183a67adcae96567e51422cc3c87ad48ef8` | Failed at configuration before a reported count or grant. |
| [51441639117](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/51441639117), Dec 23 21:24:59 | `ops/body-cinema-owner-attest-retry-20261223`, `2ea90134215424ac18c22211de5d4e8936479788` | Successful historical retry reported 52 grants and zero remaining uncovered creators at that time. |

The metadata includes workflow path, run number, status, actor, source revision, timestamps, head commit and repository identities. No current database or service was accessed. Logs and metadata were read, not rerun.

# The follow-up release is stronger evidence than a green status alone

The complete 1,608-line deploy entry and seven-line system entry of [51424906457](https://github.com/kingcam214/creatorvault-ultrastate/actions/runs/51424906457) were opened. It checked out exactly `428a8bd07744d71464b5879541baa62a41ee0ca6`, and the previously failing Phase A suite reported 10 files and 234 tests passed, including the single native HD lifecycle test. The run also reports a full `pnpm check` invoking `tsc --noEmit`, then builds server and client. Focused TypeScript gates reported dependency diagnostics and explicitly said they did not replace the whole-project check; the later whole-project step completed successfully in this run. The source-trace/renderer and other regression results are historical test results, some using synthetic local fixtures, not live creator output.

At 20:09:33 UTC its final controller output reported `PASS`, the same SHA, `health=HTTP_200`, PM2 online, no signing-key change, and four migrations already applied with zero applied by that run. Crucially it explicitly reported `authenticatedChecks=NOT_RUN`. It recorded a retained rollback root but this log does not independently restore-test it. Thus the log supports a historical successful release/health observation, not proof of login, a real upload, a paid fan transaction, creator payout, a finished real-person media result, present-day health or owner acceptance. It cannot settle a different later release's `INVALID_METADATA` failure.

The diagnostic step earlier reported 20,361,936,896 bytes available on the app filesystem at 19:58 UTC and listed prior state codes including `ENOSPC`, `UNSUPPORTED_DIALECT` and schema mismatch. These are dated observations in a later run's diagnostic list, not a complete independent root-cause analysis of each earlier failed release and not today's disk measurement.
