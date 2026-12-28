Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full-file records for the continuity timeline and shared feedback UI

# Timeline and feedback

## `client/src/components/video-studio/VideoStudioTimeline.tsx`

**Status: REAL client preview and local timeline direction; final edited output UNVERIFIED.** It derives cumulative segment starts and cut markers from chain durations (`:54-78`), shows supplied segment frame references, and draws the active supplied video to a canvas with local overlays (`:80-108,156-202,283-310`). It synchronizes preview video and selected local audio, exposes a scrubber, renders segment/beat/overlay tracks and lets the user snap visual markers to detected beats (`:204-268,321-569`). The screen correctly notes that render state is not owner acceptance (`:393-396`).

**Connections:** `/studio/video` mounts `VideoStudioTimelinePage` (`client/src/App.tsx:410`), which supplies chain, local audio and overlay state (`VideoStudioTimelinePage.tsx:272-283`). The component imports the beat and overlay helpers ([records](./18_READ_RECORDS_20261228_fi.md)); chain creation and rendering are separate from these local controls ([page record](./18_READ_RECORDS_20261228_fb.md)).

**Errors and contradictions:** `snapAllCuts` changes `cutMarkers` (`:263-267`), but active segment choice still uses original segment starts/durations (`:129-144`) and the routed parent does not supply the optional `onCutsChange` callback (`VideoStudioTimelinePage.tsx:274-283`); displayed snapped cut positions are not shown changing playback or being saved. The detector has independently reproduced silent-onset and cut-order errors ([diagnostic](./20_OFFLINE_CHECKS_20261228_v.md)). The source sets `muted={!audioUrl}` (`:284-290`): without selected audio the video element is muted, while selecting separate audio makes it unmuted; an original soundtrack may therefore be silent in the first case and play alongside selected audio in the second. Actual media playback, sound mixing, browser canvas/CORS behavior and rendering were not tested. `formatTimelineTime` is minutes:seconds:hundredths (`:46-51`), not a frame-based timecode.

## `client/src/components/feedback/EmptyState.tsx`

**Status: REAL presentation component.** It displays a configurable title and description with default no-data copy and an icon (`:3-21`). It is exported by the feedback barrel (`index.ts:3`). It has no data fetch, retry, or distinction between a genuinely empty result and a caller that masks a failed query; any such distinction depends on the caller. No browser check was made.

## `client/src/components/feedback/ErrorFallback.tsx`

**Status: REAL presentation and local actions.** It displays an `Error` message or supplied string, otherwise a generic message, offers an optional retry callback, and provides a full page reload (`:4-49`). The feedback barrel exports it and the app `ErrorBoundary` uses it ([record](./18_READ_RECORDS_20261228_fi.md)). Raw error messages are displayed without additional sanitization in this component; whether they contain sensitive information depends on the error. It does not prove a failed operation was retried successfully.

## `client/src/components/feedback/LoadingSpinner.tsx`

**Status: REAL visual loading indicator.** It renders a configurable message and animated icon, choosing a full-screen or inline layout and setting `role=status` with polite live announcements (`:3-24`). The barrel exports it (`index.ts:1`). It does not check whether any work is running or completed.

## `client/src/components/feedback/index.ts`

**Status: REAL export barrel.** It re-exports `LoadingSpinner`, `ErrorFallback`, and `EmptyState` (`:1-3`), making the individual components available through the shared feedback import used by `ErrorBoundary`. It contains no additional handling, backend connection, or evidence of runtime success.
