Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-29 UTC | Purpose: Individual full reads of Nix, Lua, ABAP and treemap assets

# `dist.prev/public/assets/nix-CwoSXNpI.js` — 15,511 bytes

UNVERIFIED retained Nix syntax and Markdown fenced-code injection grammar, fully opened at `:1`, blob `4c4fe6b497e978b4c23e8cfed06b416280a9fb6a`. It supplies rules for attribute sets, functions, expressions, interpolation, paths and Nix code fences to a highlighter. At `:1` its fence `begin` pattern appears to capture the language as group 4 and attributes as group 5, while its labels refer to groups 5 and 6; highlighting impact is untested. No platform-document contradiction identified.

# `public/nix-CwoSXNpI.js` — 15,511 bytes

UNVERIFIED public Nix and Markdown-injection grammar, independently opened fully at `:1`, same blob `4c4fe6b497e978b4c23e8cfed06b416280a9fb6a`. The same apparent fence capture-label mismatch at `:1` may affect syntax styling; consumer behavior is untested. It is grammar data, not a Nix build. No platform-document contradiction identified.

# `public/lua-BaeVxFsk.js` — 15,535 bytes

UNVERIFIED public Lua grammar, independently opened in full at `:1`, blob `a1d67407a5046aa490ee510608c4cd0020c486b6`. It imports the generated C grammar for embedded `cdef` and scopes Lua syntax and EmmyDoc. Unlike the earlier retained Lua copy it includes a global keyword, parameter vararg capture, `table.create` and revised logical/operator scopes; this establishes differing builds, not a tested user-facing improvement. No confirmed error or product-document contradiction identified; usage untested.

# `dist.prev/public/assets/abap-BdImnpbu.js` — 15,852 bytes

UNVERIFIED retained ABAP grammar, opened fully at `:1`, blob `3cb643335fb82810d2c5df68de21c59b201bb822`. It supplies classes, methods, SQL-like keywords, operators, comments, strings and system fields for highlighting, not actual SQL execution. Screening's `session` and `tokens` hits are language keyword entries. At `:1` the SQL function list contains `rigth` rather than the usual spelling `right`; actual highlighting impact is untested. No product-document contradiction identified.

# `public/abap-BdImnpbu.js` — 15,852 bytes

UNVERIFIED public ABAP grammar, independently opened fully at `:1`, same blob `3cb643335fb82810d2c5df68de21c59b201bb822`. Same syntax rules and potential `rigth` spelling issue at `:1`; no confirmed runtime or product impact. The `session` and `tokens` screen hits are language keywords, not credentials. No product-document contradiction identified.

# `dist.prev/public/assets/diagram-PSM6KHXK-DQd92pCJ.js` — 15,934 bytes

UNVERIFIED retained Mermaid treemap diagram module, fully opened at `:1–24`, blob `28035758ab3a1fcb0684914ba6d631a2c79b0b71`. It imports Mermaid core, treemap parser and chart/layout helpers, builds hierarchical data, calculates rectangles, and renders SVG sections, leaves, labels and values with generated styles. At `:1` parser and formatting errors are handled/logged, but actual user-facing rendering and imported modules were not executed here. No confirmed error or product-document contradiction identified; retained presence does not establish deployment or safe deletion.

# `public/diagram-G4DWMVQ6-CVMMWY03.js` — 15,935 bytes

UNVERIFIED public, byte-distinct Mermaid treemap module, independently opened in full at `:1–24`, blob `9b796ba53bc0e2faac58d6264f63e0adf73f43db`. It implements the same hierarchy and SVG drawing flow with different generated dependencies and theme-derived fallback text colors, as well as different handling of compiled style arrays at `:1,12–22`. No confirmed error or product-document contradiction identified; active rendering is untested.
