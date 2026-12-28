Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of historical subscription and recruiter configuration backups

# `backups/phase6-revenue-offers-20260509T002128Z/CreatorPublicTiers.tsx` — 248 bytes
**SIMULATED retained placeholder.** This backup explicitly says it was auto-generated for route-restoration build and renders placeholder text (`:3-6`). It contains no checkout, tier lookup or saved output; this old copy does not establish current behavior.

# `backups/phase6-revenue-offers-20260509T002128Z/CreatorSubscriptionTiers.tsx` — 5,991 bytes
**UNVERIFIED retained UI with stub fallbacks.** It optionally calls tier query/create hooks, falling back to empty data and no-op mutation (`:11-12`); its three displayed tier templates are fixed example prices (`:14-18`). The template and Edit buttons have no handlers (`:66-68,87-89`). The presence of an optional create mutation does not prove a tier is saved or checkout works. Historical backup only.

# `backups/phase6-revenue-offers-20260509T002128Z/Subscriptions.tsx` — 233 bytes
**SIMULATED retained placeholder.** This auto-generated route-restoration backup renders placeholder text (`:3-6`), not a subscription list or payment flow. Not evidence of the present page.

# `backups/recruiter-os-20260509T041023Z/client/index.html` — 1,219 bytes
**UNVERIFIED historical frontend shell.** It sets viewport/title, external font connections and a root element, loads `/src/main.tsx` and uses analytics build-time placeholders (`:4-28`). This saved file is not proof of current production, analytics or any functional creator journey.

# `backups/recruiter-os-20260509T041023Z/package.json` — 5,729 bytes
**UNVERIFIED historical package manifest.** It declares Vite/esbuild build, TypeScript, Vitest, DB migration, release and cash-loop scripts (`:5-20`) and a broad React/tRPC/MySQL/Stripe/Remotion/provider dependency set (`:21-152`), with a pnpm override and lifecycle-build allowlist (`:154-163`). These declarations do not prove installation, tests, deployment or current dependency versions. None was executed.

# `backups/recruiter-os-20260509T041023Z/vite.config.ts` — 1,545 bytes
**UNVERIFIED historical build configuration.** It defines aliases, client root/public and `dist/public` output, plus manual chunk groups (`:13-42`); its dev-server configuration allows listed hosts and denies dot-directory access (`:43-55`). It resembles the intended Vite patch in [root utilities](./18_READ_RECORDS_20261228_kv.md), but does not establish whether that patch produced it or whether it was deployed. Not run.
