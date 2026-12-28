Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Individually read manual payment, membership and checkout-recovery screens

## `client/src/pages/AdminManualPayments.tsx` — 9,287 bytes

**Status: REAL page wired to source router; money outcomes UNVERIFIED.** Mounted at `client/src/App.tsx:505`; queries pending orders and revenue, offers a confirmation dialog and sends only `orderId` to `trpc.manualPayment.confirmManualPayment` (`:17-34,115-125,181-219`). The warning asks a human to verify receipt, but client text cannot enforce payment receipt. The server's comment says admin only, yet `server/routers/manualPayment.ts:37-61` uses `protectedProcedure`, which checks a user exists but not their role (`server/_core/trpc.ts:14-29,33-41`); it is mounted at `server/routers.ts:909`. The downstream service updates matching marketplace order status to paid without checking owner role or payment proof and attempts challenge credit (`server/services/manualPayRevenue.ts:107-140`); whether reachable or exploited in production is unknown. A separate mismatch: creation generates an ID but does not insert it (`manualPayRevenue.ts:48-61,71-76`), while the schema generates its own ID (`drizzle/schema.ts:373-375`); returned ID can differ from the saved order. The screen labels creator/recruiter/platform 70/20/10 (`:101,157-175`), not evidence of a transfer and inconsistent with other platform payment splits. No database, payment provider or production endpoint was accessed.

## `client/src/pages/AdminPayouts.tsx` — 1,370 bytes

**Status: PLANNED/closed static screen.** `App.tsx:504` mounts this page; it says no payout can be moved or record changed here (`:5-10`) and implements no queries or buttons. This page cannot independently prove the wider platform payout flow is closed; other source payout services exist, and current deployment was not checked.

## `client/src/pages/CheckoutRecovery.tsx` — 2,736 bytes

**Status: UNVERIFIED unmounted recovery UI.** Reads `session_id` and `checkout_url` from the browser query, permits navigation only to specific Stripe HTTPS domains and explains how to return (`:3-45`). No import of this component was found in the source client or server, including `App.tsx`; separately named abandoned-checkout service functions are not proof of a route to it. The statement that a supplied link came from a real session (`:20-22`) is unconditional: the page does not retrieve or verify that session. `URLSearchParams` decodes the value and a second `decodeURIComponent` can throw for malformed percent sequences (`:4-8`); not tested in a browser. A valid-looking URL is not payment or delivery proof.

## `client/src/pages/CreatorSubscriptionTiers.tsx` — 3,444 bytes

**Status: PLANNED/closed static screen.** Mounted at `App.tsx:401`; displays membership-not-open language, background media and links to Body Cinema and the media vault (`:3-44`). It has no tier editor, checkout or saving action. The source says no offer is open from here; it does not verify other routes or real deployment.

## `client/src/pages/CreatorSubscriptions.tsx` — 6,877 bytes

**Status: REAL read-only list plus PLANNED sales flow.** Mounted at `App.tsx:413`; uses auth and `subscriptions.getCreatorTiers` for the current user (`:3-13`) then displays saved tier ideas without sale, edit or purchase actions (`:35-50,64-93`). While data is undefined, including on a query failure, `savedTiers` is an empty array (`:8-13`), so the empty-state wording can be indistinguishable from an actual zero-row result. Statements that no membership is open refer to this room, not proof of every backend path or production state.

## `client/src/pages/MySubscriptions.tsx` — 236 bytes

**Status: PLANNED generic visual surface, not source-routed here.** Renders `VisualCommandSurface` with a title (`:1-7`); `App.tsx:231` comments out its import and `:403` redirects `/my-subscriptions` to the creator subscriptions page. It does not itself retrieve actual fan subscriptions or verify access.

## `client/src/pages/PayoutSetup.tsx` — 1,680 bytes

**Status: PLANNED/closed static screen.** Mounted at `App.tsx:518`; it explicitly says payout setup is not open and accepts no financial details (`:3-14`). The link leads to `/demos-home`. This establishes only what the source page offers, not whether a creator was ever paid through a different backend route.

## `client/src/pages/SubscriptionSuccess.tsx` — 716 bytes

**Status: UNVERIFIED unmounted static success screen.** It displays confirmed subscription and active benefits unconditionally, without checking payment or access (`:4-13`). `App.tsx:673` redirects `/subscription/success` to `/creator/subscriptions` instead of mounting this component; whether any other build or route uses it is unverified. Its message is not evidence a subscription occurred.

## `client/src/pages/Subscriptions.tsx` — 229 bytes

**Status: PLANNED generic visual surface.** The component only renders `VisualCommandSurface` (`:1-7`); its import is commented at `App.tsx:251`, and `/subscriptions` redirects to the creator list (`App.tsx:578`). It contains no subscription checkout or access verification.

## `client/src/pages/TestCheckout.tsx` — 375 bytes

**Status: SIMULATED static stub.** `App.tsx:674` mounts it on a development-named path, but its only content is a heading and a statement that it is a stub (`:1-10`). There is no checkout or payment action, and its existence says nothing about real or test payments.
