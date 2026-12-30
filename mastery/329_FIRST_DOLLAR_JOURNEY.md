Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-30 UTC | Purpose: Trace the first dollar without pretending separate payment paths are one proven journey

# First dollar: fan pays → gets access → creator gets paid

Reading scope: the existing `mastery/` files linked below were reopened in full at audit-branch head `cec32d365b595b0c5fd4ff12db17c8e303ab0f61`, except `STATE.md`, read with this task's pause edit. No additional source files or live systems were read for this card. The complete list is in [start here](./327_00_START_HERE.md).

**CONFIRMED-IN-SOURCE** means the stated code connection exists in the reviewed source, not that it ran or worked live. **BROKEN** means the stated connection is held, disconnected, or not established by this trace; it does not mean every alternative path fails. No live site, provider, database, purchase, delivery or payout was checked for this card. Actual payment, access, delivery, transfer and bank receipt are **UNKNOWN**.

## A. Fan subscription: entry and return

| Link | Status and what the reviewed source says | Evidence |
|---|---|---|
| Main fan subscription page → checkout | **BROKEN:** the page says access is not open for sale and has no purchase action. | [Money trace, line 9](./19_MONEY_PATH_AND_RISKS_20261228_a.md#L9); [payout review, line 14](./03_PILLARS_d.md#L14) |
| Separate Reshula profile → subscription checkout request | **CONFIRMED-IN-SOURCE:** this profile calls a protected checkout procedure that creates a subscription session with fan, creator and tier metadata. A code connection is not a real purchase. | [Payout review, line 14](./03_PILLARS_d.md#L14); [money trace, line 10](./19_MONEY_PATH_AND_RISKS_20261228_a.md#L10) |
| Subscription checkout → success return in pinned main | **BROKEN:** the requested `/subscription-success` return route is absent; a different similarly named route redirects elsewhere. Actual payment and subsequent access remain **UNKNOWN**. | [Payout review, line 14](./03_PILLARS_d.md#L14) |
| Payment → subscription access and actual content delivery | **BROKEN / not established in this trace:** a checkout session and a return page are not evidence of an entitlement or content reaching the buyer. Whether another path provides access is **UNKNOWN**. | [Money trace, lines 9–10](./19_MONEY_PATH_AND_RISKS_20261228_a.md#L9-L10); [line 29](./19_MONEY_PATH_AND_RISKS_20261228_a.md#L29) |

**PR #55:** At the pre-writing GitHub check on 2026-12-30, [PR #55](https://github.com/kingcam214/creatorvault-ultrastate/pull/55) was **OPEN and unmerged**, with head `3a90ae9ba52c5a782acb373a4d3219484f837e50`; the saved branch comparison also records an unmerged four-file return change. The change is about the subscription return route; it does **not** establish a real purchase, access, content delivery, creator transfer, bank payout or deployment. [Saved state, branch comparison](./STATE.md#L48); [pinned-main route gap](./03_PILLARS_d.md#L14). Do not treat that PR as merged or live.

## B. Separate verified commerce settlement path

The following is a source trace for supported commerce, **not** evidence that the closed subscription page above reaches it. Buyer entry and actual delivery are not established here.

| Link | Status and boundary | Evidence |
|---|---|---|
| Checkout request | **CONFIRMED-IN-SOURCE:** a protected commerce procedure resolves a product, course or service and creates a Stripe session. A user-facing entry and real charge are **UNKNOWN**. | [Money trace, line 11](./19_MONEY_PATH_AND_RISKS_20261228_a.md#L11) |
| Provider event → verified paid checkout | **CONFIRMED-IN-SOURCE:** a webhook checks the signature and requires a paid checkout before settlement; if configuration is missing it can acknowledge while skipping processing. Actual provider setup and delivery are **UNKNOWN**. | [Money trace, line 12](./19_MONEY_PATH_AND_RISKS_20261228_a.md#L12); [payout review, line 13](./03_PILLARS_d.md#L13) |
| Paid evidence → creator share | **CONFIRMED-IN-SOURCE:** supported ownership is resolved, amount/currency and captured charge checked, and the newer payout calculation uses 85% of net after Stripe fees; conditions can hold or defer it. | [Money trace, line 13](./19_MONEY_PATH_AND_RISKS_20261228_a.md#L13) |
| Paid evidence → order, enrollment or sale record | **CONFIRMED-IN-SOURCE:** recognized commerce checkout reaches a payout-linked fulfillment service that writes records. That is not proof the buyer actually received usable content or access. | [Money trace, line 14](./19_MONEY_PATH_AND_RISKS_20261228_a.md#L14) |
| Eligible creator share → connected Stripe balance | **CONFIRMED-IN-SOURCE:** the eligible path reconciles and requests a connected-account transfer. An actual transfer is **UNKNOWN**. | [Money trace, line 16](./19_MONEY_PATH_AND_RISKS_20261228_a.md#L16) |
| Connected balance → creator's bank | **BROKEN / not established in this trace:** a transfer to a connected Stripe balance is not evidence of a bank deposit. Actual bank receipt is **UNKNOWN**, not disproved. | [Money trace, line 17](./19_MONEY_PATH_AND_RISKS_20261228_a.md#L17) |

## C. Separate VaultX and message paths

| Link | Status and boundary | Evidence |
|---|---|---|
| VaultX PPV payment → purchase/unlock record | **CONFIRMED-IN-SOURCE:** the settlement path checks payout-related metadata and writes a purchase and counters; it can unlock before payout is transferred. Actual protected media delivery and transfer are **UNKNOWN**. | [Money trace, line 15](./19_MONEY_PATH_AND_RISKS_20261228_a.md#L15); [VaultX review, lines 35–41](./03_PILLARS_b.md#L35-L41) |
| Paid message payment → unlock | **CONFIRMED-IN-SOURCE:** the path checks a succeeded payment intent and matching message/fan metadata before returning content. Real payment, delivery and storage-level privacy are **UNKNOWN**. | [Message trace, lines 9–11](./19_MONEY_PATH_AND_RISKS_20261228_b.md#L9-L11) |
| Paid message unlock → exactly-once credit | **BROKEN / not established in source:** the ignored unlock insert's affected-row result is not checked before subsequent credits; the named unlock index is nonunique in the reviewed schema. Actual replay effects are **UNKNOWN**. | [Message trace, line 12](./19_MONEY_PATH_AND_RISKS_20261228_b.md#L12) |
| Paid message credit → connected transfer → bank | **BROKEN / not established in this trace:** the inspected procedure credits an internal balance; it does not itself make a Connect transfer. Later transfer and bank receipt are **UNKNOWN**. | [Message trace, lines 13–14](./19_MONEY_PATH_AND_RISKS_20261228_b.md#L13-L14) |

**Safety distinction:** a separate public legacy procedure can write paid-looking records based on caller-supplied information without independent Stripe verification. It is not the verified webhook above; actual exploitation or loss is **UNKNOWN**. [Risk trace, lines 19–22](./19_MONEY_PATH_AND_RISKS_20261228_a.md#L19-L22).
