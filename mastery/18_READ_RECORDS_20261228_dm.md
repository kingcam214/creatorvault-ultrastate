Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of retained King, checkout and media services plus speech adapter

# `server/services/services/king/killSwitch.ts`

**READ: 161 lines, 4,135 bytes. Status retained in-memory implementation; enforcement UNVERIFIED.** `KillSwitchCore` stores active state and whitelists only in process memory (`:31-36,55-62`) and checks component flags (`:110-120`); it authorizes a supplied ID using a substring comparison, not a database role check (`:138-145`). The King authority router imports the primary `server/services/king/killSwitch.ts` copy, not this nested path (`server/routers/kingAuthority.ts:12`). This helper alone cannot prove every payment, upload or messaging route obeys a stop; its state also resets on process restart. Actual control reachability is unverified.

# `server/services/services/kingcamDemoEngine.ts`

**READ: 195 lines, 4,725 bytes. Status retained media-demo pipeline; full demo UNVERIFIED.** It calls the nested script generator, creates a video job and assembles scenes (`:48-105`). Contrary to its script-to-voice-to-video description (`:2-5`), it deliberately skips speech and returns an empty audio URL (`:57-64,84,100-105`); no shown code adds the promised text overlays either. Relative `../_core`, `../db`, `../storage`, and `../../drizzle` paths differ from and do not resolve to the primary counterparts at this depth (`:9-14`). The router references the primary demo engine (`server/routers/kingcamDemos.ts:15`), not this retained nested file. No demo was generated.

# `server/services/services/kingcamScriptGenerator.ts`

**READ: 216 lines, 5,760 bytes. Status retained LLM script generator; integration UNVERIFIED.** Requests a KingCam-style JSON script, manually strips fences, parses and maps segments, and offers sector/bilingual helpers (`:35-109,115-194`). No schema validation or fallback is shown, so malformed JSON or missing segments throws (`:82-99`). Its `../_core/llm.js` import points to the absent nested core path (`:8`); the nested demo engine references this copy, while the previously read primary `server/services/kingcamScriptGenerator.ts` is a different, larger implementation. Prompts asserting a particular split or best-in-market status (`:128-136`) are claims, not money-path proof.

# `server/services/services/king/kingOverride.ts`

**READ: 227 lines, 6,325 bytes. Status retained in-memory calculation and log; actual payout changes UNVERIFIED.** Calculates a nominal owner share and records split/payout adjustments in a static array (`:25-49,56-145`), with a mutable process-local percentage (`:175-209`). `adjustPayout` reports success after appending an in-memory record, but performs no transfer or ledger update (`:104-137`); restart loses the log. It uses substring-based ID matching rather than role verification (`:215-217`), though caller authentication must be assessed separately. `server/routers/kingAuthority.ts:13` imports the primary path, not this retained copy; no live operation demonstrated.

# `server/services/services/audioProcessing.ts`

**READ: 285 lines, 8,780 bytes. Status REAL local FFmpeg utility in a retained copy; execution UNVERIFIED.** Writes local temporary buffers, runs filtering/probe/format conversion and computes waveform data (`:40-246`); the podcast router imports the primary `server/services/audioProcessing` copy (`server/routers/podcasting.ts:9,163-185`). This nested file interpolates unconstrained string bitrate into a shell command (`:69-75,173-185`), a potential injection if attacker-controlled input reaches it; reachability is not shown. Waveform reads the whole backing array rather than respecting Buffer byte offset/length and can divide by zero when samples exceed available frames (`:210-231`); errors are replaced with a flat 0.5 waveform (`:235-238`). No audio was processed.

# `server/services/services/creatorTools.ts`

**READ: 249 lines, 8,013 bytes. Status retained external-generation code; usability UNVERIFIED.** Contains LLM requests for hooks, captions, broadcast drafts, strategy and structured viral-potential feedback (`:34-249`), but sends no messages and does not measure actual virality. The hook parser drops lines starting with numbered list markers before attempting to remove those markers (`:54-61`), so a normally numbered answer may become empty. Its `../_core/llm` points to an absent nested core path (`:9`); do not infer the primary creator-tools route imports this copy. No provider called.

# `server/services/services/checkoutBot.ts`

**READ: 420 lines, 11,086 bytes. Status retained checkout/ledger implementation; execution UNVERIFIED.** Builds catalog and Stripe sessions (`:42-110,150-256`), then `processPayment` creates orders/enrollments/sales and commission events (`:262-419`). It computes 70% creator, 20% recruiter if present and residual platform (`:271-274`), contrary to fee-aware and other 85/15 paths; these are different implementations, not proof of a real payout. The processor trusts its supplied values in this file, has no visible session-verification or idempotency guard, and performs challenge credit plus multiple inserts without a shown transaction (`:276-330`); upstream webhook checks and deployed schema remain unverified. `creatorId` is accepted by catalog but never applied (`:42-107`). Relative db, schema, Stripe and challenge imports point to different nested locations (`:15-26,278`); no caller to this exact nested path was found in the server search. No Stripe or DB call was made.

# `server/services/services/marketplace/marketplace.ts`

**READ: 441 lines, 10,965 bytes. Status retained SIMULATED/in-memory marketplace model.** Product and checkout methods return objects, with `completeCheckout` declaring completed and instant fulfillment delivered without any provider, payment or delivery call (`:92-199`); refund only flips an object status (`:418-423`). It calculates a 70/20/10 default, with platform absorbing recruiter share when absent (`:108-113,163-184`); sums mixed currencies in one total (`:345-385`), while a storefront assigns a fixed 4.8 rating (`:214-225`). `server/routers.ts:10,301` imports the primary `server/services/marketplace/marketplace.ts`, not this nested copy. No purchase or refund occurred.

# `server/services/tts_elevenlabs.ts`

**READ: 259 lines, 7,410 bytes. Status REAL provider adapter in source; linkage, output and voice quality UNVERIFIED.** It reads `ELEVENLABS_API_KEY` and an optional voice ID environment setting (`:17-18`), requests speech from ElevenLabs for KingCam then uploads audio and attempts a DB usage update (`:54-148`); on any error it falls back to Forge (`:149-182`). Fallback may replace the requested clone voice with a generic voice, but the response labels its provider. Duration is estimated from text rather than measured; the `speed` does not appear in the ElevenLabs payload (`:72-94,109-111`), and the database sync failure is swallowed (`:113-140`). A server search found no literal import of this filename; dynamic/historical use remains unverified. No key was used and no provider or DB contacted.
