READ-CHECK: HARBOR-4417

# Read this before working on CreatorVault

CreatorVault is a creator platform with accounts, saved media, creative studios, paid content, subscriptions and owner controls. This repository contains the React/Vite frontend, TypeScript API and services, database definitions, tests and release tooling. Production lives at https://creatorvault.live. Only pushes to `main` can trigger the production workflow; `work` is preview, not production.

Read this page, then [PLATFORM_MAP.md](PLATFORM_MAP.md), before starting a task. Begin the first reply with `MAP READ: HARBOR-4417 | <short SHA of main>`. Read both files from current `main`, not an old branch. If either cannot be read, say so and stop unless the owner explicitly approves a bootstrap exception.

## The connection-card rule

Before changing a feature, put a short connection card in the task or PR description. Trace its entry point through the page/component, API procedure/router, service, database or provider, and saved output. Name the exact files, mounted connections, broken links and checks that prove the intended result. A screen, route, successful test or HTTP 200 alone is not proof that a creator's whole journey works. Keep source wiring, current production checks and owner-accepted output separate. Mark missing evidence as unverified; do not guess.

## Update the map last

Work only on the files and behavior the owner authorized. Finish the scoped change and its checks first, then update the affected map entries last. Name changed connections and limits, cite the source commit and real evidence, and preserve historical results as historical. Do not upgrade a capability to LIVE-PROVEN without explicit owner acceptance of a real output. A docs-only task does not authorize application, database, payment, deployment or server changes. Follow the owner's latest task-specific instructions.

## Cruft is a proposal, not deletion permission

DEAD, old, large or duplicated-looking does not mean safe to delete. Check actual references, ownership, dates, size, live runtime and rollback dependencies first. Preserve databases, uploads, media, secrets, current releases and needed backups. Git blob sizes in the map are not production disk savings. Do not follow symlinks outside the intended scope or extract archives onto a full disk. Propose the smallest supported cleanup and obtain the required authorization before deleting anything.

Never add or edit root-level files except `README.md` and `TODO.md` when the task explicitly permits them. Do not edit `AGENTS.md` or `CLAUDE.md`. Keep secrets out of logs, commits and evidence. Do not update other Bibles, ledgers, registers or status files unless the owner explicitly requests it.
