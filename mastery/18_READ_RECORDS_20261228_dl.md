Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full service reads for media assembly, demos, simulated bots and Emma creator imports

# `server/services/trailerAssemblyService.ts`

**READ: 315 lines, 9,337 bytes. Status REAL FFmpeg assembly code with a demonstrated local command failure; reachability UNVERIFIED.** It validates an owner/project using DB before a separate exported assembler writes into a creator trailer directory, selects fixed 0–10/10–20/20–30 second moments, concatenates and creates platform cuts, thumbnails and template copy (`:43-145`). The renderer ignores template timing and music (`:151-226`), extraction callbacks disregard failure exit codes (`:198-226`), and concat combines stream copy with a filter (`:177-184`). A synthetic local FFmpeg run proved the latter combination fails on that version; see [offline check n](./20_OFFLINE_CHECKS_20261228_n.md). Instagram is returned as a filesystem path while other cuts return `/uploads/...` URLs (`:109-117`). A source search found no direct server reference to this service, not proof that no dynamic caller or historical use exists.

# `server/services/videoAssembly.ts`

**READ: 310 lines, 8,856 bytes. Status REAL generation pipeline; actual output UNVERIFIED.** The king-only `server/routers.ts:639-652` imports this primary copy. It fetches scene image URLs, converts each to a moving image clip, crossfades, uploads final bytes to storage and records an asset/job (`:165-310`). Header promises audio support (`:7`), but no audio input or mux is present in these functions; `fps` is accepted (`:166`) while the image filter hardcodes 30 fps (`:83`). Crossfade offsets assume five seconds per step regardless of calculated scene duration (`:131-134,209-211`); stored duration is the requested duration rather than a probe of actual media (`:259-266`). Cleanup happens after a job is marked complete, so cleanup failure reaches the catch that changes it to failed (`:269-306`); image fetching takes HTTP(S) URLs without a visible destination allowlist or timeout (`:43-63`), although input control and exploitation are unverified. No actual render, storage or DB operation was made.

# `server/services/services/videoAssembly.ts`

**READ: 310 lines, 8,856 bytes. Status retained duplicate, functionality DEAD/UNVERIFIED in its present location.** Opened in full separately; identical Git blob to the primary file and has the same assembly/audio/fps/crossfade/cleanup limitations at the same line numbers. Its `../db`, `../storage`, and `../../drizzle/schema` relative imports resolve under `server/services` or `server/drizzle` where the corresponding `.ts` paths are absent (`:13-16`); do not mistake it for the actual primary import at `server/routers.ts:645`. Dynamic/alternate compilation behavior is unverified.

# `server/services/contentGenerationDemo.ts`

**READ: 250 lines, 6,076 bytes. Status REAL external generation requests, virality claims UNVERIFIED.** The live-demo router imports it (`server/routers/liveDemo.ts:11-17,88`): it asks the LLM for scripts, captions, structured calendars and improvement scores, and KingCam image generation for thumbnails (`:20-249`). A request for an idea that will go viral (`:30`) and an LLM-generated virality score (`:201,220,238`) are predictions/content rather than proof of real audience engagement. No provider was called.

# `server/services/services/contentGenerationDemo.ts`

**READ: 250 lines, 6,076 bytes. Status retained duplicate, functioning integration UNVERIFIED.** Opened separately and identical to the primary blob; it uses the nested `./kingcamAI` and `../_core/llm` (`:7-8`), so its LLM path differs and the expected `server/services/_core/llm.ts` is absent. The primary live-demo router imports the other copy. Same model-generated virality is not observed performance.

# `server/services/simulatedBots.ts`

**READ: 240 lines, 7,372 bytes. Status SIMULATED.** It may create simulated provider rows and fake inbound/outbound events with `simulated: true` (`:26-89,94-208`) and has a timer for synthetic conversations (`:211-240`). It records events rather than actually sending Telegram or WhatsApp messages, contradicting the broad 'behaves identically' header (`:4-6`). Its hardcoded sales/commission samples (`:176-183`) are not evidence of current rates. Primary startup imports this copy but comments out both initialization and timer (`server/_core/index.ts:16,569-572`); that is a source state, not a statement about deployed history.

# `server/services/services/simulatedBots.ts`

**READ: 240 lines, 7,372 bytes. Status retained SIMULATED duplicate, usable integration UNVERIFIED.** Opened separately and identical blob; same events/timer and absence of actual messaging, but `../db` and `../../drizzle/schema` resolve to missing nested locations (`:9-10`), unlike the primary source. Primary startup points to the other copy and disables calls. No event or timer was run.

# `server/services/emmaNetwork.ts`

**READ: 235 lines, 6,473 bytes. Status REAL import/statistics logic; 2,000+ network claim and actual users UNVERIFIED.** `server/routers/emmaNetwork.ts:10-14,68-78` parses then imports records. It checks selected email/social duplicates, creates a user then a network record, and aggregates status/city/content counts (`:43-193`). The two inserts are not in a shown transaction (`:68-92`), so a second-insert failure can leave the first user row. Its CSV example includes quoted comma-separated content (`:98-100`), but the parser splits every line on commas before parsing values (`:199-220`), so that example is not reliably parsed. Status statistics reconstruct only pending/contacted/onboarded (`:154-173`), not interested/declined categories. No actual database was touched.

# `server/services/services/emmaNetwork.ts`

**READ: 235 lines, 6,473 bytes. Status retained duplicate, functioning integration UNVERIFIED.** Opened separately and identical to the primary blob; the same quoted-CSV and separate-insert issues occur at the same lines. Its relative `../db` and `../../drizzle/schema` (`:11-12`) resolve to missing nested paths; the router imports the primary copy. No actual creator import was run.
