Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-29 UTC | Purpose: Individual full reads of historical and public XML highlighting grammars

# `dist.prev/public/assets/xml-sdJ4AIDG.js` — 5,384 bytes

UNVERIFIED historical XML highlighting grammar, blob `16c887d40e1445b763e002ef52555859776bd1ad` (`:1`). It imports the Java grammar and describes processing instructions, doctype/entity declarations, namespace tags and attributes, quoted values, CDATA, comments and embedded Java/JSP. In the `<%--` comment rule, `end` and `name` appear inside `captures` instead of alongside `begin` (`:1`); this is a possible grammar/highlighting defect, not a tested runtime failure. No documentation contradiction identified. This dependency does not establish an XML service or working product behavior.

# `public/xml-sdJ4AIDG.js` — 5,384 bytes

UNVERIFIED public XML highlighting grammar, blob `16c887d40e1445b763e002ef52555859776bd1ad` (`:1`), individually opened and byte-identical to the historical copy. It imports Java highlighting for embedded JSP and classifies XML tokens; it does not process documents for a business workflow. The same apparent misplaced JSP-comment `end` and `name` fields may affect highlighting and remain untested (`:1`). No documentation contradiction identified.
