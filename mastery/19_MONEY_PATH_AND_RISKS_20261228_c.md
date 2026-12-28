Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Provisional finding on challenge-ledger changes during startup

# Startup can change a challenge ledger

**Source-confirmed chain, actual effect unverified:** app startup awaits `runStartupTasks` (`server/_core/index.ts:139-140`), which invokes `runChallengeRevenueIntegrityCheck` (`server/_core/startup.ts:19-22`). The check issues a conditional `DELETE` against `empire_challenge_transactions` (`server/challengeRevenueIntegrity.ts:67-75`) and an `UPDATE` of `empire_challenges.current_revenue` for active challenges (`:78-90`). The release transaction contains a PM2 reload after artifact activation (`scripts/cv_transaction.py:365-370`); artifact rollback also reloads (`:384-400`). Consequently, if that activation reaches a working app startup and qualifying rows exist, a release or rollback can trigger this existing data-changing code. The shown artifact rollback does not restore DB changes. This finding is conditional; it is not evidence that a particular release reached activation, that records were deleted, that Stripe records were deleted, or that a customer lost money.

The integrity-check module, its startup caller, and app entrypoint are byte-identical at the previously discussed `721fb16` commit and at this audit's pinned SHA. Thus this is existing startup behavior in those source versions, not a change introduced merely by the later release-tooling or hidden-tag commits. A statement that the deployment's schema check itself is read-only can coexist with startup having data-changing behavior; these are distinct steps. No historical local test or deployed database effect has been demonstrated here.

# Risks and contradictions

- The delete uses an allowed source string and a marker in the description, not an independent Stripe verification (`server/challengeRevenueIntegrity.ts:44-49,67-75`). Matching strings alone do not prove a payment.
- All surviving transactions are summed together and that total is assigned to every active challenge (`:78-90`), whereas `server/challengePaymentHook.ts:94-99,125-136` credits a specific active challenge. Multiple active challenges could therefore receive the same combined counter on startup; actual challenge count is unknown.
- A zero-row ledger skips the counter reset (`server/challengeRevenueIntegrity.ts:62-65`); the comment that the counter is already zero is an assumption, not a check. Null source/description values have SQL three-valued behavior and may not be selected by the negative comparisons.
- The writer forms the proof-bearing description and then truncates it to 500 characters (`server/challengePaymentHook.ts:54-65`); a sufficiently long preceding description could remove the marker and later meet the deletion predicate. Whether any real caller supplies such a description is unverified.
- Delete, sum and update are separate operations without a visible enclosing transaction; the helper catches errors (`server/challengeRevenueIntegrity.ts:67-102`). A failure could leave a partial result, but no such failure was observed.
- Optional schema creation is also invoked at startup and is gated by `SCHEMA_BOOTSTRAP=1` (`server/db/bootstrap.ts:10-14,209-220`); the running setting is unknown. Per-table errors can be logged while completion is still printed.

Controls and remediation are **NOT AUTHORIZED** in this audit. No live site, database, payment provider, or app process was contacted or started.
