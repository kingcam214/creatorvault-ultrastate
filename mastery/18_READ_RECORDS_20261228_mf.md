Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full-read historical build release markers and trailer provenance records

# `dist.old/release.json` — 559 bytes
**UNVERIFIED historical release metadata.** All 14 lines were opened. It labels a June 8 VaultX production build with commit `a172bace91ff39db2fc6cc77c9f146107c4b07aa`, a money-loop task and an acceptance description (`:2-13`). The description is a claim of intended acceptance, not a record that a real payment, delivery or payout was accepted. This saved file does not establish current production state.

# `dist.prev/release.json` — 206 bytes
**UNVERIFIED historical release metadata.** All six lines were opened. It identifies commit `f0410adefe7e462da9133d7d25b76b3fe298bae0`, a June 18 timestamp and a manual VPS deploy source (`:2-5`). It is byte-identical to `dist.prev/public/release.json` but differs from `dist.prev/__release` (`:1`); these may be from different write times and neither proves what is deployed now.

# `dist.prev/public/release.json` — 206 bytes
**UNVERIFIED historical public-build metadata.** All six lines were separately opened and are byte-identical to `dist.prev/release.json`. It claims the same June 18 commit and manual deployment (`:2-5`). Its difference from `dist.prev/__release:1` is a saved-marker inconsistency, not proof of a current failure.

# `dist.prev/__release` — 142 bytes
**UNVERIFIED saved release marker.** Its entire single line gives commit `f20a0214408aa7619786786dbc200bf6fc5a9683` and a June 18 manual money-loop source. The adjacent two release JSON files instead give `f0410adefe7e462da9133d7d25b76b3fe298bae0`; this shows differing checked-in markers, not a live endpoint response or the reason for the difference.

# `public/release.json` — 442 bytes
**UNVERIFIED historical public metadata.** All 14 lines were opened. It labels commit `38e3621382d6efe9781dca3adbabbf9c14ef04be` as a June 20 manual production deployment (`:2-13`). The saved metadata alone cannot establish current deployment or complete customer journeys.

# `dist.prev/public/uploads/vaultx/homepage-trailer/platform_native_pollo_kling3_2026-06-09T12-46-40-227Z.json` — 1,008 bytes
**UNVERIFIED historical media provenance claim.** All 15 lines were opened. It says a June 9 generation used the `generateKingCamVideo` → `polloGenerate` service path and a Pollo model, and names timestamped and latest output paths (`:2-13`). The JSON is a claim, not independent provider, generation, permission, playback or acceptance proof. No link was followed.

# `dist.prev/public/uploads/vaultx/homepage-trailer/platform_native_pollo_kling3_latest.json` — 1,008 bytes
**UNVERIFIED historical media provenance claim.** All 15 lines were separately opened; bytes are identical to the timestamped JSON immediately above. Its service-path, model, output-path and `ok` claims (`:2-13`) do not by themselves verify an actual generated video or current availability. No link was followed.

# `dist.old/public/uploads/vaultx/homepage-trailer/vaultx_homepage_kingcam_trailer_provenance.json` — 1,194 bytes
**UNVERIFIED historical trailer provenance claim.** All 25 lines were opened. The June 9 early version names an 18-second 1920×1080 MP4 and poster, three local source assets and a cut sheet (`:2-22`). It says a commercial reference was not embedded and describes a low-rumble bed (`:24`). These assertions do not independently establish footage rights, output playback or owner acceptance; the later provenance describes a changed lead shot.

# `dist.prev/public/uploads/vaultx/homepage-trailer/vaultx_homepage_kingcam_trailer_provenance.json` — 1,801 bytes
**UNVERIFIED historical trailer provenance claim.** All 34 lines were opened. The later June 9 version names the same output path and dimensions but claims a Pollo/Kling-generated lead via the KingCam service plus clone and hero source assets (`:2-22`), and revises the cut sheet (`:24-33`). This differs from the earlier version, which describes a source-footage-only opening; neither JSON independently proves the rendered output or current deployment. The named media identity was recorded separately ([media record](./18_READ_RECORDS_20261228_kq.md)); no provider was contacted.
