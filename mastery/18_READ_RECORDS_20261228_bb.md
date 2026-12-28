Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Social-audit and messaging-AI service reads

# `server/services/socialMediaAudit.ts`

**READ: 337 lines, 10,567 bytes. Status SIMULATED social measurements; REAL intended model/DB wiring; runtime UNVERIFIED.** Mounted `socialMediaAudit` and another demo router import this parent service (`server/routers/socialMediaAudit.ts:3-7`; `server/routers/liveDemo.ts:8`). The function named `scrapeProfileMetrics` invents random followers, engagement and content category rather than accessing the named profile (`:38-82`); those values feed the monetization formula, AI prompt and intended saved audit (`:88-111,128-149,233-285`). Thus a personalized-looking revenue potential and roadmap are built from synthetic numbers, not measured account performance or actual income. The public ID lookup passes through to a record containing user ID, social profiles and generated plan with no user predicate (`server/routers/socialMediaAudit.ts:42-55`; this file `:292-312`), creating a source-level privacy concern if reachable; deployed records and effects were not checked. Insert-ID handling assumes `result.insertId` directly (`:258-275`), whose actual driver return shape remains unverified. No DB or model was contacted.

# `server/services/services/socialMediaAudit.ts`

**READ: 337 lines, 10,567 bytes. Status SIMULATED social metrics with intended model/DB operations; runtime UNVERIFIED.** Exact blob `628063373fcc922b6e46387e40596aab129d8804` matches the parent file. It generates random profile measurements (`:42-82`), calculates revenue potential from them, asks a model and attempts to store and return the results (`:88-111,233-285`), while numeric audit lookup is unscoped (`:292-312`). Its relative imports (`:1-3`) resolve differently in this deeper directory and it is excluded by `tsconfig.json:3`; observed router imports the parent. Do not infer safe deletion.

# `server/services/socialScraperService.ts`

**READ: 27 lines, 1,060 bytes. Status REAL AI request wiring, SIMULATED scraping implication; runtime UNVERIFIED.** `presentationEmpireRouter` imports `scrapeCreatorProfile` (`server/routers/presentationEmpireRouter.ts:25`). Both functions ask an external model to estimate or describe creators (`:4-26`); no social network is queried. `scrapeCreatorProfile` labels the time `scrapedAt` while returning unknown follower count and content style (`:7-16`), so that timestamp is not evidence of a scrape. No provider was contacted.

# `server/services/services/socialScraperService.ts`

**READ: 27 lines, 1,060 bytes. Status REAL intended AI request, SIMULATED scraping implication; runtime UNVERIFIED.** Exact blob `dea48d105464c4d2d8c1f5e0f0d4501443719a47` matches the parent and likewise returns estimates and a misleading `scrapedAt` without social data (`:4-26`). This nested path is excluded by `tsconfig.json:3`; the identified router imports the parent. Other use and deletion safety are unverified.

# `server/services/telegramAI.ts`

**READ: 225 lines, 5,298 bytes. Status REAL intended DB/AI integration; actual message delivery UNVERIFIED.** It looks up a Telegram lead by Telegram ID, tries to map lead email to an account, derives context, calls shared `aiBot` functions and logs message/plan/script events (`:7-17,22-93,99-187`); formatting and keyboard creation are local (`:193-225`). No Telegram send call appears in these helpers, so `sendTelegramOnboarding` returns a plan rather than demonstrating delivery (`:99-150`). Lead lookup does not filter by the provided bot ID (`:30-35,105-110`), and an unmapped Telegram numeric ID becomes the application `userId` (`:54-64`), so account separation and foreign-key effects need further investigation; no incident or live exploit is established.

# `server/services/services/telegramAI.ts`

**READ: 225 lines, 5,298 bytes. Status REAL intended DB/AI helpers, delivery UNVERIFIED.** Exact blob `dd72781a90143be6e899105f14686e49ddeebdec` matches the parent, including lead lookup without bot scope and temporary ID reuse (`:30-64`) and onboarding-plan generation/logging without provider sending (`:99-150`). Relative module paths have different meanings at this depth (`:7-16`), and `tsconfig.json:3` excludes the nested tree. Other use and deletion safety are unverified.

# `server/services/whatsappAI.ts`

**READ: 248 lines, 5,758 bytes. Status REAL intended DB/AI integration; message delivery UNVERIFIED.** It looks up leads by phone, maps email to a user if found, generates role-aware response/plan/script and logs events (`:22-91,97-185`); formatting and up-to-three-button construction are local (`:191-234`). It does not itself send WhatsApp messages, despite `sendWhatsAppOnboarding` naming (`:97-149`). Lead lookups omit the supplied provider ID (`:29-34,103-108`), and unmapped phones are hashed into a 32-bit number then used as an application user ID (`:53-63,239-247`); cross-namespace collisions and database foreign-key behavior are risks needing separate proof, not established incidents. No DB or provider was contacted.

# `server/services/services/whatsappAI.ts`

**READ: 248 lines, 5,758 bytes. Status REAL intended DB/AI helpers; delivery UNVERIFIED.** Exact blob `8ad7fd2d88d3fe24b631993a46729936a9202ea2` matches the parent and contains the same unscoped lead lookups, hashed fallback identity and plan-returning helper (`:29-63,97-149,239-247`). Relative imports differ at this depth (`:7-16`), and `tsconfig.json:3` excludes this nested path. Other use and safe deletion are unverified.
