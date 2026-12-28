Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Provisional money-path supplement for message unlocks, attribution and telemetry

# Paid direct-message route — source only

This is an additional path, not a claim that all payments share the same mechanism. No production, database or provider test was performed.

| Link | Classification and evidence |
| --- | --- |
| Creator sends a locked message | **CONFIRMED-IN-SOURCE**, not live-proven: stores a message with a minimum PPV price and suppresses its body/media in the initial notification (`server/routers/messageRouter.ts:214-277`). |
| Fan initiates payment | **CONFIRMED-IN-SOURCE**: the signed-in fan must be the conversation's fan and receives a Stripe payment-intent secret (`server/routers/messageRouter.ts:280-315`). Real checkout and payment remain unverified. |
| Payment confirmation and access | **CONFIRMED-IN-SOURCE, with accounting defect**: retrieves the intent and checks succeeded status plus message/fan metadata before inserting unlock and returning content (`server/routers/messageRouter.ts:318-342,367-388`). Storage-level privacy and production constraints are unverified. |
| Exactly-once credit | **BROKEN / NOT ESTABLISHED IN SOURCE**: the ignored unlock insert's affected-row result is not checked before counters, internal balance and transaction writes (`server/routers/messageRouter.ts:338-365`). The schema's index named `uniqueUnlock` is declared as a nonunique `index` (`drizzle/schema.ts:1815-1825`). Separate operations lack a shared atomic transaction; the live schema and actual replay outcome are unverified. |
| Amount allocated to creator | **CONTRADICTORY RULES**: message credit uses 85% of gross (`server/routers/messageRouter.ts:54-56`), whereas the canonical Stripe settlement uses net after processing fees (`server/services/stripeCreatorPayouts.ts:22-30`). No real amount or applicable policy is established from this comparison alone. |
| Transfer and bank receipt | **NOT CONFIRMED FOR THIS PATH**: this procedure increments an internal balance and transaction row; it does not execute a Connect transfer (`server/routers/messageRouter.ts:352-365`). Any later payout path, provider transfer and bank receipt require separate evidence. |

# Attribution is not payment proof

The signed-in distribution purchase-attribution procedure records a caller-provided amount without checking a provider payment (`server/routers/distributionRouter.ts:608-637`). The agent telemetry logger similarly accepts caller-supplied `revenueGenerated` (`server/routers/agentTelemetryRouter.ts:294-319`). These affect their respective reporting tables; neither finding alone proves a change to the separate challenge ledger or any payout. The challenge hook and Telegram validation issues are separately documented in [18_READ_RECORDS_20261228_cf.md](./18_READ_RECORDS_20261228_cf.md) and [18_READ_RECORDS_20261228_ce.md](./18_READ_RECORDS_20261228_ce.md).

Potential controls, not authorized to implement in this task: verified provider events, unique payment claims, atomic settlement, consistent fee basis, authenticated ownership, private media delivery and independent reconciliation. They are recommendations for later authorization, not evidence of a fix or a guarantee against future failure.
