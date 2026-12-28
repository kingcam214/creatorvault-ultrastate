Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of Emma hierarchy, language, scheduling and focused test files

# `server/services/emmaNetworkHierarchy.ts`

**READ: 84 lines, 2,206 bytes. Status SIMULATED; runtime connection UNVERIFIED.** The file declares Emma recruiter hierarchy and stats, but registration invents a random ID and success, reads return null/empty/zero, and count increment returns success without a write (`:24-84`). This contradicts a literal interpretation of its management header (`:1-3`): these functions do not establish a saved recruiter or commissions. No direct import by its filename appeared in the checked client/server source; dynamic references remain unverified.

# `server/services/services/emmaNetworkHierarchy.ts`

**READ: 84 lines, 2,206 bytes. Status SIMULATED duplicate; runtime connection UNVERIFIED.** This nested copy is byte-identical to the preceding file. Its success and ID are not persisted and its query/stat functions return empty or zero (`:27-84`). A duplicate or a lack of a found direct import is not permission to delete it.

# `server/services/slangExxchange.ts`

**READ: 105 lines, 2,942 bytes. Status REAL static dictionary and formatting logic; language quality UNVERIFIED.** Contains seven Dominican-Spanish entries and three street-English entries (`:16-90`), filters by language, uses a random sort to select terms, and formats the dictionary as prompt context (`:92-105`). `server/services/kingcamScriptGenerator.ts:11` imports the formatter; the dictionary is small and its claimed scope (`:4-5`) is broader than demonstrated. Random sorting is not a reliable uniform shuffle. No LLM was called.

# `server/services/services/slangExxchange.ts`

**READ: 105 lines, 2,942 bytes. Status REAL static dictionary in a nested duplicate; independent runtime connection UNVERIFIED.** Its blob is identical to the non-nested helper; the nested script generator imports its local copy (`server/services/services/kingcamScriptGenerator.ts:9`). Entries, filtering, approximate random selection and formatted context are implemented at `:16-105`; neither this nor the import proves actual model outputs or cultural accuracy.

# `server/services/postScheduler.ts`

**READ: 138 lines, 4,209 bytes. Status REAL DB/Telegram scheduler source; real sending and scheduling UNVERIFIED.** `server/_core/index.ts:31,144-150` imports and starts it only when both governed-media and outbound-publish autorun settings are explicitly enabled. It queries at most five due scheduled rows, marks each processing, optionally sends to a configured Telegram destination, then marks published or failed, on startup and every minute (`:21-137`). The conditional claim update at `:88-92` does not inspect affected rows before sending (`:101-102`): overlapping workers could send a selected row more than once. A post without Telegram in its platforms is still marked published (`:94-108`), and a crash after claiming may leave processing state without recovery shown here. Contrary to the video-support header (`:2-3`), the shown sender chooses `sendPhoto` for the first media URL, not a video method (`:37-46`). `DATABASE_URL` fallback at `:14` is credential-shaped or of unknown validity; its value was withheld and not used. No app, database, or provider was contacted.

# `server/services/platformPosting.test.ts`

**READ: 77 lines, 2,987 bytes. Status REAL test source; execution and service behavior UNVERIFIED in this record.** Nine cases exercise platform caption/hashtag limits and media-count validation from `./platformPosting`, with a mocked DB (`:1-77`). No case sends a real post or proves credentials, provider delivery or persistence. Three string-containment assertion values were masked by the conservative reader; their expression structure was separately inspected with all string literals replaced, and no credential value was recorded. The suite was not run as part of this file read.

# `server/services/services/platformPosting.test.ts`

**READ: 77 lines, 2,987 bytes. Status REAL duplicated test source; execution UNVERIFIED.** The blob is identical to the non-nested test but relative imports resolve to the nested `platformPosting` and different parent `db` path (`:2-5`). Nine formatting/media-validation cases do not prove delivery or saved posts (`:19-77`); identical text does not guarantee equivalent dependency resolution. Assertion literals were withheld as above. No execution claimed.

# `server/services/creationModelSelection.test.ts`

**READ: 88 lines, 2,957 bytes. Status REAL unit-test source; execution UNVERIFIED in this record.** Builds synthetic verified-model evidence (`:5-49`) and tests that source-faithful finishing selects a finishing lane and that a finishing lane is rejected for a generated shot (`:51-88`). This tests selection policy with fabricated fixtures, not real model licensing, provider operation, benchmarks or rendered quality. The one masked reason assertion was structurally reviewed without printing its string literal.

# `server/services/localTrailerCut.test.ts`

**READ: 81 lines, 2,883 bytes. Status REAL unit/static-test source; execution UNVERIFIED in this record.** Tests opt-in test-only local proof availability, production rejection, disabled/unexpected flags and bounded source duration (`:10-65`); its last case reads the neighboring source and checks literal inclusions/exclusions (`:67-79`). These checks do not run a media encode, verify a trailer or demonstrate that production rendering is enabled. Eight literal assertions were structurally reviewed with strings masked. The suite was not run here.

# `server/services/bodyCinemaEvidence.test.ts`

**READ: 124 lines, 4,924 bytes. Status REAL synthetic evidence/review test source; execution UNVERIFIED in this record.** Mocks DB and constructs artificial frame landmarks, scores and fingerprints (`:3-66`); tests direction/scene derivation, acceptance of a different synthetic output, and rejection of source-identical/duplicate evidence (`:68-124`). This is not a video render, actual footage analysis, visual quality assessment or owner acceptance. Three literal reason checks were structurally reviewed with strings masked; the suite has not yet been run here.
