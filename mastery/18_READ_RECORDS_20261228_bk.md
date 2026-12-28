Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Intelligence, compliance, design and economic-protection router reads

# `server/routers/competitorIntelRouter.ts`

**READ: 44 lines, 1,566 bytes. Status REAL AI-text request wiring; competitor intelligence UNVERIFIED.** Mounted as `competitorIntel` (`server/routers.ts:117,885`). It asks a model to estimate a named competitor's audience/strategy and identify market gaps (`:8-43`); no competitor data is fetched here. Guessed demographics, weaknesses and pricing are not verified observations. No provider called.

# `server/routers/complianceRouter.ts`

**READ: 47 lines, 1,858 bytes. Status REAL delegation to an uninspected compliance service; actual age/consent evidence UNVERIFIED.** Mounted as `compliance` (`server/routers.ts:230,996`). Signed-in calls ask eligibility/report, one-shot confirmation, consent record and user audit history (`:9-45`). The consent request passes fixed client metadata including `0.0.0.0` and `server` (`:25-38`), not a captured request IP/device; the one-shot comment describes recording age and all consents (`:19-22`). Storage, actual verification and any other guard must be assessed in `complianceVault`; nothing was run.

# `server/routers/contentProtection.ts`

**READ: 8 lines, 969 bytes. Status SIMULATED, direct central mount absent.** Central router has its import commented out as a stub (`server/routers.ts:296`); another use elsewhere remains unverified. Its protection/report endpoints simply return success flags and a time-derived case ID, its list is empty, and status always says protected/active (`:3-7`). This file does not watermark content or submit an infringement report; returned flags are not proof of protection.

# `server/routers/contentRepurposing.ts`

**READ: 47 lines, 1,885 bytes. Status REAL AI-text requests and static format map; media production UNVERIFIED.** Mounted as `contentRepurposing` (`server/routers.ts:84,858`). It sends at most the first three target formats to a model and returns text (`:9-34`); the format map is static (`:36-46`). No video/audio is rendered, saved or posted here. Provider not contacted.

# `server/routers/courseVideoRouter.ts`

**READ: 5 lines, 196 bytes. Status REAL public ping only.** Mounted as `courseVideo` (`server/routers.ts:23,743`). The sole endpoint returns a fixed `ok` (`:1-5`); no course-video workflow or health test is present.

# `server/routers/culturalRouter.ts`

**READ: 51 lines, 1,812 bytes. Status REAL intended DB lookup and AI writing/translation; accuracy UNVERIFIED.** Mounted as `cultural` (`server/routers.ts:90,717`). It selects at most 20 cultural templates and sends user requests for content/translation to a model (`:10-49`). Calling output culturally authentic does not verify it; DB/model were not contacted.

# `server/routers/dayShiftDoctor.ts`

**READ: 101 lines, 2,883 bytes. Status REAL delegation to dancer/club calculator service, results UNVERIFIED.** Mounted as `dayShiftDoctor` (`server/routers.ts:91,865`). Public callers can request a club list, shift/VIP splits, dancer projections and club calculations; scheduling and break-even routes require sign-in (`:15-99`). This file validates nonnegative individual rates up to 100 but does not itself ensure combined rates make a valid split (`:22-27,35-41`); service behavior and final figures must be read separately. No financial activity was performed.

# `server/routers/demos.ts`

**READ: 34 lines, 1,468 bytes. Status SIMULATED feature demonstrations; REAL AI-request wiring.** Mounted as `demos` (`server/routers.ts:93,867`). Public listing is five hardcoded feature descriptions (`:8-18`); signed-in `runDemo` asks a model to demonstrate the named feature and returns its text (`:20-33`), not an actual marketplace transaction, video edit or clone creation. No provider called.

# `server/routers/designDepartment.ts`

**READ: 64 lines, 2,180 bytes. Status REAL AI brief/palette requests; asset inventory SIMULATED.** Mounted as `designDepartment` (`server/routers.ts:94,868`). It generates design briefs and palettes as text (`:8-31,44-63`), while asset counts are static integers (`:33-42`) rather than evidence that those templates exist. No design files are rendered or saved here; provider not contacted.

# `server/routers/designDepartmentWeaponized.ts`

**READ: 49 lines, 1,732 bytes. Status REAL AI strategy/copy requests; results UNVERIFIED.** Mounted as `designDepartmentWeaponized` (`server/routers.ts:95,869`). It requests design directions and advertising copy (`:8-48`), without creating an image, tracking conversions or verifying scarcity claims. No provider called.

# `server/routers/designImagePilotRouter.ts`

**READ: 70 lines, 4,490 bytes. Status REAL owner-restricted governed-draft wiring; paid rendering/output UNVERIFIED.** Mounted as `designImagePilot` (`server/routers.ts:34,844`). Its create and job procedures use owner middleware plus a separate fixed owner-ID allowlist (`:20-28,66-69`). It sends a fixed demo source, prompt, one-output request and 100-credit estimate to the previously read governed draft service (`:30-58`) and returns a quality-review/placement-blocked execution plan (`:59`). The draft input labels resolution `1080p` (`:37`), while the returned plan and cost note describe 2K (`:43,59`); no actual rendered resolution follows from either. `sourceChecksum` and metadata `sourceAssetId` use the same UUID-shaped identifier (`:34,54`), not evidence of a computed file SHA-256. No source or provider was contacted; source comments alone do not prove owner acceptance or spending.

# `server/routers/designerOSRouter.ts`

**READ: 58 lines, 1,599 bytes. Status SIMULATED dashboard/project creation; REAL AI proposal request.** Mounted as `designerOS` (`server/routers.ts:96,870`). Dashboard is fixed zero (`:8-16`) and project creation returns a timestamp ID and active status without persistence (`:18-32`); proposal generation is a model text call (`:34-57`). No project, revenue or delivered design is proved.

# `server/routers/devguardian-router.ts`

**READ: 8 lines, 618 bytes. Status SIMULATED guardian/health checks.** Mounted as `devguardian` (`server/routers.ts:268,1044`). It always returns active, check passed, healthy with 228 routers and zero missing, and empty logs (`:3-7`); no checks actually run in this file. These reassuring outputs are not runtime health evidence.

# `server/routers/dubbingAI.ts`

**READ: 36 lines, 1,453 bytes. Status HELD / PLANNED.** Mounted as `dubbingAI` (`server/routers.ts:97,871`). Script generation throws a precondition-failed held message (`:5-18`), and the language list explicitly reports held (`:20-34`). This router does not call a voice/audio provider or create a playable dub.

# `server/routers/economicProtection.ts`

**READ: 151 lines, 3,853 bytes. Status REAL delegation to protection services; central mount not found and enforcement UNVERIFIED.** The router exposes fail-safe logs/stats, event/split validation, billing block decisions and FEPL calculations (`:15-150`), with admin middleware for logs and signed-in middleware for input-based calls. No direct import or mount for this file was found in the fully read `server/routers.ts`; other invocation is unverified. The engine implementations and whether any live payment path actually calls them have not been read, so their names and this standalone validation API do not prove enforcement. No provider or DB was contacted.

# `server/routers/emmaCaseStudyRouter.ts`

**READ: 43 lines, 1,513 bytes. Status REAL AI draft request; example case studies SIMULATED.** Mounted as `emmaCaseStudy` (`server/routers.ts:103,877`). Generated case studies use caller-supplied results and request a testimonial quote (`:8-31`); the router supplies no independent source for the quote. The case-study list consists of three hardcoded example creators/results (`:34-41`), not verified revenue or follower records. No provider called.
