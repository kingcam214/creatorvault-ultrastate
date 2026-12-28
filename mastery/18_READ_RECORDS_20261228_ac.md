Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Complete VaultPay, crypto and marketplace implementation reads

# `server/routers/vaultPay.ts`

**READ: 117 lines, 3,323 bytes. Status SIMULATED calculators, not payment execution.** Mounted at [server/routers.ts:977](../server/routers.ts#L977), it forwards follower, revenue and percentage inputs to `server/services/vaultPay.ts` for projections, comparisons, split calculations, estimated taxes, payout schedules and break-even figures (`:11-116`). Each percentage is independently bounded but the creator and recruiter shares are not bounded together (`:70-77`), and zero is permitted for annual revenue and per-follower income (`:83-90,109-115`). The functions do not perform bank/provider payouts; their errors are recorded in the service entry below.

# `server/routers/marketplace/cryptoPayouts.ts`

**READ: 9 lines, 876 bytes. Status SIMULATED, mounted API; no crypto payout implementation in this file.** Mounted at [server/routers.ts:1043](../server/routers.ts#L1043), it always returns an empty payout list, generates a timestamp request ID and a `pending` response without persistence or a transfer, returns a fixed currency list, and reports any supplied ID as pending with a null transaction hash (`:3-8`). Calling the request procedure cannot establish that a payout was queued or money was transferred; downstream code is not called by this file.

# `server/services/vaultPay.ts`

**READ: 356 lines, 9,936 bytes. Status SIMULATED projections and tax estimates, not transaction or tax-filing code.** Implements VaultLive and TriLayer examples, fixed competitor shares, assumed growth multipliers, split arithmetic, a simplified US tax estimate, assumed payout schedules, and a break-even projection (`:49-356`). Values are model assumptions, not observed earnings, legal/tax advice, verified competitor terms or actual transfers. It uses 85% of gross for VaultLive (`:70-71`), unlike the fee-adjusted canonical Stripe payout rule ([stripeCreatorPayouts.ts:22](../server/services/stripeCreatorPayouts.ts#L22)); they cannot be presented as identical payout amounts. TriLayer uses 70/20/10 of gross (`:88-109`).

**Reproduced offline with synthetic values:** `stateTaxRates[state] || 0.05` turns explicitly configured TX/FL zero rates into 5% (`:269-278`); TX annual revenue 100,000 returned state tax 5,000. Independently permitted 80% creator plus 50% recruiter returns platform -30 on total 100 (`:211-225`; router `:70-77`). Annual revenue zero produces an effective-rate NaN (`:280-282`), and zero average revenue per follower produces infinite followers needed (`:340-348`); the router accepts both zeros (`vaultPay.ts` router `:83-90,109-115`). These are pure-function checks with Node 22 and no DB/provider/network, not proof of a displayed or filed tax result.

# `server/routers/vaultMarketRouter.ts`

**READ: 18 lines, 1,361 bytes. Status SIMULATED CRUD with REAL provider-backed generic text request; current configuration UNVERIFIED.** Mounted as `vaultMarket` ([server/routers.ts:974](../server/routers.ts#L974)). `getData` returns an empty list; `create` echoes input with a timestamp; `update` and `delete` return positive flags without reading or persisting anything (`:7-10,15-17`). `getInsights` can call OpenAI with a generic prompt but supplies no actual marketplace records (`:11-14`). The fake success flags do not establish a created, updated or deleted product.

# `server/routers/vaultmarket.ts`

**READ: 23 lines, 1,489 bytes. Status SIMULATED CRUD and product list with REAL provider-backed generic text request; configuration UNVERIFIED.** This separately named router is mounted as lowercase `vaultmarket` ([server/routers.ts:983](../server/routers.ts#L983)); it has the same echo-only create/update/delete pattern and an always-empty product list (`:7-20`). The nearly identical capitalization is a wiring distinction, not evidence of two functional stores. Its insights request is generic and has no marketplace data (`:11-14`).

# `server/routers/crossVerticalMarketplace.ts`

**READ: 46 lines, 1,746 bytes. Status REAL database-query code with SIMULATED fixed vertical catalog and non-personalized recommendations; live results UNVERIFIED.** Mounted at [server/routers.ts:864](../server/routers.ts#L864). The search accepts vertical and price filters but uses only a title `LIKE` filter with a 20-row limit and no status or owner condition (`:10-19`); it selects entire product rows, including possible digital-file URLs and fulfillment data in [drizzle/schema.ts:293-315,341-359](../drizzle/schema.ts#L293). It requires authentication but not purchase entitlement in the shown procedure. `recommendProducts` accepts interests and budget but ignores both, returning the first ten active product rows without a ranking (`:36-44`). The seven verticals are hard-coded (`:22-33`). Actual rows, exposure and client display were not checked.

# `server/services/marketplace/marketplace.ts`

**READ: 441 lines, 10,965 bytes. Status SIMULATED in-memory product/order model and calculations, not a real checkout or settlement service.** It builds product, pending checkout and completed-order objects in memory (`:88-188`), marks instant orders delivered and offers a local status-mutating fulfillment function (`:183-199`), calculates recommendations, upsells and analytics from supplied arrays (`:228-386`), and mutates supplied objects for admin actions (`:389-440`). No database, Stripe, actual delivery, authentication or money transfer occurs in the class. The default commission is 70/20/10 (`:108-113`), not the fee-adjusted 85% creator rule of [stripeCreatorPayouts.ts:22](../server/services/stripeCreatorPayouts.ts#L22). Storefront identity and rating include fixed/example values (`:214-225`). The root API creates an instance ([server/routers.ts:9-10,300-303](../server/routers.ts#L9)), but this alone does not show its simulated checkout is used by the real Stripe route. Do not conflate a returned `completed` or `delivered` object with a verified transaction.
