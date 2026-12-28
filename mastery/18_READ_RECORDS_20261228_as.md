Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Complete podcast-studio and Podcast OS router reads

# `server/routers/podcastStudio.ts`

**READ: 34 lines, 2,627 bytes. Status SIMULATED show and distribution operations, REAL provider-request path; deployed availability UNVERIFIED.** Mounted as `podcastStudio` (`server/routers.ts:168,930`). Setup, show and episode creation merely return IDs and inputs; listing stays empty and analytics is all zero (`:6,13-25`). The protected Apple and Spotify actions return `submitted` without a provider call (`:27-31`), contradicting any claim that those success labels alone mean a podcast was submitted. Episode planning calls an AI provider for text (`:7-12`) but does not record an episode. This router is distinct from `podcasting`, whose service returns manual instructions instead of actually submitting (`server/services/podcastDistribution.ts:171-252`). No provider was contacted.

# `server/routers/podcastOSRouter.ts`

**READ: 31 lines, 1,990 bytes. Status REAL AI text request paths; saved artifacts, provider operation and deployment UNVERIFIED.** Mounted as `podcastOS` (`server/routers.ts:170,932`). Protected endpoints ask an AI provider for launch plans, episode outlines and show notes (`:6-30`), returning text directly without a shown database save, media production or distribution. Show notes send only the first 1,000 transcript characters while asking for timestamps and resources (`:23-28`); full-episode coverage or timestamps are not established. Provider calls were not executed.
