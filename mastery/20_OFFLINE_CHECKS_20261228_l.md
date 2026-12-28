Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Isolated VaultPay tests and synthetic zero-rate diagnostic

# Original tests

Both independently tracked, byte-identical `server/services/vaultPay.test.ts` files and their matching, byte-identical local `vaultPay.ts` modules were screened and staged outside the repository. The masked containment assertion at test line 195 was classified non-credential before staging. With Vitest 2.1.9, a separate minimal config, empty home, no application startup, and seccomp denying network sockets, connections, listeners and network sends/receives, **24 original cases passed, 12 in each file**; there were no skips in these two files. Only local process Unix socket pairs were allowed. These cases exercise projections, not actual transactions, live payments or current tax rules.

# Diagnostic failures

Two new synthetic assertions checked the module's own explicit zero state-tax entries against `estimateTaxes` for 50,000 in annual revenue. **Both failed**: Texas expected 0, received 2,500; Florida expected 0, received 2,500. `server/services/vaultPay.ts:270-278` uses `||` to select a default, which replaces a defined zero with 0.05. The existing Texas test instead expects state tax greater than zero (`server/services/vaultPay.test.ts:143-155`), explaining why the original suite passes while the listed zero rate is contradicted. Both copies have the same source and tests; actual production use was not checked. This synthetic test does not establish a legal tax calculation and is not tax advice. No provider, database, real customer information or network was accessed.
