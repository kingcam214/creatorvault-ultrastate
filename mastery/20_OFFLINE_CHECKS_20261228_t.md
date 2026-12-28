Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Socket-blocked synthetic checks of routed marketplace and services contract mismatches

The unchanged pinned `client/src/pages/VaultMarket.tsx` and `Services.tsx` were rendered in an isolated temporary Vitest 2.1.9/React server-render harness with synthetic query results, inert UI components, a mocked navigation module, a minimal environment and seccomp denying network sockets and connections. **Three new diagnostic assertions passed by demonstrating defects, not by proving those features work:**

1. Giving VaultMarket the exact object shape returned by the shown router, `{ products: [], total: 0 }`, caused rendering to throw because `filter` is not a function (`VaultMarket.tsx:13-16`, `server/routers/vaultmarket.ts:18-20`).
2. Giving it absent data plus a synthetic query error rendered 'No products found' instead of an error (`VaultMarket.tsx:13,39-43`).
3. Giving Services a synthetic offer with the shown `id` and `priceAmount` schema keys rendered a booking URL ending in `undefined` and did not display the expected 50-dollar price (`Services.tsx:34-48`, `drizzle/schema.ts:472-482`). React also emitted a missing-key warning. The test did not follow the link.

Result: **3 assertions passed, 0 failed, 0 skipped**; these are newly written defect-demonstration checks, not the repository's tests. No browser, database, running app, Stripe or provider was contacted; synthetic input is not evidence of an actual offer, buyer, payment or deployed incident. Original components were not changed. Test log and harness remain in the temporary workspace, not in the repository.
