Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-29 UTC | Purpose: Individual full reads of generated Power Query, ShaderLab, Verilog and Cypher grammars

# `dist.prev/public/assets/powerquery-CEu0bR-o.js` — 5,903 bytes

UNVERIFIED historical Power Query syntax grammar, blob `1bc653fe1052490c5fd3dbf3b3a497eda8bb4d9d` (`:1`): literals, comments, identifiers, records, keywords and operators are classified for display, not evaluated. Its comparison alternation lists a single `<` or `>` before `<=` or `>=`, potentially splitting the longer operator during highlighting (`:1`); untested. No documentation contradiction identified.

# `public/powerquery-CEu0bR-o.js` — 5,903 bytes

UNVERIFIED public Power Query display grammar, blob `1bc653fe1052490c5fd3dbf3b3a497eda8bb4d9d` (`:1`), individually opened and byte-identical to the historical copy. The same potentially order-sensitive comparison rule (`:1`) is untested; this is not evidence of an actual data-query calculation error. No documentation contradiction identified.

# `dist.prev/public/assets/shaderlab-Dg9Lc6iA.js` — 5,922 bytes

UNVERIFIED historical ShaderLab grammar, blob `885df4528190a91e3614f5d60102cdb8c5a602ea` (`:1`). It highlights shader properties, values, declarations and embedded CG/HLSL blocks, importing the HLSL display grammar. It is not a GPU renderer or shader compiler. No specific error or documentation contradiction identified; highlighting untested.

# `public/shaderlab-Dg9Lc6iA.js` — 5,922 bytes

UNVERIFIED public ShaderLab grammar, blob `885df4528190a91e3614f5d60102cdb8c5a602ea` (`:1`), individually opened and byte-identical to the historical copy. It connects shader text scopes to HLSL highlighting, not to an actual rendered output. No specific error or documentation contradiction identified; highlighting untested.

# `dist.prev/public/assets/verilog-BQ8w6xss.js` — 5,931 bytes

UNVERIFIED historical Verilog grammar, blob `ae3d8c97edf10f651b75792182e2b50d32d62095` (`:1`). It covers module blocks and instantiations, directives and system tasks, numeric literals, comments, operators and strings for code display. It is not a hardware simulator. No specific error or documentation contradiction identified; highlighting untested.

# `public/verilog-BQ8w6xss.js` — 5,931 bytes

UNVERIFIED public Verilog highlighting grammar, blob `ae3d8c97edf10f651b75792182e2b50d32d62095` (`:1`), individually opened and byte-identical to the historical copy. Its token patterns do not simulate hardware or prove a CreatorVault product workflow. No specific error or documentation contradiction identified; highlighting untested.

# `dist.prev/public/assets/cypher-COkxafJQ.js` — 5,956 bytes

UNVERIFIED historical Cypher query syntax grammar, blob `0c113fb2ff85312265562cbac1405483c2c49517` (`:1`). It describes graph-query clauses, identifiers, functions, relationship patterns, properties, comments and strings for highlighting, not database execution. The TRUE/FALSE regex has word boundaries outside an ungrouped alternation, and the OPTIONAL MATCH alternative appears more heavily escaped than neighboring whitespace rules (`:1`); either may make highlighting permissive or inaccurate. Neither was tested. No document contradiction identified.

# `public/cypher-COkxafJQ.js` — 5,956 bytes

UNVERIFIED public Cypher display grammar, blob `0c113fb2ff85312265562cbac1405483c2c49517` (`:1`), individually opened and byte-identical to the historical copy. The same possible boolean-boundary and OPTIONAL MATCH escape issues (`:1`) are untested highlighting concerns, not proof of a graph database or incorrect queries. No document contradiction identified.
