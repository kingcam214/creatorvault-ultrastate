Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Individual records for VaultX truth, creator profile, media vault and age-gate surfaces

## `client/src/pages/VaultXDistribution.tsx` — 1,786 bytes

**Status: PLANNED/closed static screen.** Routed at `App.tsx:695`; it has no social connection, upload, scheduling or send action (`:3-16`) and links to Social Hub. Its sweeping claim that no creator-owned media can leave through an unproven path (`:9-12`) is not established platform-wide by this page; other source services include direct posting. Nothing was posted.

## `client/src/pages/VaultXOnboarding.tsx` — 1,728 bytes

**Status: PLANNED/closed static screen.** Routed at `App.tsx:680`; describes its money path as not ready and links to studio (`:3-15`), without accepting prices, channels or payments. It does not establish the state of other routes or any real creator.

## `client/src/pages/VaultXTruthLibrary.tsx` — 14,642 bytes

**Status: REAL API-backed evidence display, factual correctness UNVERIFIED.** Mounted at `App.tsx:696`; validates a positive numeric job ID and queries governed job/events and related source evidence (`:35-47`). The job and event endpoints enforce ownership or owner role (`server/routers/governedPolloRouter.ts:94-97,460-471`). It shows stored state, evidence, plan, costs and decisions (`:75-139`), but its package lengths and suggested $15/$25 prices are hardcoded when a direction exists (`:123-133`), not proof those deliverables exist or were sold. It labels any truthy `job.artifactUrl` an 'Accepted output' without independently checking `job.state === 'accepted'` (`:142`); whether the backend guarantees that relationship is unverified. Events/evidence failures may display 'No additional decisions' or 'No source-analysis record' instead of a specific failure (`:91,139`). No stored record or output was accessed.

## `client/src/components/vaultx/VaultXBrand.tsx` — 6,123 bytes

**Status: REAL presentation components.** Defines the VaultX logo, page shell, step indicators and linked or disabled action cards (`:4-134`). A step displays as done merely because `done` is true or its index precedes the passed active index (`:73-86`); the component cannot prove those actions occurred. This is UI rendering, not a payment or workflow engine.

## `client/src/components/AgeGate.tsx` — 3,807 bytes

**Status: REAL client self-attestation overlay, not identity verification.** Mounted globally at `App.tsx:743`; it reads a browser cookie and clicking Enter writes a 30-day cookie (`:4-22`), displaying an 18+ assertion (`:63-106`). It does not ask for date of birth, verify identity or independently enforce API/media access; a client-controlled cookie is not strong age verification. Server-side protections, legal sufficiency and deployment were not reviewed through this component.

## `client/src/pages/PublicCreatorLanding.tsx` — 3,898 bytes

**Status: REAL profile-read UI; sale functionality PLANNED.** `App.tsx:703` routes `/creator/:handle` here; it queries profile by the normalized handle (`:5-8`) and displays name/avatar/bio or a closed/unavailable message (`:10-44`). No offer, price or checkout is implemented. Query failure is grouped with a missing profile (`:14-21`), so the 'no verified public creator record' explanation may instead reflect a failed request. Other public creator paths are separate.

## `client/src/pages/CreatorProfilePage.tsx` — 23,479 bytes

**Status: REAL profile/data presentation, sales PLANNED.** `App.tsx:646` mounts this page at `/creator/profile-page`, while the component also asks for `/profile/:username` and otherwise falls back to the signed-in account (`:193-212`); `/profile/:username` is actually routed to `PublicProfile` (`App.tsx:582`). It queries profile/posts/marketplace and seller stats (`:210-226`), shows selected content and money fields, and marks listings and courses not for sale (`:121-189,332-338,379-495`). In stream cards, the play icon is over an image with no playback handler (`:416-424`); heart and comment buttons have no handlers (`:435-441`). Failure and absence are frequently rendered alike. Monetization gauge uses profile flags and counts (`:61-71`), not proof of actual payment-to-payout completion.

## `client/src/pages/MediaHubPage.tsx` — 17,119 bytes

**Status: REAL media-list UI; data provenance and playback UNVERIFIED.** Routed at `App.tsx:658`; `mediaAssets.list` supplies up to 120 items for filtering, previewing and selection (`:81-126,163-213`), with links to creation rooms (`:236-243`). Unknown duration displays 'Ready now' (`:39-45`) and unknown/invalid date displays 'Owned by you' (`:53-57`), neither establishing readiness or ownership. Its error state says nothing changed or was lost (`:169-174`), which a failed read alone cannot prove. No media or server was contacted.

## `client/src/pages/king/MediaVault.tsx` — 7,974 bytes

**Status: UNVERIFIED retained owner-vault UI.** Imported at `App.tsx:333` but `/king/media-vault` actually mounts `KingCamVault` at `App.tsx:721`. This component uses optional `kingcamImport` hooks and falls back to empty data and a no-op mutation when missing (`:16-23`); a file chooser reads selected media into browser data URLs and invokes the mutation (`:52-53`). No-op fallback and empty view cannot establish an upload occurred. Huge base64 files could also burden browser memory; actual limits and reachability are untested.
