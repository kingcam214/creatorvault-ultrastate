Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full-file understanding of Body Cinema presets, gaming engines and vertical configuration copies

# Individual source records

## `server/services/bodyCinemaPresets.ts` — 67,421 bytes

**Status: REAL static catalog; performance and actual use UNVERIFIED.** The full 1,266-line file defines 39 preset IDs in 11 categories, their descriptive creative instructions, price suggestions, sales copy and scored conversion grades. `server/routers/bodyCinemaRouter.ts:606-655` exposes this catalog and labels performance `unmeasured` at line 655. The types and definitions (`:49-75,78-1217`) hardcode suggested prices, scores, grades and copy; ranking and recommended-price helpers (`:1233-1236,1261-1266`) manipulate those constants, not actual performance records. Copy that says a link is live or a promotion urgent is template language, not evidence that a particular event happened. Contradiction: numeric scores and grades can look measured, while the consumer explicitly says performance is unmeasured. Nothing here proves a rendered video, purchase, conversion rate or owner acceptance.

## `server/services/gaming/gaming.ts` — 16,849 bytes

**Status: SIMULATED / UNVERIFIED.** The 602-line service keeps tournament, player, match, legacy and revenue state in memory; it constructs brackets, models allocations and can ask the shared LLM helper for a playbook. The import `../../_core/llm` resolves to the tracked `server/_core/llm` for this copy. A literal source search found the class declaration in the two copies but no other literal `CreatorVaultGaming` reference; dynamic reachability is not excluded. `GODMOTHER_USER_ID = 1` has a TODO to confirm the actual ID (`:137-142`); allocations are pending modeled entries, with no actual payment or payout integration in this file (`:269-299`). Violations are logged but the amounts are still accumulated (`:317-331`). Match resolution accepts a winner without the shown participant check (`:252-266`); non-single-elimination brackets return empty rounds (`:511-520`), and later single-elimination rounds are placeholders (`:522-571`). The average skill is always zero (`:577-600`); an LLM error returns an empty playbook (`:415-505`). Contradiction: tournament and revenue vocabulary exceeds persistence, competition and actual financial movement demonstrated by this module.

## `server/services/services/gaming/gaming.ts` — 16,849 bytes

**Status: SIMULATED / UNVERIFIED retained duplicate.** Separately opened in full; the blob matches the preceding file, and its in-memory limitations and line numbers are identical. However, the same relative import `../../_core/llm` resolves here to `server/services/_core/llm`, for which no corresponding tracked `.ts` target exists at the source commit. This is a concrete path-context difference despite identical content; other untracked runtime resolution is unknown. No literal class consumer was found. It does not establish a reachable real tournament or transfer.

## `server/services/verticalConfig.ts` — 25,086 bytes

**Status: REAL configuration; production state UNVERIFIED.** This full 577-line catalog defines seven verticals: YouTube educator, VaultX adult premium and long-form demos marked ACTIVE; shortform, fitness, music and agency marked PENDING (`:99-104,187-192,235-240,283-288,331-336,379-384,463-468`). `server/routers/verticalPackRouter.ts:15` imports the primary list/filter helpers; `server/services/verticalPackService.ts:20,186` consumes `getVerticalConfig`. The comment says lookup throws for non-ACTIVE entries, but the implementation only throws for unknown IDs and returns pending configurations (`:555-562`); `getActiveVerticals` separately filters (`:565-569`). Some copy contains guarantees and unresolved placeholders (`:260-266,355-361`): these are authored templates, not observed outcomes. ACTIVE is a configuration flag, not proof of deployment, a connected flow or a sale.

## `server/services/services/verticalConfig.ts` — 25,086 bytes

**Status: REAL configuration copy; actual reachability UNVERIFIED.** Separately opened in full; the blob is identical to the primary version. Its adjacent nested `verticalPackService.ts:20,186` imports and uses its lookup; any external invocation of that nested service remains unverified. The seven flags and the mismatch between the non-ACTIVE-throwing comment and actual lookup (`:555-569`) are the same. Its copy, prices, guarantees and ACTIVE labels are not evidence of live functioning.
