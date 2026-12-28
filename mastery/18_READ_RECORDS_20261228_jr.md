Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full read of historical Drizzle schema snapshot 0015

# `drizzle/meta/0015_snapshot.json` — 206,082 bytes

**REAL historical MySQL schema metadata; current database UNVERIFIED.** This snapshot links to 0014 (`:1-5`) and, following a full line read, a parsed comparison shows that only `ab_test_variants` was removed, with no change to any remaining table. Its full table definitions match snapshot 0013, although the snapshot identity and parent differ. The matching `drizzle/0015_brave_shotgun.sql:1` drops the table that 0014 recreated ([migration record](./18_READ_RECORDS_20261228_hm.md)); running such a drop would delete its rows, but neither migration application nor actual loss is established. The previous snapshot's A/B fields and foreign key are described in [0014](./18_READ_RECORDS_20261228_jq.md).

The content, creator, payment, social, podcast and orchestration schemas remain, including analysis references without the three dropped foreign keys (`:7173-7310`, [0012](./18_READ_RECORDS_20261228_jo.md)). Status and metric columns are not proof of rendered output, published posts or paid money. All 49 masked lines match previously classified schema identifiers in 0013 line by line; no credential values were recorded, and no database or provider was contacted.
