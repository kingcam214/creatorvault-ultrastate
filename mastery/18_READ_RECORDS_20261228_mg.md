Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full-read build entrypoints and empty marker records

# `dist.old/public/.gitkeep` — 0 bytes
**REAL tracked empty placeholder.** The entire file was opened and contains no lines or behavior. It preserves a historical build directory in Git; it does not prove that directory was served or is safe to delete. No file-specific contradiction is established.

# `dist.prev/public/.gitkeep` — 0 bytes
**REAL tracked empty placeholder.** The entire file was separately opened; it is byte-identical to the old-build placeholder above. It has no behavior and is not proof of a live directory or deletion safety. No file-specific contradiction is established.

# `public/vendor-l0sNRNKZ.js` — 1 byte
**REAL tracked empty build chunk; function UNVERIFIED.** Its full content is one newline (`:1`), so it contains no executable JavaScript. Its name alone does not prove it is loaded or needed; no error in a running app is established.

# `public/index.html` — 1,774 bytes
**UNVERIFIED tracked built entrypoint.** All 38 lines were opened. It provides the React root, references a module bundle, preload chunks and stylesheet at `/assets/`, and retains analytics build-time substitutions (`:20-35`). Under a static-root interpretation of this checked-in `public/` directory, none of its eight referenced `/assets/` paths exists at the corresponding tracked `public/assets/` location; the tree instead contains flattened root-level asset names. How a real server/build maps or generates these paths is unverified, so this is not proof of a live failure. Its analytics placeholders differ from the concrete historical analytics reference in `dist.prev/public/index.html:36-39`.

# `dist.prev/public/index.html` — 2,003 bytes
**UNVERIFIED historical build entrypoint.** All 42 lines were opened. It provides a React root, module/preload/stylesheet references, a `window.global` compatibility assignment and historical analytics script (`:20-39`). All nine referenced local `/assets/` files exist as tracked paths under `dist.prev/public/assets/` at the pinned commit. Their existence does not establish they are currently served or function end to end. This copy uses different hashed application/preload assets and analytics setup than `public/index.html:20-35`; no live runtime was checked.
