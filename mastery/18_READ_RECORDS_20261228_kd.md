Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of static client fonts, route inventory and historical release marker

# `client/public/fonts/visual-dna-fonts.css` — 6,792 bytes

**REAL static font stylesheet; browser delivery UNVERIFIED.** It declares Bebas Neue Latin-extended and Latin font faces (`:1-18`), DM Sans faces at weights 300–700 using the same two subset files (`:19-108`), and Space Mono at weights 400 and 700 with Vietnamese, extended and Latin subsets (`:109-162`). It uses local `/fonts/` asset paths and `font-display: swap`. `client/index.html:12` includes this stylesheet, and `client/public/fonts/font-source-manifest.json` and the three accompanying OFL files document provenance and licenses. No font-load error or actual live browser rendering is established.

# `client/public/manus-routes.json` — 16,269 bytes

**REAL static route inventory; availability and functioning UNVERIFIED.** The entire JSON contains 351 distinct route strings, with no duplicate exact strings. It inventories root, release, development and admin paths (`:4-26`); Body Cinema and creator paths (`:73,169-229`); Greatest Show paths (`:364-427`); checkout, payout, social and streaming paths (`:652-715,766,841-868`); and VaultLive/VaultX/Video OS variations (`:925-1045`). Parameterized and similarly named legacy paths also appear. This static list is not itself the client router, authentication/entitlement proof or proof that any visitor can open a working page. Actual routes and server behavior must be compared against `client/src/App.tsx` and the relevant router/service records. No duplicate-string error is present; completeness and live availability remain unverified.

# `client/public/release.json` — 21 bytes

**UNVERIFIED historical static release marker.** Its sole JSON field contains the abbreviated commit `2500ac5` (`:1`). It differs from the pinned main source commit and is not a current `/__release` response or evidence of a deployed release; historical marker generation and use must be traced before treating the difference as a defect. No runtime error established.
