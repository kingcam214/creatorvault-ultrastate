Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Harmless local reproduction of historical type-check wrapper exit handling

# Synthetic compiler-launch failure

`ts-check.sh:9-22` captures command output, counts only lines containing `error TS`, and bases its exit result on that count, without checking the compiler's exit status. In an isolated shell, we substituted a harmless process that printed a synthetic launch error and exited 73, then applied the wrapper's counting/branching logic. Measured result: process exit 73; matching diagnostic count 0; wrapper branch PASS. No compiler, repository script, database, network or application was run by this reproduction. It shows a possible false pass for errors outside the chosen text pattern; it does not show that an actual TypeScript run failed or that this wrapper was used in production.

A separate in-memory segmentation of `drizzle/0003_overconfident_nico_minoru.sql` under `apply-migration.ts:9` found 17 nonempty statement segments and 17 selected; no comment-started segment was discarded for that specific pinned migration. This does not test SQL execution or refute the helper's independent per-statement failure swallowing at `apply-migration.ts:13-25`.
