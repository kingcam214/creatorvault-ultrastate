Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Individual full reads of reusable UI controls and their limits

These are source-level React presentation components. Unless a caller is identified, reachability is unverified; none independently proves an end-to-end business operation. No browser was run. 'No error identified' means no specific source error or contradiction found in this review, not a claim of comprehensive correctness.

# `client/src/components/ui/tabs.tsx` — 1,963 bytes, 64 lines

**READ, REAL UI.** Radix root, list, trigger and content styles (`:1-64`); imported by ActivationWarRoomCommandCenter and many other pages. State/navigation are caller/Radix controlled; no provider or persistence. No error identified.

# `client/src/components/ui/accordion.tsx` — 2,048 bytes, 64 lines

**READ, REAL UI.** Radix root, item, chevron trigger and animated content (`:1-64`); referenced by ComponentShowcase. No business data or persistence. No error identified.

# `client/src/components/ui/card.tsx` — 1,997 bytes, 92 lines

**READ, REAL UI.** Styled card/header/title/description/action/content/footer divs (`:5-92`); used by many pages including AdminManualPayments and ActivationWarRoomCommandCenter. Labels or values supplied by callers are not independently verified. No error identified.

# `client/src/components/ui/slider.tsx` — 1,988 bytes, 61 lines

**READ, REAL UI.** Radix range/track and a thumb for every supplied value (`:6-57`); referenced by ComponentShowcase and VaultRemix. When neither value nor defaultValue is given, this wrapper creates two thumbs from `[min,max]` (`:14-20,50-55`), while it forwards undefined values to the root (`:25-30`); default integration behavior is untested and should not be assumed. No provider or persistence.

# `client/src/components/ui/resizable.tsx` — 2,023 bytes, 54 lines

**READ, REAL UI.** Wraps react-resizable-panels group/panel/handle and optional grip (`:1-54`); referenced by ComponentShowcase. No business operation or persistence. No error identified.

# `client/src/components/ui/button.tsx` — 2,422 bytes, 62 lines

**READ, REAL UI.** Shared button variants and sizes, Radix `Slot` when `asChild`, forwards caller props (`:7-62`); used throughout client including AIChatBox and payment admin pages. It performs no action without a caller handler. It does not explicitly set button `type` (`:40-58`), so native form default behavior is a caller consideration, not proof of an incident.

# `client/src/components/ui/button-group.tsx` — 2,220 bytes, 83 lines

**READ, REAL UI; no direct checked client alias imports found.** Defines horizontal/vertical styled button grouping, text and separator via Slot and shared Separator (`:1-83`). No storage or provider connection. No error identified.

# `client/src/components/ui/breadcrumb.tsx` — 2,371 bytes, 109 lines

**READ, REAL UI.** Styled nav, links, current page, separators and ellipsis with accessibility attributes (`:7-109`); referenced by ComponentShowcase. Actual paths come from callers, and this file does not confirm their destinations. No specific error identified.

# `client/src/components/ui/empty.tsx` — 2,406 bytes, 104 lines

**READ, REAL UI; no direct checked client alias imports found.** Presents caller-supplied empty-state title, description, content and optional icon (`:5-104`); no query is performed to establish that data is absent. `EmptyDescription` is typed with paragraph props but renders a `div` (`:71-80`), a semantic inconsistency, not a tested failure.

# `client/src/components/ui/toggle-group.tsx` — 1,936 bytes, 73 lines

**READ, REAL UI.** Wraps Radix toggle group/items and shares variant/size context with `ui/toggle.tsx` (`:3-73`); referenced by ComponentShowcase. Selection effects are caller-owned; no persistence or provider. No specific error identified.

# `client/src/components/ui/input.tsx` — 2,728 bytes, 70 lines

**READ, REAL UI.** Shared input delegates composition handling to `useComposition` and dialog context (`:1-50`), blocks the caller's Enter handler while composing or immediately afterward, and forwards props (`:52-66`); used widely including video-studio overlays and activation UI. No built-in storage or validation. Browser/IME behavior untested; no specific contradiction found.

# `client/src/components/ui/input-otp.tsx` — 2,253 bytes, 75 lines

**READ, REAL UI.** Wraps the input-otp library and displays slots, fake caret and separators (`:1-75`); referenced by ComponentShowcase. It does not create, send or verify a one-time code. No error identified.

# `client/src/components/ui/textarea.tsx` — 2,613 bytes, 67 lines

**READ, REAL UI.** Shared textarea uses the same composition/dialog helpers as Input; its caller Enter callback is suppressed during composition except for Shift+Enter (`:1-50`); used by AIChatBox and dashboards. Storage, validation and message sending belong to callers. IME behavior not tested; no specific contradiction found.

# `client/src/components/ui/table.tsx` — 2,859 bytes, 120 lines

**READ, REAL UI.** Forwards refs to styled semantic table, header, body, footer, row, cells and caption (`:5-120`); referenced by ComponentShowcase and KingUsers. It does not query or establish data accuracy. No specific error identified.

# `client/src/components/ui/pagination.tsx` — 2,726 bytes, 127 lines

**READ, REAL UI.** Builds navigation, page links, previous/next and ellipsis using button variants (`:11-127`); referenced by ComponentShowcase. It does not calculate pages or load records; caller provides links/state. No specific error identified.

# `client/src/components/ui/form.tsx` — 3,801 bytes, 168 lines

**READ, REAL UI with source guard defect; direct checked client alias imports not found.** Wraps react-hook-form controller/provider and builds field labels, descriptions and accessible error IDs (`:19-50,76-155`). `FormFieldContext` defaults to a truthy empty object (`:28-30`), so `if (!fieldContext)` at `:52-54` cannot detect a missing field provider as its message claims; it also uses the context name before that check (`:45-50`). Misuse behavior was not tested. It provides presentation/context, not backend validation or persistence.

# `client/src/components/ui/item.tsx` — 4,513 bytes, 193 lines

**READ, REAL UI; no direct checked client alias imports found.** Defines styled item groups, media, content, action, heading/footer and separator through Slot and shared Separator (`:1-193`). Supplied content and actions remain caller-controlled; no provider or persistence. No error identified.
