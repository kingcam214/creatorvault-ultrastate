Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-29 UTC | Purpose: Individual full reads of generated Ara and Clojure grammars

# `dist.prev/public/assets/ara-BRHolxvo.js` — 6,362 bytes

UNVERIFIED historical Ara syntax grammar, blob `a20242200dd44a033da26d01fb3ba5644584c8e3` (`:1`). Its frozen grammar describes namespaces, named arguments, comments, control and declaration keywords, strings, numeric forms, operators, types and function calls; it is display support, not an interpreter or creator feature. The type rules refer to local `#type-annotation` and `#constants` entries not defined in this grammar and retain several PHP-named scopes (`:1`); potential highlighting omissions are untested. No documentation contradiction identified.

# `public/ara-BRHolxvo.js` — 6,362 bytes

UNVERIFIED public Ara syntax grammar, independently opened in full (`:1`), identical blob `a20242200dd44a033da26d01fb3ba5644584c8e3`. It supplies the same tokenization rules to a highlighter, not execution. The same missing local type-annotation/constants includes and PHP-named scopes appear (`:1`); their effect is untested. No documentation contradiction identified.

# `dist.prev/public/assets/clojure-P80f7IUj.js` — 6,413 bytes

UNVERIFIED historical Clojure syntax grammar, blob `f661a7064e52acb26b21782f7d9d70fd92fa0a8c` (`:1`). It handles recursive lists, vectors, maps and sets; quoted expressions, definitions, metadata, regexes, symbols, keywords, numbers, strings and comments. It exports the grammar with alias `clj`, not a Clojure runtime. The true/false pattern has no word boundaries (`:1`), a possible highlighting issue for longer symbols; behavior is untested. No documentation contradiction identified.

# `public/clojure-P80f7IUj.js` — 6,413 bytes

UNVERIFIED public Clojure syntax grammar, independently opened in full (`:1`), identical blob `f661a7064e52acb26b21782f7d9d70fd92fa0a8c`. It is the same highlighting data, not an app feature or programming runtime. The unbounded boolean pattern could color a substring in some contexts (`:1`); not tested. No documentation contradiction identified.
