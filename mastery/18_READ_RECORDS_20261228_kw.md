Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of activation, revenue and demonstration runners

# `generate-adult-demo.ts` — 1,090 bytes
**UNVERIFIED provider-backed demo runner.** It invokes `generateAdultDemo` from the demo engine with user ID 1 and an 85% creator-share topic (`:7-18`); on return it prints a generation-success label and output fields (`:20-29`). That topic is a claim, not a reconciliation with fee-aware payout rules or proof a playable demo exists. Not run.

# `generate-dominican-demo.ts` — 1,145 bytes
**UNVERIFIED provider-backed demo runner.** It invokes `generateDominicanDemo` for user ID 1, then prints a success label even when the video field says processing (`:7-29`). It does not independently validate playback, quality or owner acceptance. Not run.

# `run_paid_agent_challenge_cycle.ts` — 1,512 bytes
**UNVERIFIED operational runner.** It invokes the challenge-automation router in priority or full mode (`:1-7`), summarizes returned statuses and claimed revenue (`:8-27`) and exits zero on a resolved result (`:30-35`). The summary does not itself prove an external payment or a completed customer journey. Not run.

# `.creatorvault_activation_war_room_source_inventory.ts` — 9,567 bytes
**UNVERIFIED historical source/database inventory.** It reads selected router/page files, queries table, column and aggregate metadata using `DATABASE_URL`, and prints ten checks (`:6-150`). Check 6 passes unconditionally even if checkout recovery is missing (`:119`); checks 8–10 use source markers/file presence rather than proving no indirect sends, ledger integrity or a route connection (`:121-123`). Query error strings may be printed (`:100-107`). Not run; no database accessed.

# `.creatorvault_activation_war_room_verify.ts` — 16,016 bytes
**UNVERIFIED historical production verification runner, not read-only.** It curls pages, scans built files, examines schema and invokes router calls as an internal fabricated owner context (`:13-73,92-140`); `refreshSnapshot` and `refreshCreatorStatuses` are mutating operations. The filtered guard queries label `COUNT(*)` both bad and total rows (`:151-157`), so their reported totals count only matching bad rows, not all rows. The PM2 check matches the word `online` anywhere, not necessarily the intended app (`:159-161`); HTTP 200 or a source marker alone does not prove authenticated use. Not run.

# `.creatorvault_daily_revenue_20_feed.ts` — 30,748 bytes
**REAL potentially mutating historical feed; execution UNVERIFIED.** Its long data line `:7` was parsed in memory as 20 complete target objects; identifying fields and message text were withheld. Claimed source categories are 10 greatest-show creators, five users, one VaultSpace profile, three Haitian-sector creators and one social link; those source labels are embedded data, not independently verified records. Each object requires owner approval and carries projected values, which are not actual revenue. The runner sets a daily plan, upserts recruiter profiles and creates packets, pipeline rows and review events (`:75-165`); on duplicate profile it can reset fields including Stripe-link status and profile status (`:104-109`). The asserted no-outreach check reads a report flag initialized false (`:17,201`), not an independent provider receipt check. It was not run; no DB/provider was contacted.

# `.creatorvault_daily_revenue_engine_verify.ts` — 12,512 bytes
**UNVERIFIED historical production verification runner, not read-only.** It uses page HTTP responses and built-source markers (`:13-70`), then calls owner-context procedures that upsert a plan, add a verification creator, advance its stage and refresh a snapshot (`:91-152`). Thus a verification run can leave test/verification rows and alter daily planning; its ledger-comparison test (`:146-148`) is narrower than proof that a provider received money or a creator was paid. Not run.

# `creatorvault_operational_media_os_proof_runner.ts` — 8,865 bytes
**SIMULATED offline planning-manifest proof.** It constructs fixed media input (`:6-33`), compares deterministic outputs and asserts manifest properties (`:39-86`), then prints a PASS with many assertion labels (`:88-127`). Labels such as `render_continuity` and `persistence_restore_ready` are not demonstrations of rendering or real restoration. Compare the socket-blocked synthetic reproduction of planned/unavailable stages labelled complete and rollback readiness without a manifest path ([check](./20_OFFLINE_CHECKS_20261228_ac.md)). This runner was not run in this pass.
