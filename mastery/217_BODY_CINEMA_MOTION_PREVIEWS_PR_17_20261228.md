Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-29 UTC | Purpose: Trace PR 17's actual preview assets, mapping, and proof limits

# PR 17: previews were added, not a creator render

[PR 17](https://github.com/kingcam214/creatorvault-ultrastate/pull/17), “ship motion previews and outcome showcase,” has head `708e19e56b4119e01c584334b76c18a6efbe8c37` and was merged 2026-08-06 18:55:15 UTC as `c37cd696046c5bb4b0722a4fa83b524eba9410a1`. Its complete body, build listing, reported test and scope-check output, all 17 file entries and full diff were opened; the issue-comment, review and inline-comment lists are empty. GitHub presents the videos as binary additions rather than textual diffs. Their bytes were read in memory for type, size and SHA-256 below, without extracting an archive or invoking a provider. This is a historical merged-code record, not proof of current deployment or user acceptance.

[`client/src/pages/VaultXDrop.tsx:101–114,432–459,505–510`](https://github.com/kingcam214/creatorvault-ultrastate/blob/708e19e56b4119e01c584334b76c18a6efbe8c37/client/src/pages/VaultXDrop.tsx#L101-L114) maps twelve preset IDs explicitly to preview files and embeds a pre-upload showcase. This fixes the previous PR 15 filename derivation: for example, its `body-butt-arch` ID would have generated a different filename from the specified `preview-arch.mp4`. PR 17 actually adds the named files; PRs 15 and 16 had referenced several that were absent from their tracked trees. The showcase uses static promotional previews, not a result generated from the viewer's own source. Although the review fallback added by PR 16 says it is simulated, PR 17's pre-upload showcase also uses aspirational copy about a finished drop and the viewer's footage; the asset's existence does not prove that such an output was produced for that viewer.

`scripts/scope-guard.js:79–93` adds the fifteen paths to the historical allowlist. The PR reports 38 focused tests and a successful build; its pasted scope check says `Changed files: []` even though the prose says it passed against exact staged assets. The displayed empty list does not independently prove the actual PR diff was checked. No provider call, real customer journey or real creator outcome was established by these records.

## Added binary files

Each is `video/mp4`; size is Git blob bytes at the PR head, SHA-256 is over the actual blob. All fifteen Git blob IDs match their corresponding paths at pinned main. None is an archive. This table is identity evidence, not a visual-quality or live-playback test.

| Path under `client/public/assets/` | Bytes | SHA-256 |
| --- | ---: | --- |
| `final-drop.mp4` | 1,006,025 | `e070eb10e33e1b585e31aafcba0fa09ae0b3b92e3e60162334ca8392704ca856` |
| `hero-transformation.mp4` | 985,231 | `bcd5613c8961f6912d003448ae632dc327df6bc43428b72adfef6b422a196406` |
| `intelligence-overlay.mp4` | 1,218,635 | `683bfb6a4a078b92b0ce173b90912d2b561fb39baf148498d7318cdff2d7149e` |
| `preview-abs.mp4` | 949,478 | `512782c197885d968ae48e610cb12aa6330c82327c508e86bf5e6878e31eb19b` |
| `preview-arch.mp4` | 2,734,787 | `523f666ca42c05b60ad8806ac230105140b41431ada5067ea1b3661611ea5ec4` |
| `preview-back.mp4` | 2,591,944 | `a9471fd1df71ae5a43e78dfffb6a766a23794b7e7c62bfa3ab5a09872b585adb` |
| `preview-curves-360.mp4` | 981,200 | `8e9d70f40ec3cde3ecf38bd1de784e70fa01024a20a946ec7d8153ad1866435e` |
| `preview-decollete.mp4` | 968,819 | `016ca89c0449f1af3b8f43ebbcc90ff327a2a724831f1a5acc5c4e716f52b1f0` |
| `preview-hips.mp4` | 1,056,851 | `eb912123484c3a8fa8ee893dcc039c86167a68b9547696ad6e58908928acc197` |
| `preview-legs.mp4` | 1,070,235 | `04725094cd1615dacedd393aa3f52128beec1b9bbfc26a8dacc4bcacb2299146` |
| `preview-lower-back.mp4` | 1,082,509 | `c71524f822206d7c29b2ec59fa7c10d35d061bf277336c27e6ab1f5a9d49f922` |
| `preview-mirror.mp4` | 950,804 | `e1837b111c6886119d0505d57414ba6f12dbf1e0c89d5f313ae5f46c1862d01c` |
| `preview-silhouette.mp4` | 985,836 | `ddc0a478f38f9bee80c53b150e60ffed04c367a045335a4c0060b58d0bd23109` |
| `preview-thigh.mp4` | 986,857 | `e72b4fde906751de8a5000b37b9d98f9c9b6726546e1b04b7210b1dffe38fe4b` |
| `preview-waist.mp4` | 976,281 | `8c54cca6dabc5d08d4b466b3d8f725026bc020113611b5f2669f24be3be615cc` |
