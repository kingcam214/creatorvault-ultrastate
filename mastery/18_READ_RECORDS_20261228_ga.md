Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full-file records for onboarding placeholders and basic UI primitives

# Onboarding, placeholder and UI records

## `client/src/components/TourEngine.tsx` — 115 bytes, 7 lines

**Status: SIMULATED.** The exported component always returns null (`:3-7`). It displays no tour regardless of props; no current caller was identified in the inspected client search. This is not evidence that any separate guided tour works.

## `client/src/hooks/useTourEngine.tsx` — 294 bytes, 13 lines

**Status: SIMULATED.** Every call yields a closed tour, empty steps and no-op open, close, complete and skip functions (`:1-10`). No current client caller was identified. The similarly named context also supplies no-op actions; a hook name alone does not provide onboarding.

## `client/src/components/StartTourButton.tsx` — 815 bytes, 26 lines

**Status: REAL generic button, tour action UNVERIFIED.** It formats a button, records optional tour ID in a data attribute and forwards supplied button properties (`:3-22`). There is no default click handler or engine invocation; it can only do what a caller supplies. No current client caller was identified.

## `client/src/components/GettingStartedChecklist.tsx` — 263 bytes, 8 lines

**Status: SIMULATED restoration placeholder.** It renders literal placeholder text (`:3-5`), with no checklist or completion persistence. `App.tsx:234` imports it, but an import alone does not establish a mounted checklist or functional onboarding.

## `client/src/components/KingCamTourWidget.tsx` — 254 bytes, 8 lines

**Status: SIMULATED restoration placeholder.** It returns literal placeholder text (`:3-5`), not a voice or interactive tour. `client/src/pages/AIEmpireDashboard.tsx:3,36` imports and attempts to render it, but the page's active route and actual display were not verified here. The caller passes a `compact` prop while the placeholder declares none; configured type-check behavior was not separately rerun for this finding.

## `client/src/components/EmmaDilemmaCasePanel.tsx` — 263 bytes, 8 lines

**Status: SIMULATED restoration placeholder.** It displays placeholder text only (`:3-5`); `client/src/pages/KingCamCommandCenter.tsx:31,966` imports and renders it. That does not show a real case, and this record alone does not establish whether its parent route is mounted.

## `client/src/components/DebugOverlay.tsx` — 230 bytes, 8 lines

**Status: SIMULATED restoration placeholder.** It returns placeholder text rather than diagnostics (`:3-5`). `client/src/App.tsx:4` imports it; that alone does not prove it is displayed or that it performs monitoring.

## `client/src/App.test-minimal.tsx` — 87 bytes, 3 lines

**Status: SIMULATED diagnostic component.** It renders a React hello-world message (`:1-3`) with no assertions, backend, application features or actual test harness. Do not interpret its filename as a passing application test. The normal entry imports `./App` (`client/src/main.tsx:7`).

## `client/src/components/ui/skeleton.tsx` — 279 bytes, 13 lines

**Status: REAL visual primitive.** The exported Skeleton is a pulsing styled div with forwarded props (`:3-13`) using `cn`; it represents a loading placeholder, not data loading or completion evidence.

## `client/src/components/ui/spinner.tsx` — 335 bytes, 16 lines

**Status: REAL visual primitive.** It wraps a rotating Lucide icon with status role, loading label and forwarded props (`:1-16`); rendering it does not track any job or prove progress.

## `client/src/components/ui/aspect-ratio.tsx` — 269 bytes, 9 lines

**Status: REAL layout primitive.** It forwards props to the Radix aspect-ratio root (`:1-9`); it controls display geometry, not image or video processing.

## `client/src/components/ui/kbd.tsx` — 866 bytes, 28 lines

**Status: REAL presentation primitives.** `Kbd` and `KbdGroup` render styled keyboard markup (`:3-28`) via `cn`, not keyboard shortcuts. The group is typed as div props but renders a `kbd` element (`:18-24`); actual effect is untested.

## `client/src/components/ui/label.tsx` — 602 bytes, 22 lines

**Status: REAL form-label wrapper.** It forwards props to Radix Label and merges disabled styles (`:1-22`); accessibility association depends on the caller's props, not this wrapper alone.

## `client/src/components/ui/separator.tsx` — 690 bytes, 26 lines

**Status: REAL visual primitive.** It defaults to horizontal and decorative, forwards other props to the Radix separator and styles both orientations (`:6-26`). It has no persistence or business logic.

## `client/src/components/ui/progress.tsx` — 731 bytes, 29 lines

**Status: REAL visual primitive with a source-level accessibility/semantics mismatch.** It consumes `value` for an indicator transform but does not pass that value into the Radix root (`:6-24`). The root therefore does not receive the caller's numeric state through this component, even when the visual bar moves. The transform assumes a 0–100 scale rather than calculating from any forwarded `max`. Callers include `client/src/pages/DailyRevenueEngineCommandCenter.tsx:8,97` and `UnifiedContentPublisher.tsx:35,285,767`; no live accessibility test was performed.

## `client/src/components/ui/collapsible.tsx` — 791 bytes, 31 lines

**Status: REAL interaction wrappers.** It exports root, trigger and content wrappers over corresponding Radix components with data slots and forwarded props (`:1-31`); it does not save collapse state or supply business rules by itself.
