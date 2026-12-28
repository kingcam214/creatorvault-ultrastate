Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of the chart and menu UI components

All five are presentation wrappers; runtime and actual callers are UNVERIFIED beyond the specific checked imports. No browser or provider was used. No specific error found means no definite source error or contradiction found in this limited review.

# `client/src/components/ui/chart.tsx` — 10,113 bytes, 355 lines

**READ, REAL UI; no direct checked client alias import found.** Supplies Recharts responsive container, context, themed CSS, tooltip and legend (`:9-101,103-307`). Data and configuration come from callers, so a chart is not independent evidence that underlying figures are correct. The default tooltip uses `item.value &&` (`:235-239`): numeric zero skips the formatted span, but React renders the bare `0`, rather than omitting it. An isolated server-rendered React expression gave `<div>0</div>` for zero and a formatted span for one; this did not mount the actual tooltip or test a browser. A custom formatter can differ. Chart IDs, keys and colors are interpolated into `dangerouslySetInnerHTML` (`:47-48,70-99`); whether untrusted inputs can reach them is not established, so this is a boundary to trace rather than a proven injection.

# `client/src/components/ui/context-menu.tsx` — 8,284 bytes, 250 lines

**READ, REAL UI.** Radix right-click menu trigger, content, grouped, checked/radio, submenu and shortcut components (`:1-250`); referenced by ComponentShowcase. Actions/authorization belong to callers; no DB or provider. No specific error found.

# `client/src/components/ui/dropdown-menu.tsx` — 8,434 bytes, 255 lines

**READ, REAL UI.** Radix dropdown with portal, labels, item states, checked/radio and submenus (`:1-255`); referenced by ComponentShowcase. Menu appearance does not execute or verify an underlying business operation. No specific error found.

# `client/src/components/ui/menubar.tsx` — 8,405 bytes, 274 lines

**READ, REAL UI.** Themed Radix menu bar, triggers, content, item/radio/checkbox and nested menu primitives (`:1-274`); referenced by ComponentShowcase. Caller owns navigation and effects. No DB/provider call or specific error found.

# `client/src/components/ui/navigation-menu.tsx` — 6,680 bytes, 168 lines

**READ, REAL UI; no direct checked client alias import found.** Radix navigation root/list/items, optional viewport, trigger, content, link and indicator (`:8-168`). Link targets are caller-supplied, not proof of valid routes. No provider or persistence and no specific error found.
