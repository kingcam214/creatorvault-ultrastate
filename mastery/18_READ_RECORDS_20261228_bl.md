Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Compliance, DayShift and economic-service full reads

# `server/services/complianceVault.ts`

**READ: 699 lines, 28,371 bytes. Status PARTLY REAL local code, PARTLY SIMULATED; legal compliance and deployment UNVERIFIED.** The mounted `compliance` router delegates to its singleton (`server/routers/complianceRouter.ts:2-45`; `complianceVault.ts:697-699`). Types and hardcoded jurisdiction claims are at `:17-228`; these are not legal advice or evidence of regulatory compliance. The singleton keeps age, consent and 2257 data in process memory (`:233-238`); it tries to load/save age and consent JSON at a fixed local uploads path, silently ignoring file errors (`:239-265`). It does not persist the global audit log or 2257 records in that save. The JSON format is not shown encrypted.

A one-shot user self-attestation is labeled `verified`, records an asserted age of 18, blank identity details and every consent scope, then returns eligible (`:268-313`). No ID validation occurs in that method. Separate `initiateAgeVerification` hashes supplied document bytes but uses an invented encrypted-storage URI (`:317-351`); `completeAgeVerification` trusts a supplied result, with no provider call in the service (`:354-392`). `isUserAgeVerified` returns immediately on the first expired verified record (`:394-404`), so a newer valid record later in iteration need not be considered. One-shot `eligible: true` can therefore conflict with the later eligibility check after a prior record expired.

`recordConsent` makes an unkeyed hash of selected metadata (`:409-448`), not proof of a cryptographic signature of the consent text; the router supplies fixed IP and user agent (`server/routers/complianceRouter.ts:25-39`). `revokeConsent` changes memory but does not call `saveToDisk` (`complianceVault.ts:451-464`): if no later save persists that change, a restart can reload the prior active record. The 2257 builder can call a record `compliant` based on no collected missing fields, including an empty performer list, and never saves it (`:479-527`). Eligibility tests age plus generation and likeness consent (`:539-574`), but global use of this check is not established. Audit-chain calculation interleaves per-record and global entries (`:578-608`), while `verifyAuditIntegrity` computes an unused value using the current clock and unconditionally returns valid (`:619-629`). The report can mark overall compliant based only on age and zero incomplete 2257 records, with no requirement for active consent or any 2257 record (`:651-693`). These are source observations, not a finding about any real person, production record or law. No instance was run and no disk at the service path was touched.

# `server/services/dayShiftDoctor.ts`

**READ: 401 lines, 9,676 bytes. Status REAL arithmetic and fixed presets, financial outcomes UNVERIFIED.** Mounted via `server/routers/dayShiftDoctor.ts:8-100`. Types and four hardcoded pending club entries/illustrative revenue figures occupy `:12-205`; those figures do not prove partnerships or revenue. Shift/VIP split and dancer/club projections use caller input and default 5% platform rate (`:210-334`). Router accepts club and platform rates independently up to 100% (`server/routers/dayShiftDoctor.ts:22-27`), allowing a negative dancer split (`dayShiftDoctor.ts:220-224`). Dancer yearly projection uses 4.33 × 12 weeks (`:274-276`); club yearly projection uses 52 (`:327-333`), a small inconsistency. Schedule returns all busy days even when they exceed the requested shift count (`:348-358`); break-even divides by per-shift dancer amount and can yield Infinity or a negative figure (`:383-394`). An isolated synthetic probe demonstrated these cases; see offline checks part d. No payout or actual booking occurs here.

# `server/services/dayShiftDoctor.test.ts`

**READ: 141 lines, 4,523 bytes. Status REAL pure unit tests, not evidence of a live club or transaction.** Imports the adjacent service and Vitest (`:5-6`) and checks the four preset names/rates, ordinary 85/10/5 splits, VIP, projections, schedule and break-even (`:8-140`). Eleven original cases passed with network blocked; they omit combined rates over 100%, zero earnings and busy days exceeding the target. See offline checks part d.

# `server/services/economic/fepl.ts`

**READ: 88 lines, 2,865 bytes. Status REAL arithmetic helper, enforcement UNVERIFIED.** `economicProtection.ts:8` imports it, but that router has no direct central mount found. `applyFEPL` identifies founders by a case-sensitive name substring and targets 15% (`:22-53`); it floors the shortfall, can make margin negative, mutates the first matching item, and does not add a missing founder. Thus its `:4-5` guarantee does not hold for all inputs. `validateFEPL` calculates separately (`:70-87`). A local synthetic example confirms negative margin and an invalid final founder share; no payment processed.

# `server/services/economic/omegaFailsafe.ts`

**READ: 245 lines, 6,956 bytes. Status REAL arithmetic/validation helpers with a demonstrated defect; system-wide protection UNVERIFIED.** Imported by `server/routers/economicProtection.ts:9`; no direct central mount found. Negative revenue is changed to zero and missing user ID logged as critical (`:46-104`), but `valid` tests whether the *error strings* contain `CRITICAL` (`:106-109`); neither relevant error string includes it. Consequently an input with both conditions returned `valid: true` and two errors in a network-blocked synthetic probe. The file only logs/quarantines metadata in an in-memory array, not an external transaction (`:32-33,208-235`). Split validation checks total and a 70% creator minimum (`:116-162`); unknown-country PPP returns valid (`:168-203`). Absolute-protection claims at `:4-5` are not established.

# `server/services/economic/zeroBillingProtection.ts`

**READ: 135 lines, 4,027 bytes. Status REAL helper, global blocking UNVERIFIED.** Imported by the economic protection router (`server/routers/economicProtection.ts:10`). `shouldBlockCharge` searches reason strings for usage/allowlist tokens (`:27-62`); it does not check a separate premium opt-in despite the comment at `:46`. Payout direction is inferred from substrings in user IDs and transaction type (`:68-95`); blocked attempts are a process-local array (`:20-21,97-135`). This module itself does not intercept Stripe, invoices or all other billing paths; global claim at `:4-7` is not proof.

# `server/services/services/dayShiftDoctor.ts`

**READ: 401 lines, 9,676 bytes. Status retained duplicate; independent runtime use UNVERIFIED.** Opened in full and confirmed Git-blob-identical to `server/services/dayShiftDoctor.ts`; same static presets, split, projection, schedule and break-even limitations apply at this copy's `:152-205,210-401`. The reviewed mounted router imports the outer copy; the nested path is excluded as a TypeScript root (`tsconfig.json:2-3`), which alone does not prove no other consumer. Preserve it; duplicate is not deletion permission.

# `server/services/services/dayShiftDoctor.test.ts`

**READ: 141 lines, 4,523 bytes. Status REAL duplicate pure test.** Opened in full; byte-identical to the outer test and imports its own adjacent nested service (`:5-6`). Eleven tests passed offline independently; they cover the same ordinary cases and have the same omissions (`:8-140`).

# `server/services/services/economic/fepl.ts`

**READ: 88 lines, 2,865 bytes. Status retained duplicate; enforcement UNVERIFIED.** Opened in full and Git-blob-identical to the outer FEPL file. Same name matching, flooring, missing-founder and negative-margin risks occur at `:22-61`; validation is at `:70-87`. Nested copy is excluded as a TypeScript root (`tsconfig.json:3`), not proven unreachable from every runtime.

# `server/services/services/economic/omegaFailsafe.ts`

**READ: 245 lines, 6,956 bytes. Status retained duplicate with same validation defect; deployment UNVERIFIED.** Opened in full and Git-blob-identical to the outer failsafe. Critical metadata and error strings are separated at `:46-104`, while `valid` looks for `CRITICAL` in the strings at `:106-109`; logs stay in memory (`:32-33,208-235`). This nested file is excluded as a TypeScript root (`tsconfig.json:3`), not proven unreachable everywhere.

# `server/services/services/economic/zeroBillingProtection.ts`

**READ: 135 lines, 4,027 bytes. Status retained duplicate; global billing protection UNVERIFIED.** Opened in full and Git-blob-identical to the outer file. It classifies charge reasons by string (`:27-62`), guesses payment direction from IDs/type (`:68-95`) and uses process-local logs (`:100-135`). The nested directory is excluded as a TypeScript root (`tsconfig.json:3`), but that is not proof that all imports are absent.
