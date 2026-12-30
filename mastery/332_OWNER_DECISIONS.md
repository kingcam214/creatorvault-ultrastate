Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-30 UTC | Purpose: Keep only founder choices that cannot be made by either assistant

# Decisions that belong to Cam

Reading scope: the existing `mastery/` files linked below were reopened in full at audit-branch head `cec32d365b595b0c5fd4ff12db17c8e303ab0f61`, except `STATE.md`, read with this task's pause edit. No additional source files or live systems were read for this card. The complete list is in [start here](./327_00_START_HERE.md).

This is a future reference, not a request to decide anything now. Do not use it to interrupt the present writing task or re-ask settled decisions. Current live conditions and existing contract terms are **UNKNOWN**.

1. **Which owner-visible creator journey to prove first, and what result Cam will accept.** Separate code, tests and a health check do not show that a creator's complete journey worked. The first-dollar trace and historical release make the gap concrete. [Money trace](./19_MONEY_PATH_AND_RISKS_20261228_a.md#L7-L17); [historical release](./233_RUN_METADATA_AND_FIXTURE_RELEASE_20261229.md#L20-L24); [owner's proof standard](./01_OWNER_CHARTER.md#L13).
2. **Which payout and commission policy applies to each product, consistent with any existing agreements.** The reviewed paths describe different fee bases and splits, and one recruiter calculation can total 105%. Neither assistant can infer the intended contractual terms from those contradictions. [Money rules](./19_MONEY_PATH_AND_RISKS_20261228_a.md#L26-L27); [message rule](./19_MONEY_PATH_AND_RISKS_20261228_b.md#L12-L14); [recruiter calculation](./03_PILLARS_c.md#L34).
3. **Whether and when to resume the paused exhaustive audit.** The source count and deferred work remain recorded, but inventory is not mastery. [State counts](./STATE.md#L11-L14); [pause](./STATE.md#paused-by-owner--2026-12-30).
4. **Whether to authorize a future action that would spend money, delete data, take the site offline, or otherwise requires Cam's approval under the instruction governing that task.** This document itself authorizes none of those actions; assistants should not turn ordinary reversible work into needless approval requests. [Owner charter, lines 9–13](./01_OWNER_CHARTER.md#L9-L13).

## Already settled — do not ask again

Cam's direction for Body Cinema is creator-level `owner_attested` bookkeeping, not a third-party identity-provider project; respect the owner instruction and the scope of the task at hand. The reviewed code resolves creator ownership and checks creator-level attestation; a later revocation check is not evidence of cancellation of a render already past its final check. Attestation is not independent verification of identity or consent. [Attestation source record](./314_SAME_SOURCE_BRANCH_COMPLETE_20261229.md#L31-L38); [evidence limits](./226_BODY_CINEMA_EVIDENCE_GATE_PR_11_20261228.md#L9-L10).
