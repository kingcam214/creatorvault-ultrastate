Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full-read records for creator forms, workspace assertions and visual route placeholders

## `client/src/pages/CreatorDashboard.tsx` — 19,059 bytes

**Status: DEAD as a current App route, retained real API form calls; operation UNVERIFIED.** Prior App backup mounted it at `/creator`, while current `client/src/App.tsx:404` redirects `/creator` to the video studio. The page has forms for marketplace products, university courses and service offers (`:12-144,168-465`), with local input checks and mutation toasts. The product form submits `price` but not `priceAmount` or `publishOption` (`:16-24,100-111`); the current marketplace mutation requires both `priceAmount` and `publishOption` (`server/routers/marketplace.ts:90-98,139-144`). If mounted unchanged against that contract, schema validation should reject this product input; the `@ts-ignore` suppresses a type complaint, not validation. Course and service handlers have separate backend contracts (`server/routers.ts:757-773,803-821`). Copy about buying and receiving (`:151-159,175-180`) is not proof of checkout, fulfillment or payout. No mutation was executed.

## `client/src/pages/CreatorToolbox.tsx` — 2,731 bytes

**Status: DEAD as current toolbox route; static link directory.** It renders eight hard-coded tool descriptions and links (`:5-79`) but calls no APIs. `App.tsx:407-408` redirects both former toolbox routes to the creator video studio; only a listed viral-optimizer route was separately observed mounted at `App.tsx:417`. Statements about optimization, generation or distribution (`:8-53`) do not establish those capabilities work.

## `client/src/pages/CreatorWorkspace.test.tsx` — 2,044 bytes

**Status: SIMULATED test source; NOT YET RUN.** Three tests check a blank workspace and URL encoding, ready/hosted/ordinary video source eligibility with synthetic objects, and source-string assertions concerning the workspace project table (`:10-56`). The five screener-masked lines at `:52-56` were reviewed in memory as nonsecret source-fragment assertions; they do not execute a database query. The page itself was previously read. These tests do not show that a creator saved a workspace or produced a trailer.

## `client/src/components/VisualCommandSurface.tsx` — 7,872 bytes

**Status: SIMULATED promotional/static surface shared by many retained pages; consumer reachability varies.** Its prop changes title/lane (`:1-4,42-55`); the component renders fixed video/image paths, hard-coded output and command labels and marketing copy (`:6-40,59-130`). It has no API calls, input controls or implementation of ingest, directing, package creation, safety checks or money routing. The copy 'live output stack' and implied included pipeline (`:71-79,113-126`) therefore is presentation, not proof of those outputs. Asset availability and actual routed consumers were not tested. A source search found 110 referencing page files; this count is inventory, not a full read or a claim that all are reachable.

## `client/src/pages/CreatorPublicTiers.tsx` — 246 bytes

**Status: DEAD as a current direct App route; SIMULATED page.** Seven-line wrapper displays the shared `VisualCommandSurface` with a public-tiers title (`:1-7`); it has no tier query, prices, purchase or entitlement logic. An older App backup mounts it, but the current App's import is commented (`App.tsx:229`). Its title does not prove public membership tiers.

## `client/src/pages/CreatorVaultAyiti.tsx` — 243 bytes

**Status: DEAD as the current regional route; SIMULATED page.** Seven-line wrapper passes the Ayiti title to `VisualCommandSurface` (`:1-7`), without Haitian-specific transactions or content logic. Current `/vault-ayiti` redirects to the studio (`App.tsx:647`); a rendered title is not a functioning regional revenue system.

## `client/src/pages/CreatorVaultDominicana.tsx` — 258 bytes

**Status: DEAD as the current regional route; SIMULATED page.** Seven-line wrapper passes a Dominicana title to the same static surface (`:1-7`). Current `/dominicana` redirects to the studio rather than mounting this component (`App.tsx:621`); its lane label is not proof of Dominican-specific sales or compliance.

## `client/src/pages/HollywoodCreatorDashboard.tsx` — 267 bytes

**Status: DEAD as the current route; SIMULATED page.** Seven-line wrapper supplies a Hollywood dashboard title to the static surface (`:1-7`); it fetches no creator dashboard data. `/hollywood-creator-dashboard` currently redirects to `/dashboard` (`App.tsx:613`). No live result was checked.
