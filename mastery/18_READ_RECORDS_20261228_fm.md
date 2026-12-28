Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full-file records for presentation tools, demos, design and feature-status pages

# Five full-file records

## `client/src/pages/PresentationBuilder.tsx`

**Status: REAL retained API-connected text-generation UI; downloadable presentations and live operation UNVERIFIED.** It collects deck and single-slide instructions, calls `presentationBuilder.buildPresentation` and `generateSlideContent`, displays returned text and queries templates/recent packages (`:27-60,91-130`). Its import is commented and both builder URLs redirect to owner content (`App.tsx:274,458-459`); the backend is independently mounted (`server/routers.ts:934`).

**Contradiction:** it advertises sendable decks and a production deck (`:64-70`), but the backend produces text and a report, not a slide file or prospect delivery. It writes the offer price/default to a report field called revenue impact without proof of a sale and may attempt table creation/alterations on request ([router record](./18_READ_RECORDS_20261228_cn.md)). The page displays that field as impact (`:104-106`), which is not proof of earned money. No provider, database, generated file or presentation was tested.

## `client/src/pages/PresentationEmpire.tsx`

**Status: MIXED retained, unmounted API-calling cockpit with overstated delivery claims.** It separately contains the same package generation, listing, sales-marking and display pattern as `PresentationEmpireCockpitImpl` (`:19-100`; compare [record](./18_READ_RECORDS_20261228_fl.md)); its App import is commented (`App.tsx:263`). It calls the separately mounted `presentationEmpire` API, not the cockpit file. Its claimed real scrape/render/notification and Challenge results exceed the backend evidence; the renderer is a stub, scraper interface mismatches and sales-marking does not verify a provider payment ([router record](./18_READ_RECORDS_20261228_bc.md)). Query failures can appear as zero/empty results (`:29-30,59-65,92`). No live behavior, payment or abuse was proven.

## `client/src/pages/Demos.tsx`

**Status: REAL routed page displaying declared example media; media availability and prior acceptance UNVERIFIED in this audit.** `/demos-home` mounts it (`App.tsx:293,649`). It directly displays the registry's motion-flyer video and campaign-image paths and links to their respective tools (`:4-33`); it calls them real and accepted (`:8-10,17-19,26-30`). Those registry entries themselves declare approved/ready/certified fields (`homepageMediaRegistry.ts:140-180`), but the page does not invoke the registry's certification predicate and neither source text nor flags independently proves the media loaded, was reviewed, or was accepted. The page says no finished Body Cinema video is shown because a source-video model is unavailable (`:36-38`), which is a historical source claim, not a fresh provider check. No site, asset or provider was accessed.

## `client/src/pages/DesignDepartment.tsx`

**Status: MIXED retained visual UI; quick generator contract BROKEN in inspected source; page unmounted.** It holds prompt/style locally, links to a grid of design tools and always renders a static no-designs panel (`:6-20,35-73`). Current `/design-department` redirects to owner content and the import is commented (`App.tsx:43,382`). It calls an optional-looking `designDepartment.generateDesign` mutation (`:9,47-49`), but the mounted router defines `generateDesignBrief`, `getDesignAssets` and `generateColorPalette`, not `generateDesign` (`server/routers/designDepartment.ts:7-64`). A dynamic RPC proxy may still expose the access chain, so this source mismatch does not prove the fallback is selected; it does mean the shown server contract does not provide that method. It displays no generated output. No button or provider was exercised.

## `client/src/pages/ProofGate.tsx`

**Status: REAL retained display over a static status registry; independent proof and mounted-page status UNVERIFIED.** It queries `proofGate.getAllFeatures` and divides returned labels into fully functional, partial and not real, including missing requirements (`:3-95`). The API is public and reads the in-memory constant (`server/routers/proofGate.ts:1-20`, [registry record](./18_READ_RECORDS_20261228_ax.md)); the page has no independent feature tests, and its headings cannot prove current production reality. Absent query data, including a failed query, produces three zero counts (`:4-8`). The App import is commented and `/proof-gate` redirects to the dashboard (`App.tsx:122,492`). No site or test was run.
