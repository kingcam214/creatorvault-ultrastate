Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full-file records for video timeline helpers, retained editor components, and shared shell

# Eight full-file records

## `client/src/components/video-studio/BrandOverlayTrack.tsx`

- **Status: REAL for local UI preview; final branding/export UNVERIFIED and not implemented here.** A controlled panel patches an overlay state through `onChange` (`:7-18,142-287`); it offers two animated SVG logo presets, a text lower-third, end card and vignette. `BrandOverlayPreview` draws the logo during the opening 2.4 seconds and an end card in the last 3.5 seconds (`:51-139`).
- **Connections:** the routed `VideoStudioTimelinePage.tsx:14,300` imports this panel, and the timeline component uses its preview and the shared `types`. The page's chain-creation payload does not submit overlay state (see [page record](./18_READ_RECORDS_20261228_fb.md)).
- **Contradiction/limit:** the controls expressly say they are local direction, not a branded exported master (`:162-165,280-284`). They do not demonstrate output branding. No browser or real media was used.

## `client/src/components/video-studio/audioBeatDetector.ts`

- **Status: REAL local analysis and snapping, with demonstrated correctness defects.** File validation accepts audio MIME or listed extensions and limits size to 250 MiB; Web Audio decodes a selected file locally, averages channels, detects RMS novelty peaks, respects cancellation between asynchronous stages and closes its context (`:54-208`). The helper itself uploads no audio.
- **Connections:** the timeline page imports and invokes `analyzeAudioFile` (`VideoStudioTimelinePage.tsx:15,147-150`); the timeline uses the resulting onsets and cut-marker functions. Audio direction is not submitted in the chain-creation payload ([page record](./18_READ_RECORDS_20261228_fb.md)), so a detected beat does not prove a synchronized render.
- **Errors/contradictions:** zero novelty and a zero threshold satisfy the non-strict peak comparisons (`:86-105`), yielding 30 zero-strength onsets from six seconds of synthetic silence. Although the comment promises cut order, the fallback after a rejected later snap does not compare the original time to the previous snapped time (`:248-270`): ascending cuts 1.0 and 1.1 seconds with one 1.3-second onset returned 1.3 then 1.1. See [isolated diagnostic](./20_OFFLINE_CHECKS_20261228_v.md); real audio and production effects are unverified.

## `client/src/components/video-studio/__tests__/VideoStudioTimeline.test.tsx`

- **Status: REAL synthetic test source; not run in this audit step.** Four cases render a two-segment fixture to static markup, check track labels and references, detect two synthetic PCM peaks, snap one nearby cut, and format a time (`:20-125`). The fixture references were masked; the four masked containment assertions were classified in memory as ordinary display labels, not credentials.
- **Connections:** imports the timeline, beat detector, and default overlay state (`:1-18`). Static markup is not browser interaction or a rendered video. It checks one cut and positive impulses, not silent PCM or competing adjacent cuts, so it does not establish the order and silence properties contradicted by the [separate probe](./20_OFFLINE_CHECKS_20261228_v.md).

## `client/src/components/videoeditor/ControlsPanel.tsx`

- **Status: REAL component, apparent unconnected legacy copy; deployed use UNVERIFIED.** Displays elapsed/duration and invokes an optional save callback with a saving indicator (`:4-31`). It declares play, seek and volume props but does not consume or render those controls (`:4-18`).
- **Connections/contradiction:** a pinned-source search of `client/` and `server/` found no other reference to this component by name, so do not infer it is mounted or that Save persists a project. The separate retained legacy editor page and current route are described in [editor record](./18_READ_RECORDS_20261228_fb.md). No playback or saving was tested.

## `client/src/components/videoeditor/MediaPanel.tsx`

- **Status: REAL browser-local picker, apparent unconnected legacy copy; upload/persistence UNVERIFIED.** Chosen browser files become object URLs and entries in local state (`:11-23`); the plus button forwards the URL to an optional add-clip callback, and delete only removes the local list item (`:60-73`). The provided project ID is unused. Object URLs are not explicitly revoked.
- **Connections/contradiction:** the button says Upload and the empty state says files can be added to a timeline (`:42-56`), but this component contains no server upload or persistence. A pinned-source search of `client/` and `server/` found no other reference by component name. This does not establish that all other upload implementations are local-only.

## `client/src/components/videoeditor/VideoPreview.tsx`

- **Status: REAL simple preview component, apparent unconnected legacy copy; playback UNVERIFIED.** It selects only `clips[0]`, assigns one video source, applies play/pause, overlays text and calls a seek callback (`:20-75`). Play rejection is swallowed; audio-track and color-grade props are declared but not used (`:4-15,32-37`).
- **Connections/contradiction:** a pinned-source search of `client/` and `server/` found no other reference by this component name. Multiple clips, supplied audio and grading are not shown as a sequenced or processed preview in this file, and the seek callback's effect depends on its parent. No actual preview was run.

## `client/src/components/AppHeader.tsx`

- **Status: REAL shared navigation UI; individual destinations and production availability UNVERIFIED.** It consumes authentication and canonical navigation definitions, renders desktop and mobile links, locally toggles the mobile menu, and hides itself on login/register/signup (`:12-31,50-197`). Authenticated users see workspace/studio links; client-side owner controls are displayed for `king` or `admin` (`:65-87,140-190`).
- **Connections/limit:** `client/src/App.tsx:55,360` mounts it outside immersive creator-world paths. UI role checks are presentation, not proof of server-side authorization, working destinations or a deployed route. No navigation was exercised.

## `client/src/components/ErrorBoundary.tsx`

- **Status: REAL client render-error handling; telemetry receiver and runtime delivery UNVERIFIED.** On a React render error it logs to the browser console and posts the error message, up to 2,000 characters of component stack, and the full current `window.location.href` to `/api/client-error`; it ignores request errors and renders a retry fallback (`:19-55`). `client/src/App.tsx:12,736-749` wraps the app with it.
- **Risk/contradiction:** full URLs can contain sensitive query or fragment material, depending on the visited route; actual logging, receipt or disclosure is not established. A literal pinned-source search of `client/` and `server/` found the endpoint string only in this component, not a matching receiver there; a differently constructed or external receiver remains possible. No request was made.
