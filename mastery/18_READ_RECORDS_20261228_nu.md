Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-29 UTC | Purpose: Individual full reads of TeX and Jison syntax bundles

# `dist.prev/public/assets/tex-CvyZ59Mk.js` — 9,659 bytes

UNVERIFIED historical generated TeX syntax-highlighting bundle, blob `f245b77d189b4be9e46815614e46feaa2ca4a854`. Fully opened at `:1`: it imports the generated R grammar and exports frozen TeX grammar rules for comments, conditional and false blocks, macros, category codes, braces, math symbols and embedded R expressions. The separately opened public copy has a different conditional rule; its additional negative lookahead excludes `iff` at a word boundary from this rule. The effect on actual highlighting is untested; no product-document contradiction or observed runtime error was identified. This is syntax data, not a TeX renderer or evidence of a working product.

# `public/tex-idrVyKtj.js` — 9,669 bytes

UNVERIFIED generated public TeX syntax grammar, blob `aa4c6f58b2d6a87c9a7824a76611b881a2198777`, separately opened completely at `:1`. It imports the R grammar and exports the same categories of TeX rules as the historical bundle. An independent byte comparison found one insertion, a negative lookahead in `repository.conditionals.begin`, excluding `iff` followed by a word boundary. Its effect on highlighting is untested; no confirmed error or product-document contradiction was identified. It does not establish that the platform's editor or rendering works.

# `dist.prev/public/assets/jison-wvAkD_A8.js` — 9,690 bytes

UNVERIFIED historical generated Jison syntax grammar, blob `9e84d8611f2906e53eb464f1614a444e5a218247`, fully opened at `:1` in four fragments. It imports a generated JavaScript grammar and describes Jison declarations, comments, lexer/rule/epilogue sections, actions and embedded JavaScript; it also references the Jison lexer grammar. The screen's sensitive-context match was examined nonliterally: all nine occurrences are grammar-token names/declarations, not authentication credentials. `invalid.unimplemented.jison` marks grammar patterns; it is not evidence of a failed deployment. No confirmed product contradiction or runtime error identified; highlighting is untested.

# `public/jison-wvAkD_A8.js` — 9,690 bytes

UNVERIFIED generated public Jison syntax grammar, separately opened completely at `:1` in four fragments. It is the identical Git blob `9e84d8611f2906e53eb464f1614a444e5a218247` as the historical copy, importing JavaScript and referencing Jison lexer syntax to highlight declarations, rules and actions. Its broad safety-screen match was separately classified as the same nine grammar-token terms, not credentials. No confirmed error or product-document contradiction identified; it is display data, not a working application feature.
