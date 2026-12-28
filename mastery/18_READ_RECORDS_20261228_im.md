Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of controlled-trailer asset manifests and private process snapshots

All four are **READ, REAL historical artifacts; current state and actual media provenance UNVERIFIED**. Both process snapshots were opened and parsed fully in memory, with environment values withheld; no credential was used or copied.

# `testing/controlled-trailer-proof/20260508T042750Z/reports/asset-manifest.json` — 4,784 bytes

Lists eight historical logo, video and image paths with timestamps, sizes and codec/dimension probes (`:5-197`). Two hero videos have matching size and probe details (`:48-106`), but those facts alone do not prove identical bytes. Its policy claims use of verified live assets and exclusion of fabricated uploads (`:4`), which is not itself proof of creator rights, provenance or current availability.

# `testing/controlled-trailer-proof/20260508T043042Z/reports/asset-manifest.json` — 4,814 bytes

Individually lists the same eight source assets and media measurements (`:5-197`); its policy wording differs from the first (`:4`). The changed policy language does not independently prove a new render or actual source verification. The later final-output hash matches the earlier validation report, as noted in [trailer records](./18_READ_RECORDS_20261228_il.md).

# `testing/controlled-trailer-proof/20260508T042750Z/reports/pm2-status-after-render.json` — 16,415 bytes

Historical process snapshot containing environment-bearing records; all values are withheld. `REPLICATE_API_TOKEN` occurs at `:306,320,413,465` and `OPENAI_API_KEY` at `:308,318,463`, each credential-shaped or unknown. No value was printed, copied, used or tested, and no claim is made about current validity. The snapshot cannot establish current production status.

Full sanitized structure: two process objects, identified in memory as the application and the log-rotation module, both recorded online in fork mode; PM2 IDs 6 and 0, with 13 and 0 restarts respectively. The nested process/environment metadata, monitoring and action structures were inspected with all environment and unrecognized values withheld, including numbered keys. These are historical point-in-time process claims, not evidence that the rendered output or a user journey worked.

# `testing/controlled-trailer-proof/20260508T043042Z/reports/pm2-status-after-render.json` — 16,428 bytes

Separately opened historical process snapshot; all environment values are withheld. `REPLICATE_API_TOKEN` occurs at `:306,320,413,465` and `OPENAI_API_KEY` at `:308,318,463`, each credential-shaped or unknown. No value was printed, copied, used or tested, and no claim is made about current validity. Existence of two snapshots is not proof of independent outputs.

The complete sanitized structure has the same two identified processes, IDs, online statuses and restart counts as the earlier snapshot; monitoring values differ. All nested environment values and unknown values, including numbered entries, were withheld. This observation cannot establish current runtime health or independent creative work.
