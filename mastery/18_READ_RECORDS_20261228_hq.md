Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full-file records for focused release checks, entry wrappers and schema helpers

All entries are **READ; REAL source helpers / UNVERIFIED execution here**. No release, app, provider or database was run by these reads.

# `scripts/check-consolidated-release-types.ts` — 2,854 bytes
Builds a strict, no-emit TypeScript program for named consolidation/release/migration files, includes all pre-emit diagnostics, rejects explicit `any` and TypeScript suppression directives, and exits nonzero on violations (`:4-76`). A focused gate is not the whole-repo check. Not run during this read.

# `scripts/check-persona-continuity-types.ts` — 2,257 bytes
Strictly type-checks named persona, chain and governed media files, but filters diagnostics to owned source files plus fileless diagnostics (`:5-60`). It explicitly says dependency diagnostics are excluded and this does not prove a clean whole repository (`:44-60`). No test result inferred.

# `scripts/check-security-release-types.ts` — 2,801 bytes
Strict/no-emit security release check includes all diagnostics and rejects explicit `any` or diagnostic suppressions in its named files (`:5-74`). It explicitly does not replace whole-project compilation (`:71-72`); no run here.

# `scripts/check-security-types.ts` — 2,018 bytes
Strictly checks the owned security/auth files but filters out other file diagnostics, reports their count, and warns that a whole-project compiler gate is also required (`:5-56`). Passing this targeted gate alone cannot demonstrate every dependency is clean; no run here.

# `scripts/check-stripe-payout-types.ts` — 2,410 bytes
Checks named payout, webhook, commerce and live/VaultX source/tests under strict rules, filtering diagnostics to listed files (`:5-34`). It explicitly says this is not a whole-repository type-check (`:29-33`) and it does not charge, transfer or prove settlement. Not run here.

# `scripts/check-video-studio-types.ts` — 4,150 bytes
Strictly checks named Body Cinema, video studio, source intake, timeline, visual and lifecycle files (`:5-63`) while filtering dependency diagnostics (`:83-100`). A passing focused check cannot prove actual media, UI or the rest of the project. No run here.

# `scripts/consolidatedReleaseEntrypoint.ts` — 1,165 bytes
Generated production boot wrapper dynamically loads the release runtime, requires boot authorization and activates its signing source before loading `secure-app.js`; on any exception prints a fixed failure and sets failure exit code (`:1-29`). It is not itself a deploy or proof of a live release. Suppressing details protects configuration but means the message alone does not diagnose the root cause.

# `scripts/prepareConsolidatedReleaseArtifact.ts` — 1,788 bytes
Callable artifact preparer validates nonempty regular unlinked/single-link build entry, checks authentication-related source strings, bundles runtime, renames the app and writes a gated wrapper (`:10-57`). String-presence checks (`:23-28`) are narrower than behavioral proof, and a failure after rename can leave a partial local artifact unless the caller handles it; actual release controller behavior was not assessed in this record. Not run.

# `scripts/prepareSecurityReleaseArtifact.ts` — 1,974 bytes
Historical/security counterpart validates an entry, checks auth strings, bundles runtime, renames original and builds a wrapper; it also has a CLI with sanitized error selection (`:7-64`). Unlike the consolidated version it does not check link count (`:12-28` versus `prepareConsolidatedReleaseArtifact.ts:15-20,31-35`). The difference is source-level and not a demonstrated exploit or failed release. Not run.

# `scripts/ensure-governed-media-schema.ts` — 2,575 bytes
Loads DB configuration, invokes `ensureGovernedPolloSchema`, then checks information-schema table names and closes the pool (`:1-75`). Despite verification language, the invoked function performs idempotent schema DDL as the script itself says (`:36-38`); it is not read-only. Its check verifies table names, not full definitions. It was not executed.

# `scripts/ensure-subscription-payment-failures.mjs` — 2,298 bytes
Connects to the configured database, creates a subscription-payment-failure table if absent, then prints information-schema columns/indexes and closes (`:1-57`). `CREATE TABLE IF NOT EXISTS` (`:11-33`) is a database-changing operation when absent and does not fix or check all drift in an existing table. No DB was accessed.

# `scripts/ensure-vaultx-artifact-schema.cjs` — 3,476 bytes
Creates VaultX artifact/event tables if absent, checks for editor-project columns and adds missing ones, then reports names (`:1-66`). This is DDL, not a read-only schema check (`:7-59`); the error path logs the raw error message (`:66`), whose contents depend on the driver. The source does not establish that it ran or that any schema matches; no DB was contacted.

# `scripts/route-owner.js` — 2,309 bytes
A local CLI uses line-oriented patterns in `client/src/App.tsx` to find `path` and `component` on the same line and resolve a matching import (`:9-68`). Routes written with children/redirects, multiline syntax or nonmatching imports can be omitted; a not-found result is not proof a route is absent. It reads source, not the running site.

# `scripts/securityProcedureInventory.ts` — 3,893 bytes
Uses a TypeScript AST to follow named relative imports, exported aliases and inline router object assignments, collecting recognized owner/admin guard names from `server/routers.ts` (`:5-101`). It is a specific static enumeration, not proof of authorization correctness: other guard names, dynamic composition or unsupported import shapes are outside its shown recognition. No scan was run here.

# `scripts/securityReleaseEntrypoint.ts` — 1,399 bytes
Historical/security boot wrapper loads a runtime, requires boot authorization and signing source activation before importing the secured app; catches all failures and emits a fixed message (`:1-35`). The fixed error protects detail but alone cannot identify the cause or establish a deployed release.

# `scripts/verify-tables.ts` — 617 bytes
Opens configured MySQL, lists subscription, creator-balance and transaction table names, and closes (`:1-18`). It is a database-dependent check and was not run; finding names would not validate rows, charge/transfer truth or schema details. Errors are passed to `console.error` (`:18`), so safe output is not guaranteed by this helper alone.
