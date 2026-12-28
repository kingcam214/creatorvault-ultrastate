Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full read of historical Drizzle schema snapshot 0014

# `drizzle/meta/0014_snapshot.json` — 209,840 bytes

**REAL historical schema metadata; actual database UNVERIFIED.** This MySQL snapshot follows 0013 (`:1-5`), and parsed structural comparison confirms that it adds only `ab_test_variants` while changing no other table. The recreated table (`:6856-6995`) tracks content ID, variant type, titles and thumbnail, impressions, clicks, conversions and control/winner flags; its content foreign key cascades on deletion (`:6971-6984`). It declares no secondary index or unique constraint (`:6970,6994`). Its definition matches the 0012 snapshot before the intervening drop, and `drizzle/0014_chilly_barracuda.sql:1-20` creates it again. This does not restore any data removed if 0013 ran, nor demonstrate that testing occurred; 0015 contains another table drop ([migration records](./18_READ_RECORDS_20261228_hm.md)).

The other historical podcast, social, creator, payment and orchestration structures remain as in 0013 ([record](./18_READ_RECORDS_20261228_jp.md)); status fields do not prove external output or payment. All 49 masked source lines are the same previously classified schema identifiers as 0013, in the same lines; no credential values were recorded. No database or provider was contacted.
