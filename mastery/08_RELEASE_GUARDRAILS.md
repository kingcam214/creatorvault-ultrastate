Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Generated: 2026-12-28 UTC | Purpose: Explain pinned branch triggers, restrictions, and known release evidence

# Release guardrails

**FACT:** At pinned source, `.github/workflows/deploy.yml:3-8,26-29` runs for pushes to `main` except `docs/**`, on a self-hosted production runner. `.github/workflows/preview-deploy.yml:3-6,20-40` runs on `work`, connects over SSH, and runs `deploy_work_to_prod.sh`; the latter invokes the built consolidated controller (`deploy_work_to_prod.sh:18-29`). No trigger for the new mastery branch appears in either tracked pinned workflow. This is a source check, not a guarantee about external settings or untracked systems.

**FACT:** `scripts/consolidatedReleasePolicy.ts:56-65,173-189` restricts paths and checks changed files. Normal allowed application paths do not mean all client changes are always safe: security, key, configuration, schema/SQL and other exclusions still apply. `mastery/` is outside the routine allowed path families.

**INFERENCE — important:** Merging this pack into `main` would not be docs-only because `mastery/` is not `docs/**`; it would trigger a release attempt and would likely be rejected as out of scope. Do not merge it based on this report. Pushing `work` could invoke the preview deployment. This task authorizes neither.

**FACT — selected historical runs:** `51391872774` failed in the Native Body Cinema Phase A lifecycle regression step; underlying reason not established. `51494117610` concluded success; that metadata does not prove all creator outcomes. `51868065557` failed in the final deployment step with code `INVALID_METADATA` and phase `supervisor`. `52038618434` failed without a job log; the associated preflight file at commit `002dfc605a07be8a51f42169e41f49fd36f8e80d`, `.github/workflows/ops-subscription-preflight.yml:18`, uses `runner.temp` in a job-level environment, which static context checking identified as invalid. GitHub's own exact diagnostic was unavailable; that cause is an INFERENCE, not a quoted error.

**UNKNOWN:** The causes of the other failed workflow runs, current release state, exact nine active attested creator IDs and their present attestation status. The GitHub metadata inventory identified 400 failures, but their individual logs were not all read. No attested IDs are invented.
