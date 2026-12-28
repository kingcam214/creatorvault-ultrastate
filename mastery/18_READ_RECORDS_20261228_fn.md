Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full-file records for DayShift, Spanish creator guide and KingCam guide

# Three full-file records

## `client/src/pages/DayShiftDoctor.tsx`

**Status: REAL routed calculator UI with fixed illustrative club data; joining and real revenue UNVERIFIED.** `/dayshift-doctor` mounts it (`App.tsx:186,380`). The page sends user-entered revenue and shift counts with a fixed 10% club commission to the public split and projection queries and requests a Dallas club list (`:15-34`). It displays 85/10/5 labels, weekly/monthly/yearly estimates and returned club status and figures (`:53-219`). The Join button has no click handler or link (`:221-229`).

**Contradiction/limits:** its heading calls these integrated partner clubs (`:161-168`), whereas the audited service supplies four hardcoded pending entries and illustrative numbers (`server/services/dayShiftDoctor.ts:152-205`; [service record](./18_READ_RECORDS_20261228_bl.md)). These are not established partnerships or earnings. Independent socket-blocked tests found calculator edge cases, including possible negative splits for other accepted rate inputs; the page fixes its displayed club rate at 10% ([test record](./20_OFFLINE_CHECKS_20261228_d.md)). No payout, booking, club or live website was checked.

## `client/src/pages/GuiaCreador.tsx`

**Status: REAL routed static Spanish guide; described payout and streaming flow CONTRADICTED by current destination pages.** `/guia` mounts it (`App.tsx:139,494`). It instructs creators to set up Cash App or PayPal, go live, receive a nominal 85% of tips, and wait for an administrator to confirm tips (`:18-80`); buttons link to `/payout-setup` and `/vaultlive` (`:29-30,44-45,88-90`).

**Contradiction:** the currently routed payout setup explicitly says setup is closed and has no form ([payout record](./18_READ_RECORDS_20261228_ed.md)); `/vaultlive` says live rooms, tips and payouts are not ready ([live record](./18_READ_RECORDS_20261228_ew.md)). Thus following this guide's named buttons cannot establish the described setup or stream from those landing pages in the inspected source. Its numerical $5 example does not prove a charge or paid creator. Other separately mounted live APIs have their own risks; no account or transaction was tested.

## `client/src/pages/KingCamGuide.tsx`

**Status: REAL redirect, intended guide PLANNED.** `/kingcam/guide` mounts it (`App.tsx:200,560`); its effect sends the browser to `/kingcam` and returns no UI (`:10-18`). The comment explains that a prior guide used a rejected visual identity and says not to replace it with a synthetic identity before an accepted full-body performance (`:4-8`). This is a source-stated reason, not a verification of the historic rejection or whether the destination works today. No source or render was used.
