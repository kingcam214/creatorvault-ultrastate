Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of historical local prompt-box implementation and guide

All eleven items are **READ**; descriptions concern tracked source and historical artifacts only. Nothing was started, deployed or sent to any provider.

# `tools/king-console/.env.example` — 323 bytes

**REAL example configuration.** `:6` names `GEMINI_API_KEY` with a placeholder-shaped value; `:5` is a credential-setup documentation link, and `:9` names optional `GEMINI_PATH`. Values and link contents were withheld and never used.

# `tools/king-console/output/run-1776907041914.json` — 718 bytes

**REAL historical run summary; result FAILED/UNVERIFIED for intended edit.** On 2026-04-23 it records homepage profile, a request for a comment, exit code 41, no build or screenshot and seven log lines (`:2-5,18-20`). Its changed-files list (`:6-17`) is not proof the requested homepage edit occurred: the current server collects the whole working tree's diff/untracked list rather than isolating changes caused by that run (`tools/king-console/server.js:278-283`).

# `tools/king-console/package.json` — 263 bytes

**REAL local tool manifest.** Names the Node 18+ Gemini CLI wrapper and provides start/dev commands for its local server (`:2-11`). It does not install Gemini or establish authentication or safety of automated actions.

# `tools/king-console/profiles/bugfix.md` — 618 bytes

**PLANNED behavioral instruction for the Gemini prompt, not an enforced boundary.** Requests minimal bug fixes without unrelated refactors, home/deploy/workflow edits (`:3-12`) and summarizes historical production topology (`:14-19`). The console appends text to the prompt; it has no corresponding filesystem-enforced policy (`tools/king-console/server.js:213-245`).

# `tools/king-console/profiles/deploy-fix.md` — 729 bytes

**PLANNED prompt instructions, historical and potentially stale.** Restricts intended work to deployment and lists an old local-build/manual-copy workaround and historical server limitations (`:3-19`). Those are not current release authorization, proof of current capacity, or a safe instruction to follow; no deploy was performed.

# `tools/king-console/profiles/homepage.md` — 856 bytes

**PLANNED prompt instruction.** Limits intended changes to the homepage, asks for a specific dark/gold/cyan appearance, says no build by the agent and no success from a local preview (`:3-24`). This is advisory text, not independently enforced by the console.

# `tools/king-console/profiles/vaultx.md` — 376 bytes

**PLANNED prompt instruction.** Describes the adult creator area and says only VaultX page/component paths should be edited (`:3-11`); the console does not technically restrict the spawned CLI to those paths.

# `tools/king-console/profiles/verify.md` — 422 bytes

**PLANNED prompt instruction, not actual read-only enforcement.** Tells the model no edits or modifying shell commands and requests source-cited findings (`:3-16`), while the same server still launches the CLI in auto-approval mode (`tools/king-console/server.js:237-247`).

# `tools/king-console/public/index.html` — 17,055 bytes

**REAL local interface; current use UNVERIFIED.** Offers profile selection, prompt, optional build, auth status, start/stop/reset and server-log polling (`:169-241,243-427`). Its visible 'verify' profile is a prompt description (`:244-250`), not a permission sandbox. Its documentation promises a result bar but this implementation never populates it (`:237-239,315-380`; `docs/LOCAL_PROMPT_BOX.md:42`). Browser view and functionality were not tested.

# `tools/king-console/server.js` — 17,680 bytes

**REAL local-only HTTP wrapper; real use and impact UNVERIFIED.** Binds loopback (`:486`), exposes unauthenticated task/control APIs with permissive CORS (`:182-191,437-469`), and spawns Gemini with automatic approvals from repo root (`:213-247`). Profile scope is instructions, not a code-enforced filesystem restriction. A malicious-site-to-loopback risk depends on browser/network protections and was not tested. Auth detection can label a nonzero probe ready when stderr is present but lacks two specific strings (`:109-124`); that is not strong proof authentication works. The optional build uses `npx vite build 2>&1 | tail -8` and treats successful shell exit as build success (`:294-310`); without pipefail the final `tail` can conceal a failed build. A harmless local synthetic reproduction confirmed this shell behavior ([check](./20_OFFLINE_CHECKS_20261228_aa.md)); no real build was run. Results collect pre-existing changes, save the first 500 prompt characters and retain CLI log output (`:258-283,314-327`), so summaries are not an isolated diff and could contain sensitive material.

# `docs/LOCAL_PROMPT_BOX.md` — 3,119 bytes

**REAL historical setup and workflow guide, NOT current deployment authority.** Describes local Gemini wrapper, profiles and outputs (`:1-75`) and gives a manual deploy recipe (`:77-95`) that conflicts with this audit's explicit no-production/no-main-push rule and may be stale. `:86` and `:90` each contain a credential-shaped or unknown literal argument to an SSH password helper; values withheld and never used. `:15` is a credential-setup documentation link, withheld. Neither location proves the credential is current or usable; no credential was tested.
