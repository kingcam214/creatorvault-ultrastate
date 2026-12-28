Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full-file review of Reality Bot's inspection and reporting logic

No Reality Bot check was run. The present task prohibits contacting the site, server or database and prohibits using repository credentials. These are source observations, not current infrastructure findings.

# `testing/reality-bot/README.md` — 1,093 bytes

**READ; REAL historical tool instructions / UNVERIFIED current execution.** Calls the tool read-only and lists JSON/Markdown reports and screenshots (`:1-28`). It means no intended production service/database mutation, not zero writes: the controller writes reports/screenshots, and the dotenv helper modifies its own process environment. The owner has not authorized this tool to contact production in the current task.

# `testing/reality-bot/checks/browserCheck.mjs` — 3,377 bytes

**READ; REAL browser inspection code / UNVERIFIED execution.** Launches headless browser, visits a URL, looks for root/branding and captures a screenshot plus body excerpt (`:13-75`). The pass/warn status is based on branding, white-screen and root checks, not directly on HTTP status (`:37-51`); a visually branded error page could therefore pass. A screenshot does not prove login, uploads, playback or payment. Errors and excerpts are returned and may contain sensitive operational content.

# `testing/reality-bot/checks/buildCheck.mjs` — 2,360 bytes

**READ; REAL artifact-inspection code / UNVERIFIED execution.** Stats existing dist and asset paths, finds JS/CSS files and recent outputs, and explicitly runs no build (`:19-54`). Passing only requires directories and at least one JS bundle; it does not verify integrity, freshness or that the served release matches the source. The recursive list is capped at 5,000 and ignores read errors (`:5-16`).

# `testing/reality-bot/checks/dbCheck.mjs` — 2,183 bytes

**READ; REAL database metadata check / UNVERIFIED execution.** Loads `.env` into process environment, connects to MySQL and queries server/schema metadata with SELECT (`:3-46`), or warns if configuration is absent. Database access is forbidden here. Its raw error message (`:47-57`) is not necessarily sanitized; the URL helper masks only a particular connection-string shape. SELECT-only metadata does not prove money, rows or end-to-end behavior.

# `testing/reality-bot/checks/gitCheck.mjs` — 1,894 bytes

**READ; REAL local Git inspection code / UNVERIFIED execution.** Reports branch, working-tree state, last commit, upstream divergence and remote output (`:3-38`). Upstream comparison suppresses errors with `|| true` and substitutes `0 0` for empty output (`:8,12`), so a missing/unreadable upstream could appear neither ahead nor behind; the check does not fetch or prove a live release. It stores raw `git remote -v` output (`:9,34-36`), which can be sensitive if a remote contains credentials.

# `testing/reality-bot/checks/httpCheck.mjs` — 1,678 bytes

**READ; REAL HTTP inspection code / UNVERIFIED execution.** Curls a short set of page and health routes, follows redirects and records status, final URL and timing (`:3-47`). Its pass criterion accepts all status codes from 200 through 499 (`:31-40`), so a 404 or 401 can be treated as a pass; curl also disables certificate verification (`:13`). Thus it cannot establish all routes exist or HTTPS trust. It was not run.

# `testing/reality-bot/checks/nginxCheck.mjs` — 1,629 bytes

**READ; REAL proxy inspection code / UNVERIFIED execution.** Checks nginx service status and three local/domain HTTP endpoints (`:3-43`), warns if not active or responses outside 200–399. Curl uses `-k` (`:4`), so a successful response does not verify TLS certificates; no server or endpoints were contacted.

# `testing/reality-bot/checks/pm2Check.mjs` — 1,791 bytes

**READ; REAL process inspection code / UNVERIFIED execution.** Reads PM2 version and JSON process list, reports status/restarts/uptime/resources and warns about non-online or rapidly restarting processes (`:3-49`). A successful but empty process list produces no warning (`:11-36`), so its pass alone does not establish that a `creatorvault` process exists. The controller separately checks for that named online process when writing its prose.

# `testing/reality-bot/checks/routerCheck.mjs` — 3,746 bytes

**READ; REAL static import inspection / UNVERIFIED completeness.** Regexes selected router imports from `server/routers.ts`, resolves extension candidates, and reports missing, mismatched and duplicate imports (`:5-87`). `ok` depends only on missing count (`:70-74`) while mismatches and duplicates can coexist with `ok: true`; the regex and path heuristics do not prove mounted route behavior, authorization, or full TypeScript resolution.

# `testing/reality-bot/checks/systemCheck.mjs` — 2,012 bytes

**READ; REAL host-metadata inspection / UNVERIFIED execution.** Collects host, uptime, memory, CPU, disk and mounts and warns at 85% root use or high load (`:20-60`). It does not check inode exhaustion and does not make failed/missing disk data a warning by itself (`:30-38`), so a pass may omit an essential measurement. It reports mount and command output, which may include sensitive information depending on environment.

# `testing/reality-bot/checks/utils.mjs` — 3,422 bytes

**READ; REAL command and report helpers / UNVERIFIED execution.** Executes commands with timeouts and captures arguments/stdout/stderr (`:12-43`), creates report directories, loads missing `.env` keys into `process.env` (`:90-108`), and masks password only for one connection-string pattern (`:111-113`). Loading the child process environment contradicts the controller's blanket `modifiedEnvVars: false` claim, even though it does not write the `.env` file or change a parent process (`index.mjs:148-156`). Captured command/error output needs separate secret review before sharing.

# `testing/reality-bot/index.mjs` — 7,873 bytes

**READ; REAL orchestration/report writer / UNVERIFIED execution.** Runs system, PM2, nginx, Git, router, DB, HTTP, browser and artifact checks, then writes reports and screenshots in the repository (`:128-169`). The report claims no environment-variable modification (`:148-156`), but its DB helper loads missing `.env` values into the process (`checks/utils.mjs:90-104`); no persistent OS environment change is shown. Exit code is nonzero only for status `fail`, not `warn` (`:168-169`), so exit zero is not proof every check passed. Its 'confirmed' summaries are only as strong as their narrow checks (`:28-62`), not proof of the entire platform.
