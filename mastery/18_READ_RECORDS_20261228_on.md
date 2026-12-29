Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-29 UTC | Purpose: Individual full reads of Move, Ishikawa and GraphQL generated assets

# `dist.prev/public/assets/move-Bu9oaDYs.js` — 17,331 bytes

UNVERIFIED retained generated Move language highlighting grammar, fully opened at `:1`, blob `636b634a83c7fab0a0f677cf9ab10935c9a68648`. It exports declarative rules for modules, structs, resource methods, comments, expressions, literals and specifications to a syntax-highlighting consumer; it is not a Move runtime or a blockchain integration. `:1` references a local `#address_literal` rule absent from its own repository definitions, a potential highlighting gap whose effect has not been tested. No product-document contradiction identified.

# `public/move-IF9eRakj.js` — 17,505 bytes

UNVERIFIED public generated Move grammar, independently fully opened at `:1`, distinct blob `ee0b097d7609c87d59fc5b544093c61ee3abc953`. Like the retained copy it exports syntax rules and references an undeclared local `#address_literal`; actual highlighting and use are untested. Unlike the older copy it includes a general double-quoted string rule and broader byte-string matching. These are build differences, not evidence of a product feature; no product-document contradiction identified.

# `public/ishikawaDiagram-UXIWVN3A-DkGmtf-f.js` — 17,638 bytes

UNVERIFIED generated Mermaid Ishikawa/fishbone diagram module, fully opened at `:1–70`, blob `66f64eff21bf73c76ade065a5fb197db9e1eba1e`. It imports Mermaid helpers and other bundled chunks, parses indented text into a sanitized hierarchy, lays out cause branches and renders SVG with optional hand-drawn styling; `:7–69` supplies theme-dependent CSS and `:70` exports the diagram. The broad sensitive-context hits on `:3,4,6` were parser-token property/error labels, not credential values; those entire lines were separately opened with that generic label substituted. No credential-shaped match was found by the scoped screener. The actual integration, rendering behavior and browser safety are untested; no product-document contradiction identified.

# `dist.prev/public/assets/graphql-ChdNCCLP.js` — 18,002 bytes

UNVERIFIED retained generated GraphQL highlighting grammar, fully opened at `:1`, blob `f5d88c9f4c19b947ed9b793345b9095244e39865`. It imports JavaScript, TypeScript, JSX and TSX grammar modules, exports their rules plus GraphQL highlighting for operations, schema, types, fields and fragments; it is not a GraphQL endpoint or query executor. The grammar references local `#graphql-object-type` and `#literal-quasi-embedded` rules absent from its own repository definitions; actual resolution and visual impact depend on the consumer and are untested. No product-document contradiction identified.

# `public/graphql-ChdNCCLP.js` — 18,002 bytes

UNVERIFIED public GraphQL highlighter, independently fully opened at `:1`, same blob `f5d88c9f4c19b947ed9b793345b9095244e39865`. It exports the same embedded-language and GraphQL grammar; the two locally undefined includes and runtime impact remain untested. It is not evidence of an active GraphQL service. No product-document contradiction identified.
