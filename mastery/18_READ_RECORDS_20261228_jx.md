Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of five historical deployment documents with sensitive values withheld

# `DEPLOY.md` — 4,090 bytes

**REAL historical VPS guide; present deployment status UNVERIFIED.** It describes a self-hosted runner building and syncing to the server (`:9-18,55-65`) and an older manual rollback using a hard Git reset and rebuild (`:69-82`). These are historical instructions, not authorization to execute; a hard reset may discard local changes, and its described path must not be substituted for the pinned consolidated controller's current checks ([release bridge](./105_RELEASE_LEARNING_BRIDGE_20261228.md)). Browser checks (`:86-103`) are proposed rather than proven. Sensitive-context lines were withheld. No server or deployment was accessed.

# `DEPLOY_ACCESS.md` — 1,214 bytes

**REAL historical access/deploy guidance; applicability UNVERIFIED.** Sensitive access context at `:7,11,12,26` was withheld; the password prose context has uncertain value classification and was neither copied nor used. Its described manual SSH deploy/reset (`:14-22`) differs from `DEPLOY.md:9-18`'s GitHub-runner description and the later consolidated release workflow; ordering and current use are not established. No command was executed and no credential was used.

# `DEPLOY_NOW.md` — 1,729 bytes

**PLANNED historical Railway setup; deployment UNVERIFIED.** Its proposed branch/repository path and provider setup (`:8-19,39-57`) are not instructions for this task. `JWT_SECRET` at `:26`, `STRIPE_SECRET_KEY` at `:29`, and `STRIPE_WEBHOOK_SECRET` at `:30` contain placeholder-shaped material; the webhook-secret reference at `:50` was withheld and not used. It proposes enabling a schema bootstrap (`:34-36`) and then claims the platform is live and money can flow (`:59-60`) without a recorded successful test; those are not evidence of actual startup, schema mutation, payment or current hosting. No provider was contacted.

# `RAILWAY_DEPLOYMENT_FIX.md` — 3,898 bytes

**REAL historical diagnosis and PLANNED change; outcome UNVERIFIED.** It attributes an install failure to a lockfile mismatch and proposes overriding Railpack's install command (`:3-49,83-90`), lists old commit references (`:98-103`) and predicts a successful deploy (`:105-116`). The prediction is not a build log or live proof, and an unfrozen install is not the same reproducibility guarantee as the frozen install in `DEPLOY.md:59`. Its push/deployment steps were not run; no claim is made about current Railway behavior.

# `RAILWAY_DEPLOY_INSTRUCTIONS.md` — 1,398 bytes

**PLANNED historical Railway launch instructions; current use UNVERIFIED.** `JWT_SECRET` at `:11`, `STRIPE_SECRET_KEY` at `:14`, and `STRIPE_WEBHOOK_SECRET` at `:15` contain placeholder-shaped material; the webhook-secret reference at `:28` was withheld and not used. It proposes first-start schema bootstrap (`:17,30-34`) and lists health/payment endpoints (`:36-39`) without recording results; the stated ready-for-deployment status is not proof of a successful release, schema creation or real payment. No command or provider interaction was performed.
