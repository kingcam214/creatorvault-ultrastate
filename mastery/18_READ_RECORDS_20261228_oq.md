Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-29 UTC | Purpose: Individual full reads of GDScript, Groovy and MDC grammar bundles

# `dist.prev/public/assets/gdscript-DTMYz4Jt.js` — 18,975 bytes

UNVERIFIED retained generated GDScript syntax grammar, opened in full at `:1`, blob `c66cc868a32c1aef671fb53bd7b24c3e878ff4f8`. It exports grammar rules for statements, expressions, annotations, node paths, classes, signals, functions, operators, strings and formatting. Its `class_new` match uses an unescaped dot between a class identifier and `new`, potentially matching other characters; highlighting impact is untested. It is a syntax highlighter, not a Godot game or platform functionality. No product-document contradiction identified.

# `public/gdscript-C5YyOfLZ.js` — 18,992 bytes

UNVERIFIED public GDScript grammar, independently opened in full at `:1`, distinct blob `a63bb58ac904dc774d4720264856468d95756609`. It contains the corresponding GDScript token rules and adds the `gd` alias to the retained version. The `class_new` regex also uses an unescaped dot; its actual highlighting impact and bundle use are untested. No product-document contradiction identified.

# `dist.prev/public/assets/groovy-gcz8RCvz.js` — 19,179 bytes

UNVERIFIED retained generated Groovy grammar, independently opened in full at `:1`, blob `79c1016ea8c09865469a7c585a2e9727e9d2acb5`. It exports syntax rules for Groovy imports, annotations, classes, methods, closures, strings, values and operators, with an external Javadoc scope include. It is a highlighter, not an execution engine. Consumer resolution and visual effect are untested; no established error or product-document contradiction identified.

# `public/groovy-gcz8RCvz.js` — 19,179 bytes

UNVERIFIED public Groovy grammar, independently opened in full at `:1`, same blob `79c1016ea8c09865469a7c585a2e9727e9d2acb5`. It exports the same syntax rules and refers to the Javadoc scope. Whether it is loaded and how it highlights are untested; it does not establish Groovy product functionality. No established error or product-document contradiction identified.

# `public/mdc-BMNejdWA.js` — 19,632 bytes

UNVERIFIED public generated MDC Markdown-component highlighting grammar, independently opened in full at `:1`, blob `1c32637ce0a8b948f49274819eb581dc4d785858`. It combines imported Markdown, YAML and HTML-derivative grammars, with component blocks, attributes, lists, headings, entities and inline spans. Its list continuation requires one or more whitespace characters, unlike the retained version's alternative that may match zero spaces. Actual highlighting impact is untested; this is not a content-rendering feature proof. No product-document contradiction identified.

# `dist.prev/public/assets/mdc-DUICxH0z.js` — 19,634 bytes

UNVERIFIED retained MDC grammar, independently opened in full at `:1`, distinct blob `92e3a52b1dd892d34cfcabd57ad9b86f5554d76c`. It combines Markdown, YAML and HTML-derivative grammars for components and text. The list-continuation alternative allows zero spaces, unlike the public version; a possible highlighting difference is untested. This is a generated highlighter, not evidence a platform feature works. No product-document contradiction identified.
