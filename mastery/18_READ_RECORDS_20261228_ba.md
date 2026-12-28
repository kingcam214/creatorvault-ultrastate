Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Messaging and social-router source reads

# `server/routers/telegram.ts`

**READ: 158 lines, 4,816 bytes. Status REAL external-message request wiring and SIMULATED/redirect-only balance and payout guidance; deployment UNVERIFIED.** Mounted as `telegram` (`server/routers.ts:958`). Public `webhook` accepts a structured caller-supplied message and chat ID and invokes `sendTelegramMessage` for commands (`:21-37,64-138`); the inspected procedure does not check a webhook signature or shared secret, so a forged-call/message-sending risk depends on deployment, authentication outside this procedure, configured token and the quality gate. No request was made. The balance command says account linking is TODO and redirects instead of fetching the imported balance; payout prints instructions, including a 24-hour claim, rather than submitting a payout (`:14,93-102,114-123`). Webhook setup/info are deliberately blocked (`:141-157`). On a non-OK response the send helper consumes `response.text()` then calls `response.json()` on the same body (`:47-61`), potentially turning a provider error into a body-consumption error. A frontend fallback points to localhost (`:19`), not proof of the deployed URL.

# `server/routers/telegramBot.ts`

**READ: 26 lines, 1,643 bytes. Status REAL intended DB/AI calls with schema mismatch; zeroed stats SIMULATED; runtime UNVERIFIED.** Mounted as `telegramBot` (`server/routers.ts:195,959`). The DB paths filter on `telegramBots.userId` and insert `userId`, `token` and `purpose` (`:8-15`), but the inspected schema declares `createdBy`, required `botToken`, and a string UUID ID instead (`drizzle/schema.ts:558-566`); no deployed behavior was tested. A whole-row selection would include the schema's token field if the query succeeded (`:8-11`); actual output and encryption remain unverified. Script text comes from an AI request (`:17-23`); stats are all zeros (`:24`). No credential or provider was used.

# `server/routers/whatsappBot.ts`

**READ: 23 lines, 1,688 bytes. Status REAL intended DB/AI calls with schema mismatch; analytics SIMULATED; runtime UNVERIFIED.** Mounted as `whatsappBot` (`server/routers.ts:248,1016`). It queries `whatsappProviders.userId` and inserts a user ID and purpose (`:8-15`), whereas the schema declares `createdBy`, required `provider` and `credentialsJson`, and a UUID ID (`drizzle/schema.ts:607-616`). Successful connection or bot creation is not established. A whole-row query would include the credential field if it succeeded. AI generates suggested message text (`:17-20`); analytics always return zero (`:21`). No messages or provider calls were made.

# `server/routers/telegramWebhookRouter.ts`

**READ: 9 lines, 878 bytes. Status SIMULATED.** Mounted as `telegramWebhook` (`server/routers.ts:201,964`). The protected `setWebhook` and `processWebhookEvent` return success-shaped fields without calling a provider, saving, or processing an event; status and logs are fixed inactive/empty (`:3-8`). This is separate from `server/routers/telegram.ts` and does not prove a webhook exists.

# `server/routers/socialLinkRouter.ts`

**READ: 9 lines, 979 bytes. Status SIMULATED.** Mounted as `socialLink` (`server/routers.ts:188,951`), it returns an empty list and static supported platforms; add/remove/update return constructed acknowledgments with no persistence (`:3-8`). The result of an add is not a saved social link.

# `server/routers/socialMediaAudit.ts`

**READ: 79 lines, 2,219 bytes. Status REAL public/protected service wiring; audit substance and data privacy UNVERIFIED.** Mounted as `socialMediaAudit` (`server/routers.ts:184,947`). Anonymous `runAudit` passes a supplied user ID or generated temporary ID and one to four profiles to `runSocialMediaAudit` (`:21-39`); anonymous `getAudit` retrieves by numerical audit ID with no ownership guard in this router (`:42-55`). `getMyAudits` is user-scoped and cross-user listing requires admin/king (`:60-77`); these restrictions differ from public single-audit lookup. Result sensitivity and actual persistence require reading the service and deployed schema, not inference.

# `server/routers/socialMediaAutoPoster.ts`

**READ: 62 lines, 3,007 bytes. Status REAL intended DB persistence of queued records; delivery worker UNVERIFIED.** Mounted as `socialMediaAutoPoster` (`server/routers.ts:187,950`). For each platform it stores a caller-scoped `content` row with a synthetic URI, scheduled timestamp and `distributionState: queued` (`:13-40`); it lists and marks rows cancelled (`:42-58`). This file neither invokes a provider nor schedules a worker. A search for the specific content type and state found their source references here, not a demonstrated dispatcher; other encodings or consumers remain unverified. Cancellation returns `cancelled: true` without checking affected-row count (`:49-51`), and a failed batch can leave earlier inserts without an enclosing transaction (`:22-39`). No DB or platform was contacted.

# `server/routers/socialScraperRouter.ts`

**READ: 18 lines, 1,858 bytes. Status REAL external AI-text calls; SIMULATED live-data implication.** Mounted as `socialScraper` (`server/routers.ts:186,949`). The profile prompt itself says it is an estimate without live data (`:6-8`); the niche and 'trending right now' methods also only send text to a model, with no platform scrape or current data feed in this file (`:10-16`). Returned text is not evidence of current social trends or actual creator accounts. No provider was contacted.
