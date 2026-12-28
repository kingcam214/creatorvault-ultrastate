Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full-file records for viral optimizer, auth, storage and client hooks

# Client tool and support records

## `client/src/pages/tools/ViralOptimizer.tsx` — 17,329 bytes, 301 lines

**Status: PLANNED feature in a REAL routed page.** `/tools/viral-optimizer` mounts it; `/viral-optimizer` instead redirects to Social Hub (`client/src/App.tsx:225,417,575`). It presents mode-specific input and old scorecard display, but the action button is unconditionally disabled and the handler only displays a rebuilding notice; history is explicitly empty, and `setResult` is never called (`:56-76,174-181,190-207,271-295`). Adult copy still claims a shadowban/compliance check is included (`:166-172`), inconsistent with the disabled action. An instantiated tRPC mutation hook does not itself run analysis. No real provider call or actual content was tested.

## `client/src/_core/hooks/useAuth.ts` — 2,796 bytes, 114 lines

**Status: REAL client authentication-state helper; logout and redirection limitations.** It calls `auth.me`, provides state/refresh/logout, clears query cache and invalidates after logout (`:11-59,109-113`), and optionally redirects unauthenticated users via `getLoginUrl` (`:12-15,82-107`). `auth.me` returns context user and logout clears the session cookie (`server/routers.ts:333-334,362-365`). The hook serializes the returned user object into browser localStorage (`:61-80`), not a proof that every field is appropriate for persistence. It does not clear the separately stored `authToken`: login writes it (`client/src/pages/Login.tsx:114-118`) and the common tRPC transport sends it (`client/src/main.tsx:62-69`). `main.tsx:33-41` treats a stored token longer than 20 characters as a reason not to redirect on unauthorized errors without validating expiry, so a stale token can suppress that automatic redirect. The reviewed tRPC context calls the SDK, which reads the cookie at `server/_core/context.ts:11-21` and `server/_core/sdk.ts:259-266`; the shown SDK path does not authenticate the bearer header. No inference that a logged-out session remains authorized is justified, and no browser or real account was tested.

## `client/src/lib/safeStorage.ts` — 1,203 bytes, 42 lines

**Status: REAL client storage fallback.** At import it probes localStorage, then sessionStorage, then process-memory Map (`:3-36`), and exposes get/set/remove (`:38-42`). Login and the shared tRPC client use it (`client/src/pages/Login.tsx:114-118`; `client/src/main.tsx:10,36-40,62-69`). The selected backend is fixed at module initialization and its later operations are not wrapped; a successful probe does not guarantee later writes work. Fallback memory does not persist across reloads. No storage behavior was exercised.

## `client/src/lib/trpc.ts` — 162 bytes, 4 lines

**Status: REAL type-bound client factory.** It exports a React tRPC helper typed to `AppRouter` (`:1-4`), used by the shared transport and UI; it does not authenticate or create network connections by itself. Casts and `@ts-ignore` in callers can bypass type coverage; this file proves no endpoint works.

## `client/src/const.ts` — 643 bytes, 17 lines

**Status: REAL browser OAuth URL builder.** It re-exports shared cookie/time constants and constructs a sign-in URL from `VITE_OAUTH_PORTAL_URL`, `VITE_APP_ID` and the current origin's callback (`:1-16`); `useAuth` and dashboard layout call it. If the OAuth portal setting is missing/invalid, constructing the URL may throw; the nonredirecting `useAuth` path deliberately avoids this call. Presence of a builder does not prove a configured portal or successful login.

## `client/src/hooks/useMobile.tsx` — 584 bytes, 21 lines

**Status: REAL presentation hook.** It listens to a 767px media query and returns whether window width is under 768px (`:3-20`); dashboard layout and sidebar use it. Before the effect runs it returns false, and it is a presentation choice, not mobile-capability proof. No tested rendering.

## `client/src/hooks/usePersistFn.ts` — 471 bytes, 20 lines

**Status: REAL stable callback hook.** A stable ref function invokes the latest provided callback (`:8-19`); `client/src/components/Map.tsx:80,137` uses it. It maintains call identity rather than persistence or remote state, and this file has no shown network or database operations.

## `client/src/contexts/GuidedModeContext.tsx` — 841 bytes, 37 lines

**Status: SIMULATED default provider.** It offers a fixed zero-of-six checklist and no-op open/start actions (`:3-30`); the provider import is commented in `client/src/App.tsx:233`. No progress is persisted or tour started here; the context's name and provider do not establish a working onboarding system. Actual unrelated tour implementations, if any, are not ruled out.
