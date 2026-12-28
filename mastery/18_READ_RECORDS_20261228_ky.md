Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of retained migrations, rollback pages and configuration

# `backups/conversion-engine-20260509T075224Z/drizzle/0018_creatorvault_conversion_engine.sql` — 6,616 bytes
**UNVERIFIED historical schema definition.** This saved migration creates conversion intelligence, packets, automation, high-ticket package and acquisition-priority tables (`:1-122`), linking profiles and packets through FKs with cascade/set-null behavior. Potential and estimated-lost-revenue fields (`:6,12,86-87`) are not actual earned money. `IF NOT EXISTS` does not reconcile an existing incompatible table. Not run; deployed schema unknown.

# `backups/conversion-engine-20260509T075353Z/drizzle/0018_creatorvault_conversion_engine.sql` — 6,616 bytes
**UNVERIFIED historical schema definition.** The full blob was separately opened and is Git-object-identical to the preceding migration copy. It defines the same five tables, relationships, estimates and `IF NOT EXISTS` limits (`:1-122`). This is a separate backup path, not evidence of another execution or safe deletion.

# `backups/daily-revenue-engine-20260509T090155Z/drizzle/0019_creatorvault_daily_revenue_engine.sql` — 4,598 bytes
**UNVERIFIED historical schema definition.** It creates daily plans, creator pipeline, events and snapshots (`:4-90`); pipeline and event FKs cascade from their parents (`:48,68`). The `first_revenue_transaction_id` field has an ordinary index (`:42,55`) but this DDL defines no foreign key for it, despite the comment that real revenue comes from subscription/transaction sources (`:1-2`). Schema alone cannot establish revenue integrity; not run.

# `backups/daily-revenue-engine-20260509T090311Z/drizzle/0019_creatorvault_daily_revenue_engine.sql` — 4,598 bytes
**UNVERIFIED historical schema definition.** Separately opened; identical Git blob to the preceding revenue migration. Same four tables, cascading plan/pipeline links and indexed but not FK-constrained first-transaction field (`:4-90`). It does not prove migration or payment execution.

# `backups/daily-revenue-engine-20260509T090437Z/drizzle/0019_creatorvault_daily_revenue_engine.sql` — 4,598 bytes
**UNVERIFIED historical schema definition.** Separately opened; same Git blob as the other two revenue migration copies. It has the same table relationships and no declared FK from first-transaction ID (`:25-70`); a retained copy is neither current database evidence nor deletion permission. Not run.

# `package.json.bak_20260418_201548` — 4,396 bytes
**UNVERIFIED historical dependency manifest.** It describes a Vite/esbuild build, dev server, TypeScript, Vitest and DB migration (`:6-13`), older dependency versions and pnpm settings (`:15-132`). Unlike the later recruiter backup, its build omits that backup's explicit Node heap limit and lacks its additional operation scripts; this does not prove what was installed or deployed. Not run.

# `rollback_content_factory_20260604_180319/BrowseLive.tsx` — 2,568 bytes
**UNVERIFIED retained UI.** It queries `vaultLive.getLiveStreams`, shows an empty message or cards linking to `/stream/<id>` (`:7-66`). It has no archive fallback and does not prove a stream, tip or provider charge. A bare `// @ts-ignore` appears inside JSX content (`:51`); its appearance/impact requires a build or browser test, not inferred from this backup.

# `rollback_ux_copy_nav_20260604_191244/client/src/pages/BrowseLive.tsx` — 5,249 bytes
**UNVERIFIED retained UI with hardcoded fallback.** It queries live streams (`:14-16`) but, when empty, displays four fixed ended-stream entries (`:7-12,35-65`) and calls them verified production table records (`:42`). The label is embedded text; the code does not fetch those fallback records in that branch, so their present validity, viewers and tips are unverified. The entries are marked ended, not live. No browser/DB used.

# `backups/trailer-grounding-20260507_225708/mediaAssets.ts` — 6,695 bytes
**UNVERIFIED historical protected router.** It lists the authenticated user's ready media (`:22-93`), inserts a draft trailer project using owned source assets (`:95-188`) and lists that user's projects (`:190-218`). The create check accepts a selection if at least one requested ID is owned (`:128-142`) and stores only the first returned asset (`:144,160-178`), rather than requiring every requested ID or retaining all of them here. It does not render a trailer. Historical backup; not executed.

# `.vscode/tasks.json` — 763 bytes
**UNVERIFIED developer configuration.** Two shell tasks start the King Console and open its local browser address (`:3-31`). Starting it can run a server; no task was run. It does not prove the platform is live or authenticated.

# `patches/wouter@3.7.1.patch` — 918 bytes
**UNVERIFIED dependency patch.** It alters Wouter's `Switch` to collect route paths on a browser global when a window exists (`:1-28`). The file alone does not prove the patch is applied or that collected routes are accessible or authorized. Not run or installed in this pass.
