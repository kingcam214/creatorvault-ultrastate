Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Vault, vertical and video-router full reads

# `server/routers/vaultSnapRouter.ts`

**READ: 18 lines, 1,357 bytes. Status SIMULATED CRUD, REAL AI text.** Mounted `vaultSnap` (`server/routers.ts:219,981`). Quick-content list is empty, create returns a timestamp, and update/delete only acknowledge success without storage (`:8-10,16-17`). The fixed-purpose OpenAI insight call at `:11-14` is real integration code, not proof snaps are saved or made. No provider was contacted.

# `server/routers/vaultremix.ts`

**READ: 20 lines, 1,391 bytes. Status SIMULATED CRUD, REAL AI text.** Mounted as lowercase `vaultremix` (`server/routers.ts:222,984`), distinct from separately mounted `vaultRemix`. It returns empty data and synthetic create/update/delete acknowledgements (`:8-10,16-17`); the generic OpenAI prompt (`:11-14`) does not remix media. No provider was contacted.

# `server/routers/vaultspace.ts`

**READ: 20 lines, 1,391 bytes. Status SIMULATED CRUD, REAL AI text.** Mounted `vaultspace` (`server/routers.ts:223,985`). It returns empty space data, a timestamp create, and unsaved update/delete acknowledgements (`:8-10,16-17`). The OpenAI insight prompt (`:11-14`) does not create a persisted creator space. No provider was contacted.

# `server/routers/vaultspaceAutomation.ts`

**READ: 26 lines, 1,288 bytes. Status SIMULATED automation, REAL AI text.** Mounted `vaultspaceAutomation` (`server/routers.ts:62,1064`). `automateVaultspace` accepts triggers and actions but returns an `active` timestamp ID without saving or executing either (`:8-12`); list is always empty (`:13-15`). AI-generated ideas are text only (`:16-22`). An `active` response is not evidence of an automation. No provider was contacted.

# `server/routers/vaultu.ts`

**READ: 20 lines, 1,389 bytes. Status SIMULATED CRUD, REAL AI text.** Mounted `vaultu` (`server/routers.ts:224,986`). Empty data, timestamp create, and acknowledgement-only update/delete (`:8-10,16-17`) do not constitute course storage or university enrollment; insights are generic model text (`:11-14`). No provider was contacted.

# `server/routers/verticalPackRouter.ts`

**READ: 81 lines, 2,483 bytes. Status REAL service delegation, output and availability UNVERIFIED.** Mounted `verticalPack` (`server/routers.ts:185,948`). Authenticated `generatePack` validates six named vertical IDs and platform/profile inputs, supplies the current user to `runVerticalPack` (`:22-49`); public list endpoints expose configured verticals and the active subset (`:55-80`). The comment promising all six artifacts (`:6-8`) depends on the still-to-be-fully-read service and config; the router itself does not prove complete saved artifacts or production operation. No DB/provider contacted.

# `server/routers/verticalWizard.ts`

**READ: 19 lines, 1,658 bytes. Status REAL AI-text suggestions and static templates.** Mounted `verticalWizard` (`server/routers.ts:227,1001`). It prompts for a strategy and competitor analysis and returns five hardcoded template names (`:6-16`); it neither fetches competitors nor implements or saves a vertical in this file. Output is unverified and no provider was contacted.

# `server/routers/videoEditorRouter.ts`

**READ: 24 lines, 1,688 bytes. Status REAL AI text, static presets; no video editing.** Mounted `videoEditor` (`server/routers.ts:228,1002`). Plans and caption suggestions are model completions, with transcripts truncated to 500 characters (`:6-15,17-22`); editing presets are fixed (`:16`). Generated timing markers are suggested text, not measured media timing, and there is no renderer or saved video in this file. No provider was contacted.

# `server/routers/videoLabAgentRouter.ts`

**READ: 22 lines, 1,690 bytes. Status intended DB queue with schema conflict; REAL script-text call.** Mounted `videoLabAgent` (`server/routers.ts:237,1005`). Jobs are filtered by current user (`:8-10`); creation attempts an insert using `type` and `input`, with no required `prompt` (`:13-15`, versus `drizzle/schema.ts:216-248`). The declared table has no `type` or `input` properties. Priority is accepted but unused. No worker dispatch appears in this file; script and advertised capabilities are text/list only (`:17-21`). Actual DB/provider behavior unverified and no DB/provider contacted.

# `server/routers/videoLabProRouter.ts`

**READ: 43 lines, 5,233 bytes. Status mixed: intended DB queue with schema conflict, REAL AI text, SIMULATED processing/transcription.** Mounted `videoLabPro` (`server/routers.ts:235,1007`). The list filters by user, but job creation uses absent `type`/`input` and omits required `prompt` (`:8-14`; `drizzle/schema.ts:216-248`); priority is unused. Highlight and beat-sync ask a model for plans based on a supplied URL, make unrelated timestamp IDs, swallow attempted insert errors, and report `processing` without rendering or starting a worker (`:21-32`). Hooks are generated text (`:34-38`); transcription returns empty transcript/segments (`:40-42`). Capability names and processing acknowledgements do not prove actual edits or transcription. No DB/provider contacted.

# `server/routers/videoLabRouter.ts`

**READ: 22 lines, 1,685 bytes. Status intended DB queue with schema conflict; REAL script-text call.** Mounted `videoLab` (`server/routers.ts:236,1004`). Current-user job listing and attempted creation appear at `:8-15`, but creation supplies absent `type`/`input` and omits required `prompt` (`drizzle/schema.ts:216-248`), and accepts unused priority. Script is an OpenAI text call and capabilities are a fixed list (`:17-21`); worker execution is not shown. Runtime and provider behavior unverified; none contacted.

# `server/routers/videoProcessing.ts`

**READ: 24 lines, 1,741 bytes. Status intended DB queue with schema conflict; REAL script-text call.** Mounted `videoProcessing` (`server/routers.ts:239,1008`). This is functionally the same small jobs/script facade as `videoLabRouter.ts`: the creation insert has nonexistent `type`/`input`, lacks required `prompt` (`:13-15`; `drizzle/schema.ts:216-248`), and ignores priority. It contains no video processing worker; script and capabilities are text/fixed list (`:17-21`). No DB/provider contacted.
