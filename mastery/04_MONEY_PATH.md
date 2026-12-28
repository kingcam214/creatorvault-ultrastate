Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Generated: 2026-12-28 UTC | Purpose: Trace the shortest investigated real-money path without pretending it is proven

# First-dollar path

**UNKNOWN:** No inspected evidence establishes a presently usable shortest path from a real fan's payment to real creator funds. Do not take a payment on the strength of this source review.

| Link | Source finding and classification |
|---|---|
| Choose a creator/offer | **FACT — UNVERIFIED:** `/reshula24` mounts a page that loads tiers (`client/src/App.tsx:525`; `client/src/pages/ReshulaProfile.tsx:21-43`). Normal `/subscribe/:creatorId` is a closed static page (`client/src/App.tsx:446`; `client/src/pages/FanSubscribe.tsx:3-16`). |
| Start a charge | **FACT — UNVERIFIED:** The Reshula page calls a protected Stripe checkout procedure (`client/src/pages/ReshulaProfile.tsx:21-43`; `server/routers/stripeCheckout.ts:93-135`). Existence of code is not a charge. |
| Return to site | **FACT — BROKEN source path:** Checkout points to `/subscription-success`, while the inspected route is `/subscription/success` and redirects elsewhere (`server/routers/stripeCheckout.ts:131`; `client/src/App.tsx:673`). No literal `/subscription-success` App route was found. |
| Confirm payment | **FACT — UNVERIFIED:** Source mounts a raw Stripe webhook with signature-verification logic and event handling (`server/_core/index.ts:187-188`; `server/_core/stripeWebhook.ts:23-61`). Provider settings, delivery and receipt are unknown. |
| Give access/deliver | **UNKNOWN:** Entitlement after this particular subscription, access to intended content, and saved fulfillment were not traced end to end or exercised. Marketplace UI is closed (`client/src/pages/Marketplace.tsx:11-16`); GSOE's separate checkout handler is simulated (`client/src/pages/greatest-show/FanSubscription.tsx:95-103`). |
| Calculate creator share | **FACT — UNVERIFIED:** One Stripe settlement service computes 85% of net after actual processor fees (`server/services/stripeCreatorPayouts.ts:22-34,75-145`). Other product calculations differ; do not assume one applies universally. |
| Move funds | **FACT — UNVERIFIED:** Source has Connect transfer/reconciliation logic (`server/services/stripeCreatorPayouts.ts:148-202`); a separate manual approval can complete a payout with fabricated proof text (`server/routers/payouts.ts:89-113`; `server/services/payoutService.ts:300-351`). No actual transfer or bank receipt was inspected. |

**INFERENCE:** Reshula's page plus subscription checkout is the most direct existing entry identified in this bounded review, but its return, access and bank receipt are not proven. Repairing the return route alone would not prove the rest of the chain; no changes are authorized here.
