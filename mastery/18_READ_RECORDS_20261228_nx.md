Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-29 UTC | Purpose: Individual full reads of state diagrams, reStructuredText and Elm bundles

# `dist.prev/public/assets/stateDiagram-FKZM4ZOC-DrF2Q6cl.js` — 10,581 bytes

UNVERIFIED historical generated Mermaid state-diagram renderer, blob `5dfb537ffe0afd0d72ddc5c139577e2369d9730b`, fully opened at `:1`. It imports a state parser and database, Mermaid core, graph, layout and chart helpers, creates SVG start/end, fork, composite, note and transition elements, and exports a diagram definition. It renders the root document directly inside the selected SVG. The public counterpart is byte-distinct and renders through an added root group with changed import paths. No confirmed error or product-document contradiction identified; neither diagram rendering nor product functionality was tested.

# `public/stateDiagram-FHFEXIEX-BSWxAPVm.js` — 10,589 bytes

UNVERIFIED generated public Mermaid state-diagram renderer, blob `4c8206b4d72ff90995d455b0cf2b91f00c03c543`, separately opened fully at `:1`. It renders states, relationships, labels and notes with public parser, Mermaid, graph and layout dependencies. Unlike the historical bundle, `draw` appends a group whose ID uses the diagram ID plus `-root` and passes that group into recursive rendering; import paths and minified names also differ. No confirmed operational error or product-document contradiction identified; runtime effect is untested.

# `dist.prev/public/assets/rst-B0xPkSld.js` — 10,673 bytes

UNVERIFIED historical reStructuredText syntax bundle, blob `14a1bda276875c1d9d8dc58b1c90982c672b2dea`, fully opened at `:1`. It combines grammars for HTML, C++, Python, JavaScript, shell, YAML, CMake and Ruby, with rules for directives, domains, code blocks, links, tables and inline markup. It also references device-tree and Kconfig scopes. The public copy has different Ruby and Lua import filenames; behavior of those dependencies cannot be inferred from file size. No confirmed error or product-document contradiction identified; highlighting is untested.

# `public/rst-BrH8l1NY.js` — 10,673 bytes

UNVERIFIED public reStructuredText highlighting bundle, blob `146e30f4ed25e4398e589986e0f2a9723a386b9d`, separately opened in full at `:1`. Its grammar body matches the historical copy, while the imported Ruby and Lua asset filenames differ. It connects embedded code-block scopes to the relevant syntax grammars, not to actual execution. No confirmed error or product-document contradiction identified; consumer behavior and dependency equivalence are untested.

# `dist.prev/public/assets/elm-DbKCFpqz.js` — 10,968 bytes

UNVERIFIED historical generated Elm syntax grammar, blob `744c1db2ae522587321f3a39fd4093a71705a84c`, fully opened at `:1`. It imports GLSL highlighting and defines modules, imports, type declarations, records, strings, nested comments, operators and embedded shader blocks. Its `invalid.illegal.debug` scope flags text, not a recorded application failure. No confirmed error or product-document contradiction identified; syntax rendering is untested.

# `public/elm-DbKCFpqz.js` — 10,968 bytes

UNVERIFIED public generated Elm grammar, separately opened fully at `:1`, identical blob `744c1db2ae522587321f3a39fd4093a71705a84c`. It imports GLSL and exports the same module, record and expression-highlighting data as the historical bundle. No confirmed error or product-document contradiction identified; it is not an Elm compiler or evidence of a working creator feature.
