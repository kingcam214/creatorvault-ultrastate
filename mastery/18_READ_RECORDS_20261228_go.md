Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of a retained video timeline and interface primitives

# `client/src/components/videoeditor/Timeline.tsx` — 26,631 bytes, 543 lines

**READ. Status REAL local editor UI logic but apparently DEAD/retained: no import of this exact timeline was found in checked client pages or its component directory; runtime UNVERIFIED.** It normalizes supplied clips, tracks, local history, selection, zoom, snapping, split, drag and trim, calling optional parent callbacks (`:4-52,87-103,173-210,239-364,385-541`). It does not save or render output itself. Several material source defects exist: incoming edits with the same clip IDs do not sync because comparison checks only IDs (`:205-210`); `undo` and `redo` change only local history and do not call `onClipsChange` (`:122-128,244-245,396-397`); pointer movement calls `push` on every event despite the comment 'without pushing to history' (`:354-357`); and pointer count may reach 100 although capped history has only indexes 0–99 (`:106-120`). An isolated Node simulation of this exact sequential history-update logic with 100 pushes returned history length 100, pointer 100 and current `[]`; it did not mount React or modify media. Rapid batched updates can behave differently and are untested.

Time calculation measures from the track area's left edge (`:266-271`), while clips are placed after a 44-pixel track label (`:449-465`): at the default 80 pixels per second, the physical start of the first clip is 0.55 seconds after zero by that calculation. The ruler and clip locations therefore have different origins; a real browser test is still needed. Snapping recomputes trim values after clamping without reclamping (`:334-350`), and a right-edge snap can make a move start negative (`:324-333`); exact affected scenarios are not tested. No real project, server or browser used.

# `client/src/components/ui/hover-card.tsx` — 1,525 bytes, 42 lines

**READ. Status REAL reusable Radix presentation wrapper, actual mounting UNVERIFIED.** Exports root, trigger and portal-based content with alignment and style defaults (`:1-42`); referenced by `client/src/pages/ComponentShowcase.tsx`. It does not make network calls or persist anything. No specific error or contradiction found.

# `client/src/components/ui/toggle.tsx` — 1,563 bytes, 45 lines

**READ. Status REAL reusable Radix toggle styling, actual mounting UNVERIFIED.** Supplies `Toggle` and shared variant/size classes (`:1-45`); used by the toggle-group wrapper and ComponentShowcase. Pressed state and actions are delegated to Radix and the caller; no business operation or proof. No specific error or contradiction found.

# `client/src/components/ui/popover.tsx` — 1,629 bytes, 46 lines

**READ. Status REAL reusable Radix popover wrapper, actual mounting UNVERIFIED.** Exports root, trigger, anchor and portal-based aligned content (`:1-46`); referenced by ComponentShowcase. No business persistence or provider action. No specific error or contradiction found.

# `client/src/components/ui/scroll-area.tsx` — 1,637 bytes, 56 lines

**READ. Status REAL Radix scroll wrapper; runtime behavior UNVERIFIED.** Renders viewport, vertical default scrollbar, corner and an exported orientation-aware scrollbar (`:1-56`); consumers include `client/src/components/AIChatBox.tsx` and retained dashboards. No data operation or provider action. No specific error or contradiction found.

# `client/src/components/ui/tooltip.tsx` — 1,886 bytes, 59 lines

**READ. Status REAL Radix tooltip wrapper, runtime behavior UNVERIFIED.** Exports a zero-default-delay provider, root with its own provider, trigger and portal content with arrow (`:1-59`); App and the sidebar reference it. It is visual infrastructure, not evidence of any user workflow. No specific error or contradiction found.
