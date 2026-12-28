Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Generated: 2026-12-28 UTC | Purpose: Check selected repository claims and provide source-level spot-check anchors

# Claims versus evidence

**FACT:** The Constitution states a creator outcome is Proven only after a real creator-owned source completes the intended live journey and the result is saved, watched and accepted (`CREATORVAULT_EXECUTION_CONSTITUTION.md:14-18`). No such acceptance evidence was independently checked in this task. These selected checks are not an inventory of every claim in the repository.

| Claim | Assessment | Source evidence |
|---|---|---|
| DayShift Doctor marked `REAL` | **PARTIAL / source label overstated:** the registry applies that label, but its inspected service uses fixed club presets and projections. Actual operations are unknown. | `server/services/proofGate.ts:26-30`; `server/services/dayShiftDoctor.ts:152-204,210-231` |
| GSOE application success message means an application was submitted | **FALSE as source proof:** the handler displays success and logs data while integration is a TODO; the public entry is redirected. | `client/src/pages/greatest-show/CreatorApplication.tsx:74-77`; `client/src/App.tsx:551` |
| Trailer Studio's save action proves a rendered trailer | **FALSE as source proof:** the page saves a direction; inspected legacy render paths are held. | `client/src/pages/TrailerStudio.tsx:392-469`; `server/routers/trailerRouter.ts:203-230,250-375` |
| Marketplace is open for sales | **NOT ESTABLISHED:** pinned landing explicitly says the sale room is not open. Other backend code does not prove a customer can complete a sale. | `client/src/pages/Marketplace.tsx:11-16`; `server/routers/marketplace.ts:305-374` |
| A green historical release establishes today's live version | **FALSE as present-tense proof:** GitHub run `51494117610` is historical; no current live request was made. |

**UNKNOWN:** The requested check of every completion or live claim in all documents was not performed. Search inventories and selected examples cannot prove no other errors or misleading claims exist. A source-level code fact below does not establish runtime success.

## Atomic source claims used for the self-check

- **FACT `C01`:** Subscription page says fan access is not open (`client/src/pages/FanSubscribe.tsx:8`).
- **FACT `C02`:** Marketplace page says its sale room is not open (`client/src/pages/Marketplace.tsx:12`).
- **FACT `C03`:** Greatest Show application handler contains a tRPC TODO (`client/src/pages/greatest-show/CreatorApplication.tsx:75`).
- **FACT `C04`:** Greatest Show application handler displays a success toast (`client/src/pages/greatest-show/CreatorApplication.tsx:76`).
- **FACT `C05`:** Greatest Show subscription handler contains a Stripe TODO (`client/src/pages/greatest-show/FanSubscription.tsx:96`).
- **FACT `C06`:** Greatest Show subscription source explicitly says Stripe redirect is simulated (`client/src/pages/greatest-show/FanSubscription.tsx:100`).
- **FACT `C07`:** Subscription checkout return uses subscription-success (`server/routers/stripeCheckout.ts:131`).
- **FACT `C08`:** Payout computation subtracts Stripe fee from gross (`server/services/stripeCreatorPayouts.ts:29`).
- **FACT `C09`:** Payout computation assigns 85 percent of net to creator (`server/services/stripeCreatorPayouts.ts:30`).
- **FACT `C10`:** Dominican commission calculator includes 70 percent creator (`server/services/recruiterCommissions.ts:28`).
- **FACT `C11`:** Dominican commission calculator includes 25 percent platform (`server/services/recruiterCommissions.ts:29`).
- **FACT `C12`:** Dominican commission calculator includes 2 percent recruiter (`server/services/recruiterCommissions.ts:30`).
- **FACT `C13`:** Dominican commission calculator includes 3 percent ambassador (`server/services/recruiterCommissions.ts:31`).
- **FACT `C14`:** Dominican commission calculator optionally includes 5 percent Emma (`server/services/recruiterCommissions.ts:32`).
- **FACT `C15`:** Dominican sector UI contains an 85 percent literal (`client/src/pages/DominicanSector.tsx:191`).
- **FACT `C16`:** VaultX discovery is declared a public procedure (`server/routers/vaultxRouter.ts:3269`).
- **FACT `C17`:** VaultX discovery subquery selects uncensored URL (`server/routers/vaultxRouter.ts:3293`).
- **FACT `C18`:** VaultX protected feed nulls uncensored URL without access (`server/routers/vaultxRouter.ts:3157`).
- **FACT `C19`:** Direct agent execution has a precondition failure (`server/routers/challengeAutomationRouter.ts:1515`).
- **FACT `C20`:** Swarm engine has a fixed ping responder (`server/swarmEngineRouter.ts:4`).
- **FACT `C21`:** App includes the global AgeGate component (`client/src/App.tsx:743`).
- **FACT `C22`:** Greatest Show application route redirects to home (`client/src/App.tsx:551`).
- **FACT `C23`:** Greatest Show subscription route redirects to home (`client/src/App.tsx:552`).
- **FACT `C24`:** Greatest Show landing route redirects to creators (`client/src/App.tsx:534`).
- **FACT `C25`:** Presentation builder route redirects to content (`client/src/App.tsx:459`).
- **FACT `C26`:** Body Cinema canonical route mounts VaultXDrop (`client/src/App.tsx:682`).
- **FACT `C27`:** Trailer Maker route mounts TrailerStudio (`client/src/App.tsx:692`).
- **FACT `C28`:** Marketplace route mounts Marketplace (`client/src/App.tsx:390`).
- **FACT `C29`:** University route mounts University (`client/src/App.tsx:395`).
- **FACT `C30`:** The adult sales bot route redirects to dashboard (`client/src/App.tsx:419`).
- **FACT `C31`:** KingCam clone command route mounts KingCamClone (`client/src/App.tsx:558`).
- **FACT `C32`:** The later duplicate KingCam route redirects elsewhere (`client/src/App.tsx:716`).
