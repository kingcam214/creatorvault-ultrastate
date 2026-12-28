Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of root Vitest configurations and test boundaries

# `vitest.body-cinema-lifecycle.config.ts` — 2,394 bytes

**REAL test configuration, not a test result.** It requires a specially named private local MySQL fixture, validates socket ownership/path and rejects missing or nonconforming targets (`:7-39`), then selects Body Cinema lifecycle/UI/attestation tests and enables FFmpeg tests (`:41-63`). It connects UI, services and migration checks. This task forbids any database, including a disposable one, so this configuration was not run. No fixture or result is established.

# `vitest.config.ts` — 564 bytes

**REAL base test configuration.** It sets repository aliases and a Node environment, selecting server test/spec files by default (`:4-19`). Client/scripts tests are not in its default include, so a default server suite alone does not prove those areas. No execution error is asserted.

# `vitest.consolidated-release.config.ts` — 901 bytes

**REAL release-suite configuration.** It requires an isolated local migration test database (`:4-11`) and selects release policy, controller, schema, migration and portable MariaDB tests (`:13-27`). The aggregate config cannot be run within the no-database boundary; separately reviewed no-database tests may be run in isolation. Its inclusion list is not a pass result.

# `vitest.github-workflow-preflight.config.ts` — 389 bytes

**REAL mock-oriented permission-preflight test configuration.** It isolates one test file, disables setup/global setup and retry, serializes files and rejects an empty test set (`:4-16`). The separately run parser tests passed 18 in a socket-blocked harness, not an actual PUT probe ([result](./20_OFFLINE_CHECKS_20261228_z.md)). No live GitHub modification is implied.

# `vitest.persona-continuity.config.ts` — 863 bytes

**REAL integration-test configuration.** It refuses absent/nonlocal/non-test DB targets (`:4-16`) and selects the chained-continuity test (`:17-26`). It was not run because all databases are forbidden in this audit. The configuration does not prove continuity or production behavior.

# `vitest.security-release.config.ts` — 434 bytes

**REAL historical security test configuration.** It selects the old security release and integrity suites without global setup, serializes files and disallows empty tests (`:4-19`). The integrity suite had 24 passes and three failures against newer pinned workflow source in isolation ([result](./20_OFFLINE_CHECKS_20261228_ab.md)); the larger suite remains unrun pending safe in-memory fixture handling. No release or key rotation was run.

# `vitest.security.config.ts` — 427 bytes

**REAL test configuration.** It selects three core authorization/authentication security suites plus a TypeScript release gate (`:4-15`). The list is not itself evidence they pass or that every production route is secure. Individual test execution must respect the database/provider/server prohibitions.

# `vitest.stripe-payouts.config.ts` — 1,163 bytes

**REAL integration-test configuration.** It requires a local named payout test database and selects Stripe payout and commerce-fulfillment tests (`:4-10,23-29`). It was not run: any database and Stripe access are forbidden. It cannot establish actual provider payouts.

# `vitest.video-studio.config.ts` — 667 bytes

**REAL video-studio test configuration.** It selects timeline, source-intake, workspace, trailer-preview, Visual DNA, local upload proof and trailer-cut suites (`:4-20`). Selected individual synthetic/mock UI suites are documented as passed in the state, but not every configured test was run; local proof scripts starting a DB/app remain prohibited. This configuration alone proves no video output.
