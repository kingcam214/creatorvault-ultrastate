Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full-read records for owner money and account views, loyalty and analytics

## `client/src/pages/KingMoneyMission.tsx` — 6,849 bytes

**Status: REAL ledger view with misleading aggregation; actual money UNVERIFIED.** `/king/money-mission` mounts it (`client/src/App.tsx:201,469`). It sums `recentTransactions` to present a verified ledger amount and target progress (`:18-25,32-49`), but the backend supplies only the latest 20 rows, so this is not necessarily total challenge revenue (`server/routers/challengeAutomationRouter.ts:1529-1538`). A query error also becomes the empty-ledger wording after loading (`:19-22,62`), though the backend throws on failure (`challengeAutomationRouter.ts:1560-1562`). The separately mounted dashboard API is login-protected, not king-gated, and selects all challenge records, recent active-challenge transactions and agent reports without a shown caller filter (`server/routers.ts:1079`; `challengeAutomationRouter.ts:1529-1553`); conditional information-exposure risk, not evidence of actual access. Previous challenge-credit weaknesses and startup deletion risk apply; a row alone does not prove funds landed.

## `client/src/pages/KingUsers.tsx` — 12,028 bytes

**Status: REAL account-administration client; writes and results UNVERIFIED.** Routed at `/king/users` (`client/src/App.tsx:202,455`), it searches and filters users, calls `users.updateRole` immediately on selection and changes creator status; details button only shows a coming-soon toast (`:13-45,191-253`). Backend methods are `kingProcedure`, with a separate role-assignment assertion (`server/routers.ts:409-434`), so the UI is not the security boundary. Failed or missing list data can display zero users and “No users found” without an explicit query error (`:82-89,258-262`). No users or roles were accessed or modified.

## `client/src/pages/OwnerStatus.tsx` — 5,918 bytes

**Status: REAL owner-gated registry display; claimed system health UNVERIFIED.** `/owner-status` mounts it (`client/src/App.tsx:70,522`). It fetches owner-control stats, bots and logs before its client-side owner/admin check (`:16-43`); the methods themselves have owner/admin middleware (`server/routers/ownerControl.ts:23-31,45-46,66-74`). The “What Works” section shows registry counts, not end-to-end functional proof, and “What Advanced” shows recent log text, not independent verification (`:45-47,63-108`). It does not display query failures and can show no recent activity on failure. No system check was run.

## `client/src/pages/VaultAnalytics.tsx` — 5,520 bytes

**Status: DEAD/unmounted legacy dashboard with SIMULATED fallback metrics.** Its App import is commented (`client/src/App.tsx:99`); it attempts an optional `vaultAnalytics.getAnalytics` query (`:16-17`). Missing or falsey values are replaced with fixed user, bot and conversion numbers, while growth, revenue-source percentages and every health figure are static (`:34-53`). Consequently a genuine numeric zero can be replaced by a fabricated nonzero fallback, and none of those values establishes real status. No analytics were queried.

## `client/src/pages/MyLoyaltyPortal.tsx` — 12,272 bytes

**Status: SIMULATED underlying profile with contract mismatch; real tiers, monitoring and pay UNVERIFIED.** `/my-loyalty` mounts it (`client/src/App.tsx:158,636`). It expects numeric tiers, scores, task counters, creator name and warnings (`:6-19,45-62`) and displays fixed perks, split percentages, point changes and disciplinary rules (`:6-34,109-133,157-173,202-214`). `loyalty.getMyProfile` instead returns a fixed bronze string tier, zero points and no expected score/name fields; events and warnings are fixed empty (`server/routers/loyaltyRouter.ts:44-51`). Thus it defaults to the “Developing” tier while important values are absent, and its declarations that every action is tracked and tier determines pay are not established by this UI. Literal `// @ts-ignore` text appears in JSX at `:181,184`. No personal profile or payout checked.

## `client/src/pages/RecruitmentDashboard.tsx` — 8,840 bytes

**Status: DEAD/unmounted legacy recruitment interface; called contract absent.** Its App import is commented (`client/src/App.tsx:264`); it attempts optional `getLeads`, `getSequences`, and `createOutreachSequence` methods (`:14-20,79-80`) but the mounted `recruitmentWeaponRouter` instead exposes message generation, stats and funnel generation (`server/routers/recruitmentWeaponRouter.ts:9-60`). Casting to `any` hides the mismatch; the no-op optional fallback is not proof of usable endpoint behavior and the empty pipeline can also mask errors (`:38-51,85-90`). No outreach was created or sent.
