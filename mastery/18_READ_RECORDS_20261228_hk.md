Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full-file records for three historical application-shell backups

# `client/src/App.tsx.bak_prerestore` — 31,792 bytes, 503 lines

**READ; DEAD tracked backup / historical route intent, not deployment proof.** This earlier application shell contains a large number of commented page imports and routes (`:1-237,248-478`), while still mounting the old CreatorTools page at `/creator/tools` (`:280`) and several Greatest Show profile pages (`:378-396`). It wraps the router in theme and authentication providers (`:486-502`). The current application instead redirects `/creator/tools` to the video studio (`client/src/App.tsx:405`), so this backup must not be used as evidence of the current route. No specific runtime defect is established from this inactive file; no historical deployment or browser behavior was verified.

# `client/src/App.tsx.bak_preimports` — 39,675 bytes, 675 lines

**READ; DEAD tracked backup / historical restoration attempt, not deployment proof.** This shell imports many previously omitted pages (`:163-334`) and defines routes including Vault Remix (`:527`) and Apparel Lab (`:585`), whereas the current App redirects those retained interfaces. Both `ChicaLoyaltyCommand` and `MyLoyaltyPortal` have duplicate active imports (`:154,177` and `:155,281` respectively); if this backup were compiled as a TypeScript module those duplicate bindings would conflict. The V3 cockpit and Chuuch members routes remain commented (`:611,646`). Its name and contents do not establish it was ever deployed; this inactive backup was not compiled or run.

# `client/src/App.tsx.bak_preorphans` — 39,693 bytes, 676 lines

**READ; DEAD tracked backup / historical restoration attempt, not deployment proof.** This variant includes DebugOverlay and other shell/import additions (`:4,48-49,61,80,90,107,341,391-392`), makes the V3 cockpit route active (`:612`), and still comments out the Chuuch members route (`:647`). Duplicate active bindings remain for `ChicaLoyaltyCommand` (`:154,177`) and `MyLoyaltyPortal` (`:155,281`); the `/king/emma` route also appears twice (`:505,587`), producing ambiguous maintenance even if the router chooses one first. It differs from `App.tsx.bak_preimports` and must be interpreted separately; neither file establishes current routing or an actual release. No compilation or runtime test was performed.
