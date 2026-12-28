Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Individual records for four fully opened cinematic backup copies

Each file below was individually opened in full from the pinned Git tree and compared byte-for-byte with its already fully read reference in [the preceding records](./18_READ_RECORDS_20261228_la.md). Matching bytes share the same source-line interpretation, not a claim of deployment.

# `backups/cinematic_os_20260508_095651/client/src/pages/LaunchTrailerStudio.tsx` — 20,861 bytes
**UNVERIFIED historical UI.** Identical to the 095529 page. It selects media and asks the media-assets router for a project and blueprint (`:29-63,137-193`); it explicitly warns no finished render is claimed without a job and `output_url` (`:144-147`). The page and a project record do not prove rendering or viewing. Its historical date does not establish that this copy was deployed.

# `backups/cinematic_os_build_20260508_095909/client/src/pages/LaunchTrailerStudio.tsx` — 20,861 bytes
**UNVERIFIED historical build-backup UI.** Identical to the 095529 page. It connects media selection to project/blueprint creation (`:29-63,137-193`) but says no finished render exists until a job produces `output_url` (`:144-147`); a project success message is not video proof. Whether the saved build or any output was used is unverified.

# `backups/cinematic_os_20260508_095651/server/routers/mediaAssets.ts` — 17,457 bytes
**UNVERIFIED historical router.** Identical to the 095529 router. It lists owned ready assets (`:237-308`), validates every requested asset belongs to the caller and is ready, preserves order (`:341-389`), and saves a planned blueprint/project (`:391-439`). It reports `not_rendered` (`:225-232,432-440`); unlike the older historical draft router, it rejects partial ownership matches. Production selection, database state and actual output are unverified.

# `backups/cinematic_os_build_20260508_095909/server/routers/mediaAssets.ts` — 17,457 bytes
**UNVERIFIED historical build-backup router.** Identical to the 095529 router. It links user-owned ready assets to a saved ordered trailer blueprint (`:237-308,341-439`) and explicitly reports `not_rendered` (`:225-232,432-440`). The stricter all-assets check differs from the older saved router's at-least-one check; no deployed-version or real rendering claim follows.
