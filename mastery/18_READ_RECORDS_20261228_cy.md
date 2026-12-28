Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of notification, image, transcription and brand-prompt helpers

# `server/_core/notification.ts`

**READ: 114 lines, 3,139 bytes. Status REAL external-notification client; delivery UNVERIFIED.** Validates and trims title/content with maximum lengths, requires Forge URL/key, and sends an HTTP request; upstream refusal or request exception returns false (`:26-113`). `server/_core/systemRouter.ts:16-26` wraps it in an admin procedure; `server/routers/waitlist.ts:4,30` also imports it. A true result means an HTTP response was accepted, not that the owner read a message. Upstream error text is logged (`:99-105`), and the key mapping is described in `server/_core/env.ts:9`. No notification was sent.

# `server/_core/imageGeneration.ts`

**READ: 92 lines, 2,271 bytes. Status REAL provider/storage client source; generation and storage UNVERIFIED.** `server/services/kingcamAI.ts:383-384` dynamically imports and calls it. It sends prompt and optional source images to a configured image endpoint, decodes returned base64, writes via `storagePut` and returns a URL (`:34-90`). The output filename always ends in `.png` even though it uses the provider-reported MIME type (`:80-87`), so suffix and content type could disagree. Its missing-key error names `BUILT_IN_FORGE_API_KEY` (`:40-41`), while `ENV.forgeApiKey` is sourced from `OPENAI_API_KEY` (`server/_core/env.ts:9`). No image, provider call or storage write was made.

# `server/_core/voiceTranscription.ts`

**READ: 284 lines, 8,107 bytes. Status REAL external transcription client; runtime connection and output UNVERIFIED.** Fetches a supplied audio URL, buffers it fully, checks the 16 MiB limit after the download, builds a multipart Whisper request and returns validated text or structured errors (`:73-194`); supports a fixed MIME/language lookup (`:197-242`). The file's tRPC procedure at `:244-284` is a commented example, not a mounted route. No direct import was found in the checked server source; dynamic use is unverified. If this helper is exposed to untrusted URLs, unrestricted `fetch` at `:97` would need SSRF and size-limit review; exposure or exploitation is not established. The missing-key text names a different setting from the actual `ENV.forgeApiKey` mapping (`:85-90`; `server/_core/env.ts:9`). No audio URL or provider was accessed.

# `server/_core/realGPT.ts`

**READ: 205 lines, 6,645 bytes. Status REAL static prompt/phrase selection; identity, output and business claims UNVERIFIED.** `server/_core/llm.ts:2,615` imports its prompt builder, which appends country/mode context (`:119-137`); it also supplies canned DR/HT phrases (`:140-205`). Its prompt claims a 70/20/10 split (`:50`) and over 2,000 Dominican creators (`:68`), neither proof of actual payouts or people; the split conflicts with fee-aware creator settlement in `server/services/stripeCreatorPayouts.ts:30`. It simultaneously demands verified reality (`:42`) and discourages uncertainty language (`:92-97`), which can encourage unjustified certainty but does not prove any model actually did so. No LLM was called.

# `server/_core/brandUniverse.ts`

**READ: 212 lines, 5,858 bytes. Status REAL static brand registry/default selection; runtime exposure and business claims UNVERIFIED.** Defines brand names, taglines, color, voice and audience (`:11-143`), looks them up with normalized IDs and builds prompts (`:145-175`), and chooses defaults by country, content and agency/brand type (`:177-212`). The header describes 12 brands (`:2`), while the object includes 12 primary and three explicitly legacy entries (`:22-143`); `getAllBrands` returns all 15, not just the 12. Its Emma count and VaultGuardian 85% tagline (`:55-60,103-108`) are static copy, not confirmed creator counts or payout outcomes. No direct import was found in checked server code; dynamic use is unverified.
