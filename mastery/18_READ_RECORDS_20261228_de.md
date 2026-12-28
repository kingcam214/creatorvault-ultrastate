Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of nested payment services, scheduler and VaultPay tests

# `server/services/services/recruiterCommissions.ts`

**READ: 124 lines, 3,551 bytes. Status REAL calculator plus database-writing source; nested runtime wiring UNVERIFIED.** Computes creator 70%, platform 25%, recruiter 2%, ambassador 3% and an additional Dominican-only 5% (`:27-41`); before rounding, Dominican shares total 105%, not 100%, and none accounts for processor fees. Records or marks commissions paid (`:47-107`), but marking paid is only a database update, not evidence of a transfer. Its relative `../db` resolves under `server/services/`, where the checked db module is absent (`:54,72,95,114`); do not confuse this nested copy with the same-blob primary service at `server/services/recruiterCommissions.ts`. No execution or payment was performed.

# `server/services/services/stripeVaultLive.ts`

**READ: 144 lines, 3,940 bytes. Status historical/retained provider checkout source, nested runtime UNVERIFIED.** Defines tip and donation Stripe checkout with gross 85/15 metadata (`:40-118`), plus signature verification (`:124-135`). Its relative `../_core/env` points to an absent nested target (`:10`); its blob differs from current `server/services/stripeVaultLive.ts`, and the current webhook imports the latter (`server/_core/stripeWebhook.ts:12`). Unlike fee-aware current settlement, this retained source calculates 85% of gross. No provider was contacted.

# `server/services/services/payoutService.ts`

**READ: 198 lines, 4,775 bytes. Status database-based request/status source, nested runtime UNVERIFIED.** Inserts pending payout requests, moves balances, marks approval completed or rejects (`:14-56,112-197`); approval contains no external transfer call and is not proof that money reached a creator. Request and balance updates are not enclosed in a visible transaction or atomic conditional debit (`:20-50`); concurrent calls or a mid-operation failure could produce inconsistent records if reachable. Its relative db/schema targets are absent in the pinned tree (`:7-8`), and it differs from the more extensive primary `server/services/payoutService.ts`. Actual exposure and any inconsistent balance are not shown.

# `server/services/services/subscriptionManagement.ts`

**READ: 178 lines, 4,834 bytes. Status database bookkeeping source, nested runtime UNVERIFIED.** Inserts tiers, active 30-day subscriptions and completed transactions and credits balances (`:37-49,67-95,101-161`). The payment-intent parameter is optional and this function does not verify it or prevent replay; the credit uses gross 85% despite a 70/30 comment (`:101-129`). No actual caller, missing-payment credit or payout is demonstrated. Relative db/schema targets are absent at the nested location (`:6-7`); current primary counterpart has additional lines and is not identical.

# `server/services/services/manualPayRevenue.ts`

**READ: 210 lines, 6,468 bytes. Status manual-order bookkeeping, not processor proof; nested runtime UNVERIFIED.** Produces 70/20/10 calculated shares and pending order records (`:32-77`), provides manual payment instructions (`:87-101`), and marks an order paid on a caller's assertion (`:107-140`) without checking a provider receipt. A generated UUID is returned as `orderId` but is not supplied in the shown insert (`:48-61,71-77`), so the returned ID is not connected to the inserted row by this code. The attempted challenge credit omits the payment proof and has a relative import that resolves to an absent nested target (`:125-135`); do not assert it succeeded. db/schema relative paths are also absent for this nested copy. The primary same-blob file resides at a different path with different relative resolution. No transaction was performed.

# `server/services/services/vaultPay.ts`

**READ: 356 lines, 9,936 bytes. Status SIMULATED projections, not live transactions; nested runtime UNVERIFIED.** Calculates assumed VaultLive and TriLayer income, comparison, growth, split, tax, payout schedule and break-even projections (`:52-356`). The zero state-tax rates for Texas and Florida (`:270-275`) are replaced by 5% because `stateTaxRates[state] || 0.05` treats zero as falsy (`:277-278`); on the bundled test's 50,000 example this produces 2,500 rather than the file's stated zero rate. This is a defect in its own simplified model, not tax advice or proof of production impact. The current mounted router imports the primary same-blob path, not this nested path (`server/routers/vaultPay.ts:9`). The growth and competitor assumptions are not evidence of actual revenue or current competitor terms.

# `server/services/services/contentScheduler.ts`

**READ: 436 lines, 12,334 bytes. Status copied scheduling/database source, nested runtime UNVERIFIED.** Fully opened this separately tracked copy; its Git blob is identical to the primary scheduler recorded in [18_READ_RECORDS_20261228_dd.md](./18_READ_RECORDS_20261228_dd.md), but relative `../db` and `../../drizzle` imports resolve differently from the nested directory and the checked targets are absent (`:7-10`). Its five-minute-only execution window and non-atomic status claim (`:305-338`) are source-level missed/duplicate risks if an executor is actually wired. No execution or posting occurred.

# `server/services/vaultPay.test.ts`

**READ: 198 lines, 6,615 bytes. Status REAL pure unit tests, not payment or tax proof.** Twelve cases cover fixed projection examples, assumed comparison/growth, split calculation, tax, schedules and break-even (`:8-198`). The Texas test explicitly accepts a positive state tax (`:143-157`), thereby preserving the zero-rate fallback bug instead of detecting it. The last literal-containment assertion was screened and classified non-credential; see offline result in [20_OFFLINE_CHECKS_20261228_l.md](./20_OFFLINE_CHECKS_20261228_l.md). No production payment was tested.

# `server/services/services/vaultPay.test.ts`

**READ: 198 lines, 6,615 bytes. Status REAL duplicate pure unit tests.** Opened independently; it is the same Git blob as the primary test but imports its own nested copy of VaultPay (`:5-6`). It repeats the same twelve assertions, including the Texas positive-tax assertion (`:143-157`), and supplies no independent real-payment or tax verification. Its last masked containment literal was classified non-credential. See [20_OFFLINE_CHECKS_20261228_l.md](./20_OFFLINE_CHECKS_20261228_l.md).
