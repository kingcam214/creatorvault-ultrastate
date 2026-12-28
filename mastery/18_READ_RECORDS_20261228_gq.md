Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Individual full reads of dialog, selection and form UI primitives

These files are React presentation wrappers, not independent evidence of a completed creator workflow. Browser behavior is UNVERIFIED; no browser or provider was used. 'No specific error found' is limited to this source review.

# `client/src/components/ui/alert-dialog.tsx` — 3,866 bytes, 155 lines

**READ, REAL UI.** Wraps Radix alert root, trigger, overlay/portal, content and styled confirm/cancel buttons (`:7-155`); imported by `client/src/pages/PlatformConnections.tsx`. A displayed confirmation does not establish an authorized external action or server state. No specific error found.

# `client/src/components/ui/dialog.tsx` — 6,024 bytes, 209 lines

**READ, REAL UI.** Radix dialog and portal, overlay, close/title/description plus composition context to avoid Escape closing while IME composition is active (`:6-53,92-145`); shared Input, Textarea, ManusDialog and AdminManualPayments import it. Composition-ended timer is cleared when restarted (`:36-43`) but no unmount cleanup is shown; user-visible impact is untested. It does not perform the actions represented in a dialog.

# `client/src/components/ui/sheet.tsx` — 4,107 bytes, 139 lines

**READ, REAL UI.** A Radix dialog sheet with directional positioning, overlay, close and title/description (`:9-139`); imported by sidebar and ComponentShowcase. No data or provider operations. No specific error found.

# `client/src/components/ui/drawer.tsx` — 4,255 bytes, 133 lines

**READ, REAL UI.** Vaul root, directional content, overlay, header and footer (`:1-133`); referenced by ComponentShowcase. It provides presentation only; no saved output. No specific error found.

# `client/src/components/ui/command.tsx` — 4,838 bytes, 184 lines

**READ, REAL UI.** cmdk command palette, search input, list/group/item and a Dialog-based shell (`:3-59,63-184`); referenced by ComponentShowcase. Commands and effects are supplied by callers; no provider. No specific error found.

# `client/src/components/ui/select.tsx` — 6,297 bytes, 185 lines

**READ, REAL UI.** Radix select with trigger, popper/portal, scroll controls, option indicator, group and label (`:7-185`); used by many pages, including ContentScheduler. Its selected value does not itself persist or validate a business decision. No specific error found.

# `client/src/components/ui/calendar.tsx` — 7,663 bytes, 211 lines

**READ, REAL UI.** Wraps react-day-picker with themed month, range and day buttons, optional caller overrides, and focused-day ref (`:12-24,27-169,173-209`); imported by ContentScheduler and ComponentShowcase. It selects/displays dates only; no scheduling or sending is performed here. No specific error found.

# `client/src/components/ui/carousel.tsx` — 5,603 bytes, 239 lines

**READ, REAL UI.** Wraps Embla, exposes scroll state and previous/next controls, handles keyboard arrows and horizontal/vertical layouts (`:43-129,133-239`); referenced by ComponentShowcase. Effect subscribes to both `reInit` and `select` but removes only `select` on cleanup (`:94-103`), a potential leftover listener whose impact is untested. No persistence/provider.

# `client/src/components/ui/input-group.tsx` — 5,066 bytes, 168 lines

**READ, REAL UI; no direct checked client alias import found.** Composes shared Input, Textarea, Button and aligned addons (`:1-35,58-78,98-168`); no save or validation. Addon click focuses only an `input` (`:69-74`), even though the group exports a textarea control (`:145-158`); clicking the addon of a textarea-only group will not focus that textarea, unless a caller overrides behavior. Runtime untested.

# `client/src/components/ui/field.tsx` — 6,057 bytes, 242 lines

**READ, REAL UI; no direct checked client alias import found.** Styles fieldsets, group orientation, labels, descriptions, separators and an alert listing supplied validation messages (`:8-242`), composing shared Label and Separator. Validation and persistence happen elsewhere; no specific error found.
