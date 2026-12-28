Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of client entry and bundled font provenance and licenses

# `client/index.html` — 705 bytes

**REAL Vite HTML entrypoint; deployed version UNVERIFIED.** It includes the historical routine-release proof meta tag (`:5`), mobile viewport (`:6-9`), local visual-DNA font stylesheet (`:12`), root element and module entry `client/src/main.tsx` (`:16-21`). A meta tag or source entrypoint alone does not prove it was deployed or visually rendered. No execution error asserted.

# `client/public/fonts/bebasneue-OFL.txt` — 4,336 bytes

**REAL Bebas Neue font-license text.** It credits the font copyright holder (`:1-3`) and contains the SIL Open Font License 1.1 conditions, including no standalone sale, preserving notices, reserved-name restrictions and no warranty (`:47-93`). Connects to the font manifest and visual-DNA typography; reading the text is not legal advice or a license-compliance audit. No file-specific error or contradiction asserted.

# `client/public/fonts/dmsans-OFL.txt` — 4,388 bytes

**REAL DM Sans font-license text.** It credits the DM Sans authors (`:1-3`) and sets out the same OFL 1.1 use, notice, reserved-name and redistribution conditions and disclaimer (`:47-93`). Connects to the font manifest and local typography; actual distribution compliance was not tested. No file-specific error or contradiction asserted.

# `client/public/fonts/spacemono-OFL.txt` — 4,391 bytes

**REAL Space Mono font-license text.** It credits the Space Mono authors (`:1-3`) and carries OFL 1.1 conditions and disclaimer (`:47-93`). Connects to the font manifest and local typography; actual distribution compliance was not tested. No file-specific error or contradiction asserted.

# `client/public/fonts/font-source-manifest.json` — 2,703 bytes

**REAL source-provenance manifest, delivery UNVERIFIED.** It lists ten font asset paths with source references and SHA-256 values (`:1-53`) and identifies SIL OFL 1.1 with retained family licenses (`:55`). The manifest is a set of stated hashes, not evidence that a browser loaded the files or that each listed digest was independently compared in this read; related binary fonts were separately inspected in the client asset records. No execution error asserted.
