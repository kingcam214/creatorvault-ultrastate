Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full-read records of small generated JavaScript chunks

Each file below was opened in full; line citations are in that individual file. These are REAL checked-in built code, but loading, current deployment and behavior in a browser are UNVERIFIED. The similar `dist.prev` and `public` versions are byte-distinct unless noted; matching purposes do not establish which build is served. No live app was run.

# `dist.prev/public/assets/clone-D_4witT3.js` — 92 bytes
Exports a graph-cloning wrapper using depth 4; imports its historical graph chunk (`:1`). No independent defect established.

# `public/clone-nwg3z0Zb.js` — 92 bytes
Exports the same depth-4 graph wrapper but imports a differently hashed graph chunk (`:1`); it is byte-distinct from the historical wrapper. No live behavior established.

# `dist.prev/public/assets/channel-CaQ6wWUK.js` — 115 bytes
Imports its historical Mermaid core and exports a wrapper that parses a color/channel and rounds the selected value (`:1`). No independent defect established.

# `public/channel-zDXQz2NB.js` — 115 bytes
Exports the corresponding parse/round color-channel wrapper against a differently hashed Mermaid core (`:1`). It is byte-distinct; no browser result established.

# `dist.prev/public/assets/chunk-QZHKN3VN-MJPOI1Vt.js` — 193 bytes
Defines and exports a small imperative state class whose constructor and reset call the supplied initializer (`:1`); imports historical Mermaid core. No independent defect established.

# `public/chunk-QZHKN3VN-DHyu7T3L.js` — 193 bytes
Defines the same initialize/reset class against a differently hashed Mermaid core (`:1`). Bytes differ; deployment and runtime are unverified.

# `dist.prev/public/assets/chunk-4BX2VUAB-CJ7LOMuT.js` — 227 bytes
Exports Mermaid common-database population: optional accessible description/title and diagram title are passed to available setters (`:1`). Imports the historical core; no independent defect established.

# `public/chunk-4BX2VUAB-CzY3iQRJ.js` — 227 bytes
Exports the same common-diagram metadata helper while referencing the public build's differently hashed core (`:1`). Bytes differ and no running behavior is established.

# `dist.prev/public/assets/chunk-55IACEB6-DEsU0_6z.js` — 235 bytes
Exports a diagram-element selector that chooses a sandbox iframe document body or the normal body, then selects an ID (`:1`); imports historical Mermaid core. No independent defect established.

# `public/chunk-55IACEB6-RxThWzxw.js` — 235 bytes
Exports the analogous sandbox-or-body Mermaid selector against the public core (`:1`). It is byte-distinct from the old copy; runtime scope is unverified.

# `dist.prev/public/assets/chunk-FMBD7UC4-BOL6QjBP.js` — 366 bytes
All 15 lines were read. Exports a function returning consolidated icon-label CSS; imports historical Mermaid core (`:1-15`). No independent defect established.

# `public/chunk-FMBD7UC4-B3ERGV_E.js` — 366 bytes
All 15 lines were read. Exports the same icon-label CSS but imports the differently hashed public Mermaid core (`:1-15`). Bytes differ; not proof of rendering.

# `dist.prev/public/assets/chunk-QN33PNHL-D1PtPR2G.js` — 506 bytes
Exports an SVG viewport setup helper using a bounding box, padding, width/height and viewBox; imports historical Mermaid core (`:1`). No independent defect established.

# `public/chunk-EDXVE4YY-CYwYTxE2.js` — 506 bytes
Exports the corresponding SVG viewport and bounding-box helper with a different core import and file name (`:1`). It is byte-distinct; no browser rendering was tested.

# `dist.prev/public/assets/codeowners-Bp6g37R7.js` — 547 bytes
Exports a frozen syntax-highlighting grammar for CODEOWNERS comments, patterns and owners (`:1`). It is not the repository's actual ownership or access policy. The public copy below was separately opened and matches full bytes.

# `public/codeowners-Bp6g37R7.js` — 547 bytes
Exports the same frozen CODEOWNERS syntax grammar (`:1`); its entire contents were separately opened and are byte-identical to the historical build copy. This file is presentation grammar, not authorization policy.

# `public/stateDiagram-v2-QKLJ7IA2-Dn7Usopr.js` — 560 bytes
Builds a Mermaid state-diagram object from parser, renderer, styles and a new database instance, importing public bundle dependencies (`:1`). It is not itself evidence any diagram was displayed.

# `dist.prev/public/assets/stateDiagram-v2-4FDKWEC3-SVwBLOR5.js` — 589 bytes
Builds an analogous Mermaid state-diagram object, importing the older bundle including its vendor chunk (`:1`). It is byte-distinct from the public version; no runtime comparison performed.

# `dist.prev/public/assets/min-hj1fuW0T.js` — 594 bytes
Exports generated collection mapping, minimum-selection and uniqueness helpers; imports `_baseUniq` and historical Mermaid core (`:1`). No independent defect established and caller use remains unverified.
