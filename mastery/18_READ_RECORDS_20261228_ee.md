Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Client fan, earnings and creator-video entry points plus their tests

## `client/src/pages/FanSubscribe.tsx` — 1,754 bytes

**Status: PLANNED/closed static screen.** Mounted for `/subscribe/:creatorId` at `client/src/App.tsx:446`; it offers no price, checkout, access or membership mutation and links to VaultX (`:3-16`). Broad assurances about the whole platform (`:8-12`) are not evidence that all other payment paths are blocked. No live result checked.

## `client/src/pages/CreatorEarnings.tsx` — 11,183 bytes

**Status: REAL source UI and API calls; balances and transfers UNVERIFIED.** Mounted at `App.tsx:414`; requests balance, history and rails (`:23-25`) and exposes a payout request with payment details when the returned available balance reaches $10 (`:26-60,133-209`). The router checks a logged-in user (`server/routers/payouts.ts:14-30,43-51`); service source creates a payout request and moves recorded available balance into pending (`server/services/payoutService.ts:165-209`). This contradicts any broad reading of `PayoutSetup.tsx:8-12` that no payout details can be collected anywhere. A submitted request or `processing` status is not a verified external transfer. While data is absent on load or failure, the page renders $0 and may claim nothing has landed (`:26,96-110,248-251`), without distinguishing query error. No financial data was accessed or changed.

## `client/src/pages/greatest-show/FanSubscription.tsx` — 14,947 bytes

**Status: SIMULATED historical offer UI; source route closed.** Hardcodes four monthly tier amounts, benefits and example price IDs (`:16-85`) and advertises Stripe billing, access, subscriber counts and other benefits (`:118-124,284-321,328-335`). Subscribe handler only emits toasts and logs; it has a TODO and no payment integration (`:95-104`). The current source App imports this file but redirects `/greatest-show/subscribe` to `/` instead of mounting it (`App.tsx:165,552`). Its marketing claims are not evidence of a purchase, actual audience or promised service.

## `client/src/pages/greatest-show/SubscribeSuccess.tsx` — 287 bytes

**Status: PLANNED generic visual surface; source route redirected.** Wraps `VisualCommandSurface` (`:1-7`) without checkout, entitlement or payment checks. Although imported, `App.tsx:715` redirects its old success path to `/`; no actual success is established.

## `client/src/pages/AdminTips.tsx` — 2,359 bytes

**Status: REAL API-backed confirmation UI; tip outcome UNVERIFIED.** Routed at `App.tsx:506`; queries pending tips and calls confirmation using the selected ID (`:7-21,40-62`). Server handlers use `adminProcedure` (`server/routers/vaultLive.ts:281-292`), unlike manual payment's login-only guard. This page asserts 85% creator share (`:52-54`) and a confirmation toast but does not independently verify incoming money or actual payout. An undefined/failed query renders the same empty state as no pending tips (`:34-37`).

## `client/src/pages/CreatorVideoStudio.tsx` — 15,684 bytes

**Status: REAL source selection/navigation UI; actual media and render UNVERIFIED.** `/creator/video-studio` mounts it (`App.tsx:409`). It reads up to 120 media records, filters by hosted URL, media facts, original upload and excluded naming patterns (`:19-56,88-109`), plays a source URL (`:197-230`), embeds direct intake and passes the chosen ID to Body Cinema, Caption Stage or Trailer Maker (`:113-141,268,272-353`). The badge says VERIFIED VIDEO (`:243-246`) but this client filter checks supplied metadata and strings, not source bytes or playback. A newly uploaded `selectedAsset` is preferred over filtered results (`:111,136-141`); server qualification must not be inferred from the UI. The creation-room descriptions are intentions, not proof of a render.

## `client/src/pages/CreatorVideoStudioSourceIntake.test.tsx` — 3,200 bytes

**Status: SIMULATED static/pure test, NOT YET RUN.** All 97 lines and masked non-sensitive assertions were inspected. Uses server-side React rendering and a synthetic upload-response object, checks missing/unverified receipt rejection, media ID mapping, trailer handoff and literal server-source contract strings (`:13-31,33-96`). It does not send a file, read a real receipt, play footage or perform a browser workflow. Imports `CreatorSourceVideoIntake` and reads `server/routers/mediaAssets.ts` locally; isolated execution requires the same source file and dependency/alias review.

## `client/src/pages/BodyCinemaLifecycle.test.tsx` — 5,259 bytes

**Status: SIMULATED static/pure test, NOT YET RUN.** All 162 lines and masked non-sensitive assertions were inspected. Uses synthetic assets and SSR to test UI candidate rules, awaiting-candidate output absence, accessible persistent error presentation and escaped error text; source-text assertions check lifecycle calls and absence of selected older calls (`:13-161`). It imports the much larger `VaultXDrop` UI, so the full transitive import graph must be isolated and reviewed before running. Source-string assertions and synthetic rendering do not prove the render, consent, owner review, payment or live site.
