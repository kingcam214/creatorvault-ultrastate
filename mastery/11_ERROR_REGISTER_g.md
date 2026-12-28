Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Generated: 2026-12-28 UTC | Purpose: Selected risks plus location-only secret and configuration candidates

# Error and candidate register

**FACT:** Findings are bounded and source-only; severity is an audit prioritization, not a finding of actual production harm.

Part 7 of 7.

- `RUNWAY_API_KEY`: `dist.prev/index.js`, `server/routers/bodyCinemaRouter.ts`, `server/routers/cloneEngineRouter.ts`, `server/routers/vaultxRouter.ts`.
- `SCHEMA_BOOTSTRAP`: `dist.old/index.js`, `dist.prev/index.js`, `server/db/bootstrap.ts`.
- `SESSION_SECRET`: `dist.old/index.js`, `dist.prev/index.js`, `server/_core/index.ts`, `server/routers/distributionRouter.ts`.
- `SHELLOPTS`: `scripts/consolidatedReleaseRunner.ts`.
- `SOCKET`: `scripts/run-body-cinema-phase-a-tests.sh`.
- `STORAGE_DIR`: `dist.old/index.js`, `dist.prev/index.js`, `dist_temp/routers.js`, `scripts/verify-caption-stage-render.ts`, `server/remotion/remotionRenderService.ts`, `server/routers/cloneEmpireRouter.ts`, `server/routers/presentationEmpireRouter.ts`, `server/services/bodyCinemaSourceTrace.native.test.ts`.
- `STRIPE_API_KEY`: `dist.old/index.js`, `dist.prev/index.js`, `server/services/creatorVaultOvernightRevenue.ts`.
- `STRIPE_SECRET_KEY`: `backups/cashloop-invariant/cashloop-invariant-check.pre-v2.20260508T233227Z.mjs`, `creatorvault_verify_3usd_payment.mjs`, `dist.old/index.js`, `dist.prev/index.js`, `dist_temp/routers.js`, `scripts/cashloop-invariant-check.mjs`, `server/_core/env.ts`, `server/routers/agentExecutorRouter.ts`, `server/routers/challengeAutomationRouter.ts`, `server/routers/challengeAutomationRouter.ts.bak.ai_agent_cash_hotfix_20260515043929`, `server/routers/challengeAutomationRouter.ts.bak.timeout_patch_20260515050043`, `server/routers/vaultxRouter.ts`, `server/services/creatorVaultOvernightRevenue.ts`, `test-stripe-transaction.ts`.
- `STRIPE_WEBHOOK_SECRET`: `dist.old/index.js`, `dist.prev/index.js`, `dist_temp/routers.js`, `server/_core/env.ts`.
- `TELEGRAM_BOT_KEY`: `dist.prev/index.js`, `server/routers/vaultxRouter.ts`.
- `TELEGRAM_BOT_TOKEN`: `dist.old/index.js`, `dist.prev/index.js`, `dist_temp/routers.js`, `server/_core/env.ts`, `server/_core/index.ts`, `server/routers/aderlyRouter.ts`, `server/routers/challengeAutomationRouter.ts`, `server/routers/challengeAutomationRouter.ts.bak.ai_agent_cash_hotfix_20260515043929`, `server/routers/challengeAutomationRouter.ts.bak.timeout_patch_20260515050043`, `server/routers/contentCommandRouter.ts`, `server/routers/creatorOutreachRouter.ts`, `server/routers/distributionRouter.ts`, `server/routers/presentationEmpireRouter.ts`, `server/routers/revenueReportingRouter.ts`, `server/routers/telegramFunnelRouter.ts`, `server/routers/vaultxRouter.ts`, `server/services/abandonedCheckoutRecovery.ts`, `server/services/creatorVaultOvernightRevenue.ts`, `server/services/postScheduler.ts`, `server/services/telegramBuyerReactivation.ts`, `server/services/telegramCampaign.ts`, `server/services/telegramDailyDropEngine.ts`, `server/services/telegramMoneyLoop.ts`, `server/services/telegramStartHandler.ts`, `server/services/telegramVipUpsell.ts`, `server/services/vaultxAutonomousAcquisitionOperator.ts`.
- `TELEGRAM_BOT_USERNAME`: `dist.old/index.js`, `dist.prev/index.js`, `server/services/creatorVaultOvernightRevenue.ts`.
- `TELEGRAM_DAILY_DROP_AUTORUN`: `dist.old/index.js`, `dist.prev/index.js`, `server/_core/index.ts`.
- `TELEGRAM_ENGAGEMENT_BOT_TOKEN`: `dist.old/index.js`, `dist.prev/index.js`, `dist_temp/routers.js`, `server/routers/challengeAutomationRouter.ts`, `server/routers/challengeAutomationRouter.ts.bak.ai_agent_cash_hotfix_20260515043929`, `server/routers/challengeAutomationRouter.ts.bak.timeout_patch_20260515050043`, `server/routers/telegramFunnelRouter.ts`.
- `TELEGRAM_FREE_CHANNEL_CHAT_ID`: `dist.old/index.js`, `dist.prev/index.js`, `server/services/creatorVaultOvernightRevenue.ts`.
- `TELEGRAM_FREE_CHANNEL_ID`: `dist.old/index.js`, `dist.prev/index.js`, `server/services/creatorVaultOvernightRevenue.ts`.
- `TELEGRAM_KINGCAM_CHAT_ID`: `dist.old/index.js`, `dist.prev/index.js`, `dist_temp/routers.js`, `server/routers/aderlyRouter.ts`, `server/routers/challengeAutomationRouter.ts`, `server/routers/challengeAutomationRouter.ts.bak.ai_agent_cash_hotfix_20260515043929`, `server/routers/challengeAutomationRouter.ts.bak.timeout_patch_20260515050043`, `server/routers/contentCommandRouter.ts`, `server/routers/presentationEmpireRouter.ts`, `server/services/creatorVaultOvernightRevenue.ts`, `server/services/postScheduler.ts`, `server/services/telegramOutboundFirewall.ts`.
- `TELEGRAM_LIVE_SENDS_ENABLED`: `dist.old/index.js`, `dist.prev/index.js`, `server/services/telegramOutboundFirewall.ts`.
- `TELEGRAM_MIN_SEND_INTERVAL_MS`: `dist.old/index.js`, `dist.prev/index.js`, `scripts/quality-governor.mjs`, `server/services/telegramOutboundFirewall.ts`.
- `TELEGRAM_MONETIZATION_BOT_TOKEN`: `dist.old/index.js`, `dist.prev/index.js`, `dist_temp/routers.js`, `server/_core/index.ts`, `server/routers/challengeAutomationRouter.ts`, `server/routers/challengeAutomationRouter.ts.bak.ai_agent_cash_hotfix_20260515043929`, `server/routers/challengeAutomationRouter.ts.bak.timeout_patch_20260515050043`, `server/routers/telegramFunnelRouter.ts`, `server/services/telegramCampaign.ts`.
- `TELEGRAM_OWNER_CHAT_ID`: `dist.old/index.js`, `dist.prev/index.js`, `dist_temp/routers.js`, `server/routers/challengeAutomationRouter.ts`, `server/routers/challengeAutomationRouter.ts.bak.ai_agent_cash_hotfix_20260515043929`, `server/routers/challengeAutomationRouter.ts.bak.timeout_patch_20260515050043`, `server/routers/contentCommandRouter.ts`, `server/services/creatorVaultOvernightRevenue.ts`, `server/services/postScheduler.ts`, `server/services/telegramOutboundFirewall.ts`.
- `TELEGRAM_PAID_CHANNEL_INVITE_LINK`: `dist.old/index.js`, `dist.prev/index.js`, `server/services/creatorVaultOvernightRevenue.ts`.
- `TELEGRAM_REACTIVATION_AUTORUN`: `dist.old/index.js`, `dist.prev/index.js`, `server/_core/index.ts`.
- `TELEGRAM_RECRUITER_BOT_TOKEN`: `dist.old/index.js`, `dist.prev/index.js`, `dist_temp/routers.js`, `server/routers/challengeAutomationRouter.ts`, `server/routers/challengeAutomationRouter.ts.bak.ai_agent_cash_hotfix_20260515043929`, `server/routers/challengeAutomationRouter.ts.bak.timeout_patch_20260515050043`, `server/routers/telegramFunnelRouter.ts`.
- `TELEGRAM_VIP_CHANNEL_CHAT_ID`: `dist.old/index.js`, `dist.prev/index.js`, `server/services/creatorVaultOvernightRevenue.ts`.
- `TELEGRAM_VIP_CHANNEL_ID`: `dist.old/index.js`, `dist.prev/index.js`, `server/services/creatorVaultOvernightRevenue.ts`.
- `TELEGRAM_VIP_INVITE_LINK`: `dist.old/index.js`, `dist.prev/index.js`, `server/services/creatorVaultOvernightRevenue.ts`.
- `TIDB_DATABASE_URL`: `creatorvault_phase1_tier_audit.mjs`.
- `TIKTOK_CLIENT_ID`: `dist.old/index.js`, `dist.prev/index.js`, `dist_temp/routers.js`, `server/_core/oauth-platforms.ts`.
- `TIKTOK_CLIENT_KEY`: `dist.prev/index.js`, `server/routers/vaultxRouter.ts`.
- `TIKTOK_CLIENT_SECRET`: `dist.old/index.js`, `dist.prev/index.js`, `dist_temp/routers.js`, `server/_core/oauth-platforms.ts`, `server/routers/vaultxRouter.ts`.
- `TOP5_SPRINT_DATE`: `scripts/generate-top5-activation-sprint-seed.mjs`.
- `TOPAZ_API_KEY`: `server/services/topazPrecisionVideoService.ts`.
- `TWITTER_ACCESS_SECRET`: `dist.old/index.js`, `dist.prev/index.js`, `server/routers/distributionRouter.ts`.
- `TWITTER_ACCESS_TOKEN`: `dist.old/index.js`, `dist.prev/index.js`, `server/routers/distributionRouter.ts`.
- `TWITTER_API_KEY`: `dist.old/index.js`, `dist.prev/index.js`, `server/routers/distributionRouter.ts`.
- `TWITTER_API_SECRET`: `dist.old/index.js`, `dist.prev/index.js`, `server/routers/distributionRouter.ts`.
- `TWITTER_BEARER_TOKEN`: `dist.old/index.js`, `dist.prev/index.js`, `dist_temp/routers.js`, `server/routers/creatorOutreachRouter.ts`.
- `TWITTER_CLIENT_ID`: `dist.old/index.js`, `dist.prev/index.js`, `dist_temp/routers.js`, `server/_core/oauth-platforms.ts`.
- `TWITTER_CLIENT_SECRET`: `dist.old/index.js`, `dist.prev/index.js`, `dist_temp/routers.js`, `server/_core/oauth-platforms.ts`.
- `UPLOAD_DIR`: `dist.old/index.js`, `dist.prev/index.js`, `dist_temp/routers.js`, `dist_temp/services/monetizationBundleService.js`, `server/services/analyticsEditingService.ts`, `server/services/contentProtectionService.ts`, `server/services/distributionEngineService.ts`, `server/services/monetizationBundleService.ts`, `server/services/sceneEnhancementService.ts`.
- `VAULTX_ACQUISITION_APPROVAL_PROOF_ID`: `.tmp_run_creatorvault_acquisition.ts`.
- `VAULTX_ACQUISITION_APPROVER`: `.tmp_run_creatorvault_acquisition.ts`.
- `VAULTX_ACQUISITION_AUTORUN`: `dist.old/index.js`, `dist.prev/index.js`, `server/_core/index.ts`.
- `VAULTX_ACQUISITION_ENABLED`: `dist.old/index.js`, `dist.prev/index.js`, `server/services/vaultxAutonomousAcquisitionOperator.ts`.
- `VAULTX_ACQUISITION_LIVE_APPROVED`: `.tmp_run_creatorvault_acquisition.ts`.
- `VAULTX_ACQUISITION_LIVE_SENDS`: `.tmp_run_creatorvault_acquisition.ts`.
- `VAULTX_ACQUISITION_LIVE_SENDS_ENABLED`: `dist.old/index.js`, `dist.prev/index.js`, `server/services/vaultxAutonomousAcquisitionOperator.ts`.
- `VAULTX_ALLOW_OUTREACH_WEBHOOKS`: `dist.old/index.js`, `dist.prev/index.js`, `server/services/vaultxAutonomousAcquisitionOperator.ts`.
- `VAULTX_CHALLENGE_AGENTS_AUTORUN`: `dist.old/index.js`, `dist.prev/index.js`, `server/_core/index.ts`, `server/routers/agentExecutorRouter.ts`, `server/routers/challengeAutomationRouter.ts`, `server/routers/challengeAutomationRouter.ts.bak.ai_agent_cash_hotfix_20260515043929`, `server/routers/challengeAutomationRouter.ts.bak.timeout_patch_20260515050043`.
- `VAULTX_CHALLENGE_AGENTS_INTERVAL_MINUTES`: `dist.old/index.js`, `dist.prev/index.js`, `server/routers/challengeAutomationRouter.ts`, `server/routers/challengeAutomationRouter.ts.bak.ai_agent_cash_hotfix_20260515043929`, `server/routers/challengeAutomationRouter.ts.bak.timeout_patch_20260515050043`.
- `VAULTX_CHALLENGE_AGENTS_RUN_ON_BOOT`: `dist.old/index.js`, `dist.prev/index.js`, `server/routers/challengeAutomationRouter.ts`, `server/routers/challengeAutomationRouter.ts.bak.ai_agent_cash_hotfix_20260515043929`, `server/routers/challengeAutomationRouter.ts.bak.timeout_patch_20260515050043`.
- `VAULTX_CHALLENGE_FULL_CYCLE_EVERY`: `dist.old/index.js`, `dist.prev/index.js`, `server/routers/challengeAutomationRouter.ts`, `server/routers/challengeAutomationRouter.ts.bak.ai_agent_cash_hotfix_20260515043929`, `server/routers/challengeAutomationRouter.ts.bak.timeout_patch_20260515050043`.
- `VAULTX_CHECKOUT_BASE_URL`: `dist.old/index.js`, `dist.prev/index.js`, `server/services/vaultxAutonomousAcquisitionOperator.ts`.
- `VAULTX_ONBOARDING_URL`: `dist.old/index.js`, `dist.prev/index.js`, `server/services/vaultxAutonomousAcquisitionOperator.ts`.
- `VAULTX_OWNER_AUTOPILOT_APPROVED_AT`: `dist.old/index.js`, `dist.prev/index.js`, `server/services/vaultxAutonomousAcquisitionOperator.ts`.
- `VAULTX_OWNER_AUTOPILOT_ENABLED`: `dist.old/index.js`, `dist.prev/index.js`, `server/services/vaultxAutonomousAcquisitionOperator.ts`.
- `VAULTX_OWNER_AUTOPILOT_REVIEWER`: `dist.old/index.js`, `dist.prev/index.js`, `server/services/vaultxAutonomousAcquisitionOperator.ts`.
- `VAULTX_TELEGRAM_BOT_USERNAME`: `dist.old/index.js`, `dist.prev/index.js`, `server/services/creatorVaultOvernightRevenue.ts`.
- `VAULTX_TELEGRAM_OPS_CHAT_ID`: `dist.old/index.js`, `dist.prev/index.js`, `server/services/vaultxAutonomousAcquisitionOperator.ts`.
- `VITE_APP_ID`: `client/src/const.ts`, `dist.old/index.js`, `dist.prev/index.js`, `dist_temp/routers.js`, `server/_core/env.ts`.
- `VITE_APP_URL`: `dist.old/index.js`, `dist.prev/index.js`, `dist_temp/routers.js`, `server/_core/oauth-platforms.ts`, `server/routers/creatorOutreachRouter.ts`, `server/routers/recruiterOSRouter.ts`, `server/routers/stripeCheckout.ts`, `server/routers/stripeIntegration.ts`, `server/services/abandonedCheckoutRecovery.ts`, `server/services/podcastDistribution.ts`, `server/services/podcastManagement.ts`, `server/services/services/podcastDistribution.ts`, `server/services/services/podcastManagement.ts`.
- `VITE_FRONTEND_FORGE_API_KEY`: `client/src/components/Map.tsx`.
- `VITE_FRONTEND_FORGE_API_URL`: `client/src/components/Map.tsx`, `dist.old/index.js`, `dist.prev/index.js`, `dist_temp/routers.js`, `server/_core/index.ts`, `server/routers/challengeAutomationRouter.ts`, `server/routers/telegram.ts`, `server/routers/telegramCampaignRouter.ts`, `server/routers/telegramMoneyLoopRouter.ts`, `server/routers/vaultxRouter.ts`, `server/services/services/stripeVaultLive.ts`, `server/services/stripeVaultLive.ts`, `server/services/telegramCampaign.ts`, `server/services/telegramMoneyLoop.ts`, `server/telegram-webhook.ts`.
- `VITE_FRONTEND_URL`: `dist.old/index.js`, `dist.prev/index.js`, `server/webrtc.ts`.
- `VITE_OAUTH_PORTAL_URL`: `client/src/const.ts`.
- `YOUTUBE_CLIENT_ID`: `dist.old/index.js`, `dist.prev/index.js`, `dist_temp/routers.js`, `server/_core/oauth-platforms.ts`.
- `YOUTUBE_CLIENT_SECRET`: `dist.old/index.js`, `dist.prev/index.js`, `dist_temp/routers.js`, `server/_core/oauth-platforms.ts`.
