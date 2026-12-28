Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Generated: 2026-12-28 UTC | Purpose: Separate source facts from current live and user-outcome proof

# Platform truth

**FACT — source baseline:** These documents describe pinned main commit `419198296f5d4c0fb3b7e29baa245349d56b10ac`. Repository configuration identifies a production application directory and public site (`AGENTS.md:33-35`); that configuration is not a current inspection.

**UNKNOWN — current live state:** The current deployed commit, health, content, database, users, payments, payouts, server disk and runner state were not checked. An earlier task observed release `0a9e6aa73a737860c20242d663a443f4a300ed9c` and an HTTP 200; it was not repeated in this task and does not establish the present state.

**FACT — SIMULATED:** The unmounted Greatest Show application reports success while its handler says tRPC is a TODO and logs the form (`client/src/pages/greatest-show/CreatorApplication.tsx:74-77`). Its separate subscription page simulates a Stripe redirect (`client/src/pages/greatest-show/FanSubscription.tsx:95-103`). The corresponding application and subscription routes redirect to the homepage (`client/src/App.tsx:551-552`).

**FACT — PLANNED/closed:** The source `/subscribe/:creatorId` page says access is not open (`client/src/App.tsx:446`; `client/src/pages/FanSubscribe.tsx:3-16`); the marketplace landing says the sale room is not open (`client/src/pages/Marketplace.tsx:4-16`). This does not establish the deployed UI.

**FACT — source-level risks:** Public VaultX discovery selects an uncensored active-video URL without the purchaser filter visible in another protected feed (`server/routers/vaultxRouter.ts:3134-3160,3267-3317`). Whether any protected production media is accessible is UNKNOWN. A recruiter calculation adds rates of 70%, 25%, 2%, 3% and an optional 5%, while a page displays 85% (`server/services/recruiterCommissions.ts:27-41`; `client/src/pages/DominicanSector.tsx:184-197`). Per-item rounding can alter amounts; whether the calculator executes in production is UNKNOWN.

**FACT — use of labels:** REAL means an actual real-data result is evidenced; no production feature has been assigned REAL here. SIMULATED identifies an observed fake, fixed or mock source behavior; PLANNED an explicitly held or future flow; DEAD a specified unavailable code path, not proof the entire product is dead; UNVERIFIED means source or documentation exists but operation or real results were not demonstrated. These are internal source classifications, not substitutes for the Constitution's public outcome statuses (`CREATORVAULT_EXECUTION_CONSTITUTION.md:10-20`).
