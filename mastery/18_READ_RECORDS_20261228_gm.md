Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of chat and shared client utilities

# `client/src/components/AIChatBox.tsx` — 10,901 bytes, 339 lines

**READ. Status REAL reusable presentation component; model connection and mounted visibility UNVERIFIED.** Parent supplies messages, loading state and `onSendMessage` (`:12-60,113-122`); input submission invokes that callback and clears text immediately (`:172-185`), while suggested prompts call it directly (`:213-224`). It hides system messages and renders assistant Markdown via Streamdown (`:129-130,267-275`); its only other source reference under `client/src` is the `ComponentShowcase.tsx` page, not proof of a reachable AI service. It does not call a model or persist conversations itself. The comment advertises auto-scroll to latest (`:63-69`), but the only shown `scrollToBottom` invocation is on submit, not on later incoming message changes (`:156-185`); async failure handling and draft restoration are the parent's responsibility. No runtime interaction tested.

# `client/src/components/DashboardLayoutSkeleton.tsx` — 1,628 bytes, 46 lines

**READ. Status REAL loading placeholder, live visibility UNVERIFIED.** Imports the shared skeleton UI and paints a sidebar, user circle and content blocks (`:1-46`); `DashboardLayout.tsx` references it. It has no data, provider, output or business action. No specific error or contradiction identified; the shapes are visual placeholders, not evidence of loaded data.

# `client/src/components/ManusDialog.tsx` — 2,482 bytes, 93 lines

**READ. Status DEAD/retained in current client source: no other `client/src` references by component name; authentication behavior UNVERIFIED.** A controlled-or-internal dialog delegates login to the parent's `onLogin`, supports closing callbacks and displays optional logo/title (`:12-56,58-89`); no login or network call is implemented here. Its displayed instruction to log in with Manus (`:76-88`) does not itself establish that CreatorVault's current login uses Manus or that this screen is mounted. No specific execution error identified.

# `shared/types.ts` — 158 bytes, 7 lines

**READ. Status REAL type-export barrel; consumers beyond the checked alias UNVERIFIED.** It re-exports database schema types from `drizzle/schema` and error utilities (`:1-7`), with no runtime data operation or provider call. No direct `@shared/types` references found in the checked `client/src`, `server`, and `shared` source paths; other import forms are not ruled out. No error or contradiction identified.

# `shared/const.ts` — 275 bytes, 5 lines

**READ. Status REAL shared constants; deployment behavior UNVERIFIED.** Defines the session-cookie name, one-year duration, HTTP timeout and unauthenticated/non-admin messages (`:1-5`); imported by client and server authentication/core paths including `server/_core/trpc.ts` and `client/src/main.tsx`. These values alone do not prove logout, token revocation or authorization. No source error or contradiction identified.

# `shared/_core/errors.ts` — 601 bytes, 19 lines

**READ. Status REAL HTTP error utility, actual handler behavior UNVERIFIED.** Defines `HttpError` with status and constructors for 400, 401, 403 and 404 (`:5-19`); error type is referenced by `server/_core/sdk.ts` and `server/routers/bodyCinemaCandidatePlayback.ts`. No database, provider or persistence. No source error or contradiction identified.
