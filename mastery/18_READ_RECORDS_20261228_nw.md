Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-29 UTC | Purpose: Individual reads of Beancount, Nextflow Groovy, Dream Maker, Raku and YAML grammars

# `dist.prev/public/assets/beancount-k_qm7-4y.js` — 10,373 bytes

UNVERIFIED historical Beancount syntax grammar, blob `28b83dc015a6744aca7363a8e0948474f7fae693`, fully opened at `:1`. Its frozen highlighting rules recognize dated directives, accounts, amounts, prices, costs, postings, tags and metadata; they do not create CreatorVault financial records. Date and numeric-sign character classes include a literal `|`, a possible coloring false positive, untested. No confirmed operational error or product-document contradiction identified.

# `public/beancount-k_qm7-4y.js` — 10,373 bytes

UNVERIFIED public Beancount highlighting grammar, separately opened fully at `:1`, identical blob `28b83dc015a6744aca7363a8e0948474f7fae693`. It has the same directive, account and posting display rules, including the possible pipe-character false match. Consumer impact is untested; no confirmed money-path error or product-document contradiction identified.

# `public/nextflow-groovy-BeH2EWoN.js` — 10,406 bytes

UNVERIFIED public Nextflow/Groovy highlighting grammar, blob `063453c69d57fd45e2427c02341ccee5553d0fcf`, opened fully at `:1`. Frozen data defines comments, closures, operators, Groovy types, interpolation, strings, maps and declarations, and references Javadoc highlighting. Several scope names spell `seperator`; impact on theme matching is untested. No confirmed product error or document contradiction identified; this is not an executed Nextflow pipeline.

# `dist.prev/public/assets/dream-maker-BtqSS_iP.js` — 10,469 bytes

UNVERIFIED historical Dream Maker highlighting grammar, blob `4b357e12152ef5c32989a82f61e8df295104d9a1`, fully opened at `:1`. It defines `.dm`/`.dme` syntax for declarations, control flow, macros, preprocessor branches, strings and nested blocks. Its invalid-escape and stray-comment scopes are input-highlighting rules, not observed failures. No confirmed operational error or product-document contradiction identified; consumer rendering is untested.

# `public/dream-maker-BtqSS_iP.js` — 10,469 bytes

UNVERIFIED public Dream Maker highlighting grammar, separately opened fully at `:1`, identical blob `4b357e12152ef5c32989a82f61e8df295104d9a1`. It exports the same display rules for macros, blocks and source tokens. No confirmed error or product-document contradiction identified; it neither compiles Dream Maker nor establishes a working CreatorVault feature.

# `dist.prev/public/assets/raku-DXvB9xmW.js` — 10,472 bytes

UNVERIFIED historical Raku/Perl 6 grammar, blob `62a4bcac20ac3bcbf6e677d765be0eb46a74490e`, fully opened at `:1` in four fragments. It defines comments, package declarations, quoted strings, routines, operators and built-ins and exports the `perl6` alias. The sole broad sensitive-context match is the Raku routine keyword `token`, not a credential. The type-name alternative contains apparent concatenations such as `uint32uint64`, potentially missing highlighting for those names; this is untested, not a runtime defect. No product-document contradiction identified.

# `public/raku-DXvB9xmW.js` — 10,472 bytes

UNVERIFIED public Raku grammar, separately opened fully at `:1` in four fragments, identical blob `62a4bcac20ac3bcbf6e677d765be0eb46a74490e`. It has the same Perl 6 alias, string and routine scopes and the same possible concatenated type-name issue. The broad screen match is a language keyword, not a credential. No confirmed error or product-document contradiction identified; highlighting is untested.

# `dist.prev/public/assets/yaml-Buea-lGh.js` — 10,506 bytes

UNVERIFIED historical YAML display grammar, blob `e5147a63a41ea3b0679583c868cd26cc4525eec9`, opened fully at `:1`. It describes document markers, comments, directives, mapping and sequence syntax, anchors, aliases, scalar forms and inferred scalar colors; it aliases `yml`. Invalid-scope names mark text for highlighting, not evidence of failed configuration. No confirmed product error or documentation contradiction identified; display is untested.

# `public/yaml-Buea-lGh.js` — 10,506 bytes

UNVERIFIED public YAML display grammar, separately opened fully at `:1`, identical blob `e5147a63a41ea3b0679583c868cd26cc4525eec9`. It supplies the same mapping, flow, scalar, tag and alias patterns. No confirmed error or product-document contradiction identified; it is not a deployment workflow or proof that YAML is parsed correctly in production.
