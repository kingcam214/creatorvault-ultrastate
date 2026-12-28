Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of 19 repository configuration and build-helper files

# `.gitignore` — 1,492 bytes

**REAL Git ignore rules.** It ignores dependency/build/runtime caches, selected environment files and database files (`:1-107`), then video extensions, client video directory, temporary proof scripts and backup suffixes (`:109-130`). Ignore rules do not untrack existing committed objects: checked-in videos and backup paths still exist and must be preserved/read. This is not proof private files were never committed. No execution error asserted.

# `.gitkeep` — 0 bytes

**REAL empty Git placeholder.** Zero-byte blob opened and size checked; it has no behavior, connections, errors or contradictions of its own.

# `.prettierignore` — 310 bytes

**REAL formatting exclusion list.** It excludes dependencies, build outputs, lockfiles, databases, logs, environment files and editor clutter (`:1-35`), connecting formatting to repository hygiene; exclusion does not prove files were untracked or secure. No execution error asserted.

# `.prettierrc` — 310 bytes

**REAL Prettier configuration.** It sets semicolons, ES5 trailing commas, double quotes, 80-column width, two-space indentation and LF endings (`:1-15`). Formatting configuration is not proof that all files pass or have been formatted. No execution error asserted.

# `Procfile` — 16 bytes

**REAL hosting process declaration.** One web command delegates to `pnpm start` (`:1`); a declaration does not prove a particular host or service is using it. No execution error asserted.

# `components.json` — 415 bytes

**REAL UI-generator configuration.** It specifies TypeScript, the client Tailwind CSS path, neutral base and component/utility aliases (`:1-20`), linking the component generator to client sources. It does not prove rendered UI or visual acceptance. No execution error asserted.

# `better-sqlite3-fix.patch` — 522 bytes

**REAL retained historical patch, application UNVERIFIED.** The diff removes a SQLite type dependency and its built-dependency allowance from `package.json` (`:1-21`). A patch is not evidence it was applied, that SQLite is absent everywhere, or that any deployment succeeded. It was not applied.

# `build.sh` — 160 bytes

**REAL server bundle helper.** With `set -e`, it invokes esbuild on `server/_core/index.ts`, producing `dist/index.js` (`:1-4`); it does not build the client or verify deployment. It was not run.

# `build_vps.sh` — 632 bytes

**REAL standalone VPS build/restart script; active use UNVERIFIED.** It builds server and client with memory caps and pipes each through `tail`, then restarts all PM2 processes (`:3-26`). `set -e` without `pipefail` (`:2,7-13,19-21`) can hide a failing build and continue toward the broad restart; a harmless synthetic reproduction is [recorded](./20_OFFLINE_CHECKS_20261228_af.md). The actual script, build, PM2 and production were not touched; no production failure is inferred.

# `nixpacks.toml` — 140 bytes

**REAL historical build configuration.** Install uses a non-frozen pnpm lockfile, build uses `pnpm run build`, and start runs the server bundle (`:1-8`). That does not prove host selection or reproducible dependency resolution. Not executed.

# `railway.json` — 275 bytes

**REAL hosting configuration; current hosting UNVERIFIED.** It selects NIXPACKS, a pnpm build and Node server start with on-failure retries (`:1-12`). This conflicts with `RAILWAY_DEPLOYMENT_FIX.md:29-43`, which describes an updated RAILPACK selection; different revisions or unused settings may explain it. Neither was deployed or tested here.

# `start.sh` — 204 bytes

**REAL standalone start script; actual use UNVERIFIED.** It targets `/root/creatorvault`, creates/replaces a `/dist` symlink when `/dist` is not already a symlink, sources `.env`, and starts the server bundle (`:1-10`). This has filesystem and secret-loading side effects and was not run. Its behavior is not proof of the current production process.

# `release.json` — 442 bytes

**REAL checked-in historical release metadata.** It names commit `38e3621382d6efe9781dca3adbabbf9c14ef04be`, a 2026-06-20 build/deploy timestamp, and a manual-VPS mode (`:1-14`). These are stored claims, not evidence of the live release or that deployment actually happened. No current endpoint was queried.

# `check-tables.ts` — 309 bytes

**REAL database-inspection utility.** It opens the app DB helper and issues `SHOW TABLES` (`:1-11`). It was not run because database access is forbidden; no schema or connectivity is established.

# `check_env.js` — 135 bytes

**REAL environment diagnostic with disclosure risk if executed.** It loads dotenv and prints the first ten characters of `OPENAI_API_KEY` if set (`:1-2`). This would expose part of a credential; it was not run and no value was used. It contradicts a no-credential-output audit boundary if executed unchanged.

# `drizzle.config.ts` — 353 bytes

**REAL migration-tool configuration.** It requires the `DATABASE_URL` environment reference and points Drizzle to MySQL schema and output directory (`:1-15`). No value is present in this file, and no DB or migration command was run. No current schema is established.

# `vite.config.ts` — 1,545 bytes

**REAL build/dev-server configuration.** React/Tailwind plugins, aliases and client root/public directory appear at `:1-24`; output targets `dist/public` with `emptyOutDir: true` and manual vendor chunks (`:25-40`); dev-server host and filesystem restrictions are at `:43-55`. A build can replace its configured output directory if run, so it was only read. No live site or build was accessed.

# `ecosystem.config.cjs` — 264 bytes

**REAL PM2 configuration; live selection UNVERIFIED.** It runs the shell start script from the application root with restart controls (`:1-12`). It differs from the adjacent JS configuration, which points directly at the built Node file. The config was not started and no PM2 state was checked.

# `ecosystem.config.js` — 473 bytes

**REAL alternate PM2 configuration; live selection UNVERIFIED.** It runs `dist/index.js` with dotenv, a single fork, watch disabled and restart controls (`:1-13,18-21`). Environment names `NODE_ENV`, `DOTENV_CONFIG_PATH`, and `DOTENV_CONFIG_OVERRIDE` occur at `:15-17`; all values were withheld. It differs from `ecosystem.config.cjs:3-6` in entrypoint and loader, so the two must not be assumed interchangeable. It was not started.
