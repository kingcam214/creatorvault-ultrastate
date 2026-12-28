Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full-file records for notification, form and styling primitives

# Shared client primitive records

## `client/src/hooks/use-toast.ts` — 640 bytes, 23 lines

**Status: REAL browser-alert fallback, not a real toast queue.** Each hook call initializes an array, but `toast` uses blocking browser `alert` and never calls `setToasts` (`:9-22`). `client/src/pages/tools/ViralOptimizer.tsx:19,58,71-76` imports this hook; the separate Sonner toaster mounted at `client/src/main.tsx:9,86` does not receive these hook alerts. The file itself says a proper production toast library would be needed. Browser behavior was not tested.

## `client/src/components/ui/sonner.tsx` — 880 bytes, 29 lines

**Status: REAL notification-container wrapper.** It obtains a theme from `next-themes` and forwards properties into Sonner with themed class names (`:1-29`); the app root mounts it (`client/src/main.tsx:9,86`). It does not itself turn the separate `use-toast` hook's native alerts into Sonner notifications.

## `client/src/components/ui/avatar.tsx` — 1,090 bytes, 51 lines

**Status: REAL visual wrappers.** It provides styled Radix avatar root, image and fallback with forwarded props (`:6-51`), using `cn`. A fallback is a display aid, not identity verification, media authorization or proof of an image's origin.

## `client/src/components/ui/badge.tsx` — 1,140 bytes, 36 lines

**Status: REAL visual wrapper.** It defines default, secondary, destructive and outline style variants and renders a div (`:6-36`). A badge conveying paid, verified or live status depends entirely on its caller's evidence.

## `client/src/components/ui/switch.tsx` — 1,168 bytes, 29 lines

**Status: REAL input primitive.** It wraps Radix switch root and thumb, forwards state/event props and applies visual states (`:6-29`). It does not persist a choice, enforce permissions or guarantee a connected backend.

## `client/src/components/ui/checkbox.tsx` — 1,218 bytes, 30 lines

**Status: REAL input primitive.** It wraps a Radix checkbox and check indicator with forwarded props (`:7-30`). The caller must define any consent meaning, validation or storage; clicking this primitive does not independently establish consent.

## `client/src/components/ui/radio-group.tsx` — 1,459 bytes, 43 lines

**Status: REAL input primitives.** It exports Radix radio group and item wrappers with styled indicator and forwarded props (`:7-43`). Selection and persistence are caller responsibilities; no payment or authorization logic is present.

## `client/src/lib/utils.ts` — 169 bytes, 6 lines

**Status: REAL styling utility.** `cn` combines conditional class strings with `clsx` and `tailwind-merge` (`:1-6`), and is imported by many UI wrappers. It does not validate application data or interact with providers.

## `client/src/components/ui/alert.tsx` — 1,622 bytes, 66 lines

**Status: REAL presentation primitives.** It provides alert, title and description wrappers with default/destructive styling and an alert role (`:6-66`); it does not detect failures or send notifications. Any evidence behind an alert's text comes from its caller.
