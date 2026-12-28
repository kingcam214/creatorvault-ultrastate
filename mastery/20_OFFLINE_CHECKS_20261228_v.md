Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Socket-blocked synthetic checks of video timeline beat logic

# Beat detection and boundary ordering

The pinned `client/src/components/video-studio/audioBeatDetector.ts` was read from Git into memory, transpiled with the isolated lockfile-installed TypeScript package, and evaluated in a Node VM. Linux seccomp denied network socket creation; the process used an empty temporary HOME. No app, browser, database, provider, real audio or production media was contacted. This was a new diagnostic, not the original Vitest suite.

| Synthetic input and expected property | Actual result | Result |
|---|---|---|
| Six seconds of zero-valued PCM, 1,000 Hz, frame size 40, hop 20, minimum separation 0.2 seconds, sensitivity 0.5; expect no onsets | Threshold 0, **30** onsets, first at 0.02 seconds with strength 0 | FAIL |
| Ordered original cuts 1.0 and 1.1 seconds, one onset at 1.3 seconds, tolerance 0.35; expect increasing cut times | Returned **1.3, 1.1** seconds | FAIL |

The first follows from non-strict threshold/local-maximum comparisons on a zero plateau (`audioBeatDetector.ts:86-105`). For the second, the later cut falls back to its original time after rejecting a duplicate/backward snap without ensuring that original is after the already-snapped prior cut (`:248-270`). This contradicts the stated cut-order guarantee even when the original cuts are sorted. The routed timeline's actual segment lengths and real audio determine reachability; no production failure is established. The existing four-case timeline test uses positive impulses and one cut, not these cases (`__tests__/VideoStudioTimeline.test.tsx:86-120`).
