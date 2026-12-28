Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Complete legacy paid-media freeze and unit-test reads

# `server/services/polloEmergencyFreeze.ts`

**READ: 48 lines, 1,880 bytes. Status REAL unconditional legacy-path block; coverage and deployment UNVERIFIED.** `isLegacyPolloExecutionAllowed` always returns false; the two legacy assert functions warn with context and throw without contacting any provider (`:17-47`). The KingCam video client calls the Pollo guard before submission ([server/services/kingcamAI.ts:410](../server/services/kingcamAI.ts#L410)). The file does not itself show that every legacy caller actually invokes a guard or that the separate governed control plane is safe; those claims require further caller/coverage review. The execution-mode environment variable is logged as context but cannot make these functions allow a call (`:23-35`).

# `server/services/polloEmergencyFreeze.test.ts`

**READ: 69 lines, 2,712 bytes. Status REAL isolated unit test, result recorded separately when available.** Tests default denial, several environment combinations, denial even with governed-looking values, and the separate legacy-media block (`:26-68`); it imports only Vitest and the pure freeze module. It performs no provider or database call. One parameterized test's title says two explicit unlock values are required (`:37-49`), while the code checks that all combinations stay denied; the title is stale/misleading relative to the permanent freeze.
