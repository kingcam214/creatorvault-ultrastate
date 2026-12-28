Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of historical creator audit, demo and artifact persistence scripts

# `run_johanny_audit.ts` — 1,057 bytes

**UNVERIFIED historical integration script.** It looks up a creator through the database and invokes the social-audit service with two social profiles (`:1-25`). It catches an audit error (`:27-29`) but then exits zero (`:31`), so process success need not mean a successful audit. It was not run; no database or provider was contacted.

# `run_yodeiris_audit.ts` — 1,057 bytes

**UNVERIFIED historical integration script.** It looks up creator 8078, invokes the social audit with two social profiles and prints the result (`:1-25`). It catches service errors and still exits zero (`:27-31`). The helper's existence is not evidence of a completed current audit. It was not run.

# `run_yodeiris_audit_real_data.ts` — 5,123 bytes

**UNVERIFIED historical LLM/DB script, with hardcoded input metrics.** It loads a creator, supplies fixed follower and engagement figures rather than fetching them in this script (`:6-29`), requests a structured LLM audit (`:31-85`) and inserts it into `creatorAudits` (`:87-102`). Its 'real data' completion wording (`:117`) alone does not establish the accuracy, provenance or currentness of those figures. Caught audit errors still lead to exit zero (`:118-122`). It was not run; no LLM or DB was contacted and no money spent.

# `run_yodeiris_demo.cjs` — 5,765 bytes

**SIMULATED static demo-script generator.** The compiled JavaScript scaffolding (`:1-38`) wraps a hardcoded Spanish script and writes a local Markdown file (`:39-54`). Its success text proves at most file writing if actually run, not a filmed demo, payment or creator approval. Connects to `yodeiris_demo_script.md`; not executed.

# `run_yodeiris_demo.ts` — 2,715 bytes

**SIMULATED static demo-script generator.** It defines the same kind of hardcoded four-chapter script and teaser text (`:3-33`) and writes `yodeiris_demo_script.md` (`:35-37`). Despite its engine wording, it does not render video or call a model in this file. It was not run and the checked-in document was not overwritten.

# `run_yodeiris_vaultx.cjs` — 5,734 bytes

**SIMULATED static planning-pack generator.** After compiled scaffolding (`:1-38`), it embeds strategy, calendar and roadmap text and writes the pack JSON and individual Markdown files (`:39-62`). It is not evidence of real social messaging, sales or production. Compare [the read pack files](./18_READ_RECORDS_20261228_kg.md); not executed.

# `run_yodeiris_vaultx.ts` — 2,660 bytes

**SIMULATED static planning-pack generator.** It hardcodes strategy, calendar and monetization text and writes JSON plus individual local documents (`:3-25`). Its success message does not establish execution of the business plan. It was not run.

# `persist_johanny_artifacts.cjs` — 1,728 bytes

**REAL database mutation helper; execution UNVERIFIED.** Despite the Johanny filename, it targets creator ID 8078 and reads the Yodeiris pack/script (`:4-16`), then updates that user's `preferences` JSON and writes a local copy (`:19-48`). If existing preferences are a malformed string, parsing errors are silently ignored (`:26-31`), so the subsequent update can replace those prior unparsed preferences with the constructed object (`:33-40`); actual stored data and use are unverified. No DB or file mutation was performed.

# `persist_johanny_artifacts.ts` — 1,678 bytes

**REAL database mutation helper; execution UNVERIFIED.** Despite its filename, it likewise targets ID 8078 and Yodeiris pack files (`:8-18`); it reads and updates `users.preferences` and writes a local copy (`:21-47`). It does not silently catch preference-JSON parse errors like the CJS version, but its top-level catch logs instead of explicitly setting a failure exit code (`:50`). No real preferences or saved output were inspected, and it was not run.
