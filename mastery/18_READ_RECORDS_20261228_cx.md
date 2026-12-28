Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of security-test setup and core authorization tests

# `server/_core/securityTestSetup.ts`

**READ: 56 lines, 1,995 bytes. Status REAL test-only setup.** It replaces selected environment variables with fixtures, blocks external global fetch and Node HTTP/HTTPS calls, and restores them after tests (`:5-56`). The `STRIPE_SECRET_KEY` (`:7`), `OPENAI_API_KEY` (`:8`) and `JWT_SECRET` (`:10`) fixtures are placeholder-shaped; values withheld. This is test-level mocking, not an operating-system firewall, and local fetch is permitted (`:24-32`). It does not prove provider settings or deployed security.

# `server/_core/authenticationRoutes.security.test.ts`

**READ: 157 lines, 6,443 bytes. Status REAL test source, NOT RUN in this pass.** It mocks SDK and local-auth services (`:11-24`), creates a temporary loopback Express server (`:32-50`), checks the retired dev-login route across six environment variants and seven HTTP methods, verifies ordinary validation/logout and mocked valid-login behavior, and checks missing OAuth callback arguments (`:53-156`). Its static entrypoint assertions do not prove live deployment (`:86-95`). A password literal at `:109` is unknown/credential-shaped and withheld; the password-hash, password and token values at `:123,138,142` are placeholder-shaped and withheld. Other masked literal assertions were structurally examined without printing them. Skipped for now because the suite starts a listener and the active network-denied harness forbids it; no unredacted sensitive fixture was staged. It does not prove real login, provider OAuth, or storage.

# `server/_core/resourceAuthorization.security.test.ts`

**READ: 196 lines, 6,490 bytes. Status REAL test source, NOT RUN in this pass.** Uses mocked session state and selected DB query results while retaining original DB module imports (`:10-65`), then checks regular user/creator versus admin/king access to synthetic paid content (`:104-145`). It starts a loopback Express listener for upload-init permission cases with empty input and no intended media writes (`:147-195`). Skipped because its listener conflicts with the current socket-denied harness and the imported router/DB transitive graph has not been fully safety-reviewed; no production access occurred. Its synthetic URLs and purchased-state flags do not prove payment delivery or direct-upload privacy.

# `server/_core/authorization.security.test.ts`

**READ: 374 lines, 13,120 bytes. Status REAL test source, NOT RUN in this pass.** Imports the full app router and an inventory helper, using a partial DB mock (`:1-35`). It checks role gates, the expected privileged-path inventory, profile/role mutations, middleware and mocked signed-session transport (`:121-374`); the transport tests start loopback HTTP listeners (`:295-359`). Three masked response assertions were structurally inspected with literals withheld. Skipped pending review of the broad unmocked import graph; its listener also conflicts with the current socket-denied harness. These tests, even if passed, would not prove all dynamically mounted procedures or the deployed permissions.
