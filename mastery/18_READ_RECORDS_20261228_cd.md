Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of Telegram purchase linking, outbound controls and additional routers

# `server/services/telegramConnectRoute.ts`

**READ: 399 lines, 12,486 bytes. Status REAL intended Express purchase-linking page, access control and delivery UNVERIFIED.** Registered directly on the Express app (`server/_core/index.ts:278-279`). GET `/telegram-connect` takes a numeric purchase ID, selects a matching purchase and user by ID, and creates or reuses a random connect token (`:25-70`); the response embeds the token in a Telegram deep link and displays a purchase amount (`:70-71,272-282,300`). No purchaser/session check is present in these handlers (`:27-70`), so a person able to reach the endpoint and guess an unlinked purchase ID may obtain its link token; actual exposure, upstream restrictions and exploitation are unverified. The public polling endpoint also checks by ID only (`:373-397`).

The page says a purchase is confirmed and an invite will be sent instantly (`:272-277,295-296`), but this route only checks row existence and generates a link; it does not verify payment or delivery. The downstream handler may fail and the linked status may precede delivery (see next file). No production service or DB contacted.

# `server/services/telegramStartHandler.ts`

**READ: 432 lines, 17,790 bytes. Status REAL intended SQL and Telegram operations, with identity, sequencing, delivery and data-integrity risks; live behavior UNVERIFIED.** Called for purchase deep links by `server/telegram-webhook.ts:377-378`. It validates the supplied token against the purchase row (`:84-120`), links the incoming Telegram identity, updates subscriber/whale metrics and purchase status, creates and stores a VIP invite, and attempts a DM (`:145-280`). It neither establishes purchase payment status in this function nor authenticates independently beyond the token; upstream webhook protections remain to be reviewed. Token issuance by the public connect page is ID-based as noted above. It logs the start parameter containing the token (`:82`) and the invite URL (`:232-233`); real access to logs is unverified. Do not reproduce either value.

The already-linked branch retrieves the existing invite without comparing `fromUser.id` to the stored buyer ID (`:123-136`), and promises to generate a replacement for an expired invite but returns immediately (`:137-142`). The purchase is marked linked before invite creation, storage or successful delivery (`:192-195,221-280`); when invite creation fails the message promises delivery within 60 seconds but this branch schedules no retry (`:223-229`). `handleVipJoin` uses the most recent unused invite rather than the actual event link (`:316-326`) and marks the membership active (`:330-371`); event provenance and data constraints require separate review. `queueReactivationJob` is defined (`:388-432`) but a literal server-source search found no caller; do not infer it runs. Multiple updates have no transaction visible here. No database/provider/site contacted.

# `server/services/telegramDailyDropEngine.ts`

**READ: 372 lines, 13,306 bytes. Status REAL intended OpenAI/Telegram scheduler, current operation UNVERIFIED.** Startup enables the cron only when both governed outbound flags and `TELEGRAM_DAILY_DROP_AUTORUN=true` are set (`server/_core/index.ts:144-155`); the campaign router can schedule rows (`server/routers/telegramCampaignRouter.ts:250-261`). It finds up to ten due rows, generates copy for the mode, sends, then inserts a distribution job and campaign (`:167-271,298-315`). Despite the header claiming two or three calls in BOOST/FULL (`:16-18`), each mode's branch performs one call (`:40-112,198-206`). The actual target for its distribution row is the generic VaultX page, not the specific content (`:231-244`).

The supposed lock sets status to `sent` before sending, and ignores affected-row count (`:172-176`); competing workers that already selected the same row may both continue. A crash after that update can leave `sent` without a message. Conversely, an error after a successful provider send leads to a `failed` DB state (`:215-228,276-284`), so no status alone proves delivery. The global outbound firewall, if installed and configured, can block its calls; this file itself does not inspect it. No scheduler, DB, model or Telegram was run.

# `server/services/telegramOutboundFirewall.ts`

**READ: 257 lines, 10,196 bytes. Status REAL in-process fetch interception, coverage and production settings UNVERIFIED.** Installed by import at `server/_core/index.ts:2`; it wraps global `fetch` for recognized Telegram host/methods (`:215-255`). For non-owner targets it requires enable/review/proof/reviewer configuration, enforces a process-local minimum 15-minute interval, runs text/media checks for a subset, and returns synthetic 423/429/422 responses if blocked (`:6-15,177-212,233-251`). Other network clients, unlisted methods, processes without the import, and runtime environment are not established by this file. Owner-target requests bypass the approval, interval and quality checks (`:172-175,233-235`), so the word firewall does not imply universal enforcement.

Its `hasVerifiedDestination` checks only for a URL or inline markup (`:138-162`); that is not destination verification. A single last-write timestamp is shared across non-owner writes in the process (`:66,242-250`), including invite and approval methods, potentially preventing consecutive sends or an invite followed by a DM even when otherwise approved. No providers were contacted.

# `server/routers/telegram.ts`

**READ: 158 lines, 4,816 bytes. Status MIXED: REAL intended public webhook reply, PLANNED balance/payout instructions and deliberately held setup.** Mounted `telegram` (`server/routers.ts:200,958`). A public procedure accepts a Telegram-shaped request and sends command responses with no signature/header verification visible in this procedure (`:21-37,64-139`); the actual external gate and messaging conditions are unverified. `/balance` does not retrieve a balance, and `/payout` merely tells users what to do (`:93-123`); the header claims these commands show earnings/request payout (`:4-8`). Protected setup/info procedures explicitly throw a precondition error (`:141-156`). The 85% copy (`:83,110`) is an instruction, not evidence of earned funds or a completed payout. Firewall and quality gate may block messages.

# `server/routers/telegramBot.ts`

**READ: 26 lines, 1,643 bytes. Status MIXED: intended DB/OpenAI procedures and SIMULATED statistics, runtime UNVERIFIED.** Mounted `telegramBot` (`server/routers.ts:195,959`). Signed-in list and create attempt to store bot credentials in a DB row (`:8-15`), script generation invokes OpenAI (`:17-22`), and stats always return zero (`:24`), not measured usage. Importing OpenAI and database modules is not proof the deployment has valid configuration. Credential values are not recorded here.

# `server/routers/telegramWebhookRouter.ts`

**READ: 9 lines, 878 bytes. Status SIMULATED.** Mounted `telegramWebhook` (`server/routers.ts:201,964`). Signed-in `setWebhook` returns `set: true` without calling Telegram, `processWebhookEvent` echoes `processed: true`, status is always inactive, and logs always empty (`:3-8`). Thus claimed setup/processing is not evidence of external state.

# `server/services/telegramAI.ts`

**READ: 225 lines, 5,298 bytes. Status UNVERIFIED integration with no literal server-source caller found.** Provides role-aware reply, onboarding and script generation using `aiBot`, user/lead lookup and event logging (`:7-17,22-94,99-187`); helpers format Markdown and inline callbacks (`:193-225`). When no linked user is found it substitutes the numeric Telegram ID as a platform user ID (`:40-60,105-125`), risking collisions or incorrect context if executed; behavior depends on the unverified caller and DB. `sendTelegramOnboarding` returns a plan but does not itself send it (`:96-150`). A literal server-source search found only the definitions; dynamic usage remains unverified.

# `server/services/services/telegramAI.ts`

**READ: 225 lines, 5,298 bytes. Status DEAD/UNVERIFIED duplicate.** Identical blob to `server/services/telegramAI.ts`, opened fully as a separate tracked path. It describes the same generated replies, plans and scripts but is in an extra `services/` directory; relative imports `../db` and `../../drizzle/schema` resolve differently than the original (`:14-16`), and their corresponding `.ts` targets are absent in the pinned tree. Other extension/alias resolution and dynamic use were not exhaustively excluded. No literal caller was found in server source.
