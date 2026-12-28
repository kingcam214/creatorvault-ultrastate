Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of historical patch, persistence, rendering and acquisition helpers

# `patch_llm.js` — 518 bytes
**UNVERIFIED historical source patch.** It reads `server/_core/llm.ts`, replaces one exact regular-expression pattern with `OPENAI_BASE_URL` selection and a fallback, then writes the file (`:1-7`). If the pattern does not match it still writes unchanged content and reports no mismatch; it was not run. It does not itself prove an LLM request or current configuration.

# `patch_vite.py` — 976 bytes
**UNVERIFIED historical source patch.** It attempts one exact replacement in `vite.config.ts` to split vendor, tRPC, UI, Stripe, socket, chart and date chunks (`:1-27`). It prints a patched message even if the old block was absent and replacement did nothing (`:26-30`). Not run; the claim is not a successful build or deployment.

# `patch_webrtc.py` — 481 bytes
**UNVERIFIED historical source patch.** It adds `setIO(io)` after a literal Socket.IO block for direct-message delivery (`:1-12`). A missing exact target can leave content unchanged while printing success (`:8-12`). It was not run and does not demonstrate message delivery.

# `patch_webrtc2.py` — 801 bytes
**UNVERIFIED historical source patch.** It inserts a handler joining `user:<userId>` using the supplied ID (`:4-12`); this snippet shows no authentication of that supplied ID. The current WebRTC implementation must be evaluated separately, not inferred from this patch. Exact-text replacement can report success despite no matching target (`:14-18`); not run.

# `persist_bundle.js` — 1,852 bytes
**REAL database-insert helper; execution and stored result UNVERIFIED.** The connection expression at `:5` contains a credential-shaped database URL, not visibly marked as a placeholder; its value and validity are unknown and omitted. The script reads four creator strategy files and inserts a metadata bundle into `content` for user ID 8078 (`:7-34`), then queries and prints verification wording (`:38-45`). It labels the bundle with a different creator name than its source filenames, a provenance ambiguity, and a latest-row query is not independent ownership or durable-delivery proof. No DB was contacted.

# `persist_bundle_001.js` — 898 bytes
**REAL database-insert helper; execution and stored result UNVERIFIED.** The connection expression at `:5` contains the same credential-shaped database URL as `persist_bundle.js:5`, not visibly marked as a placeholder; validity unknown and value omitted. It reads a creator bundle JSON and inserts it into `content` for user ID 8078 (`:7-21`). Success wording (`:23`) depends on execution; it was not run and does not establish creator access or payment.

# `router-guardian.mjs` — 2,826 bytes
**REAL limited static file checker; results UNVERIFIED.** It parses only single lines containing `from` and `./routers/` in `server/routers.ts`, checks corresponding `.ts`/`.js` paths, writes `guardian_audit.log`, and returns nonzero for missing entries (`:16-83`). Its header advertises `fix` (`:5`) but the dispatcher supports only audit/report/json (`:76-86`); it neither fixes routers nor proves they are mounted, authorized or working. Not run.

# `render_director.mjs` — 6,490 bytes
**REAL local render script; execution UNVERIFIED.** It expects preexisting local overlays and a Remotion root (`:17-45`), references a local asset server and external video (`:23-55`), bundles and renders a five-second composition (`:77-128`), then invokes FFmpeg and removes raw output (`:131-147`). Its final text names AI-generated overlays (`:160`), but generation is not performed in this file; browser security is disabled for the render (`:93-96,116-119`). It was not run, and source alone does not prove output or delivery.

# `.capability_verify_boost_postfix.ts` — 1,772 bytes
**UNVERIFIED integration proof runner.** It calls `runBoostDrop` from the media factory (`:2,6-12`), then sets `ok` using status, text, image and a clone-video database row (`:13-24`). Audio and video presence are logged separately, not required by that predicate (`:20-23`), so a passing flag does not prove a playable video. It writes and prints output URLs and errors (`:25-39`); not run because it can use DB/providers.

# `.tmp_run_creatorvault_acquisition.ts` — 3,480 bytes
**REAL operational entry point; execution UNVERIFIED.** It ensures acquisition schema and calls `runVaultXAcquisitionTick` in manual mode, then reads and prints boards, action metadata and proof (`:23-48`). The config summary indicates whether live-send approval variables exist (`:13-20`) but does not itself prove sends or external receipt. It is not a read-only verification and was not run.

# `export_top_creatorvault_prospects.cjs` — 2,581 bytes
**UNVERIFIED database export helper.** It loads local environment files (`:4-18`), queries five active greatest-show creators sorted by follower count (`:30-40`), calculates simple prospect scores and prints records (`:41-55`). Fixed scoring is a heuristic, not a verified outside audience or closed deal; no database was accessed.

# `seed_emergency_service_catalog.cjs` — 3,326 bytes
**REAL potentially mutating seed; execution UNVERIFIED.** After reading environment files, it selects user 6 or the first user as provider (`:22-28`) and upserts an active $300 service offer (`:30-63`), then reports a fetched row as repaired (`:65-66`). Its fallback can attribute the offer to a different first user, and the label does not prove a buyer, completed service or authorization of that attribution. Not run; no DB accessed.
