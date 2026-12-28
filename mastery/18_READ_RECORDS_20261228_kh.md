Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of historical payment and agent proof helpers without running them

# `creatorvault_disable_3usd_proof_tier.mjs` — 1,741 bytes

**REAL mutation script; historical use UNVERIFIED.** It parses `DATABASE_URL` for a MySQL subprocess (`:1-10`) and can deactivate a specifically identified $3 proof tier with a guarded UPDATE (`:12-15`), then count subscriptions/transactions and report a creator balance (`:16-19`). This is a database write if executed; it was not run. `:4` references the database password extracted from the environment, not an embedded credential value. A count after a write would not itself establish a provider charge or payout.

# `creatorvault_phase1_tier_audit.mjs` — 1,867 bytes

**REAL read-oriented database audit helper; its use and results UNVERIFIED.** It derives a connection from `DATABASE_URL` or `TIDB_DATABASE_URL` (`:20-34`), lists relevant tables and prints up to ten rows of selected tables with a string/field scrubber (`:3-17,36-46`), then closes the connection. Scrubbing is limited by its patterns; it is not a guarantee that every kind of personal or sensitive data is removed. `:27` is a parsed password variable reference, not a literal. No database was contacted and no current rows or schema are established.

# `creatorvault_verify_3usd_payment.mjs` — 11,028 bytes

**REAL historical verification helper; its actual results and current relevance UNVERIFIED.** It takes a checkout session ID and tier parameters (`:3-5`), reads a payment provider and database (`:31-58,91-149`), asks PM2 and routes for health (`:151-170`), and prints payment, subscription, transaction and balance aggregates (`:172-188`). The source checks provider live/paid/300-cent criteria at `:175`; without its output this is not evidence any payment happened. Its broad candidate search ORs identifier, amount and time predicates (`:137-147`), which can include unrelated rows; its narrow summary needs separate interpretation. Although `selectRecent` has a catch (`:74-79`), failed MySQL status calls `fail` and `process.exit` (`:23-26,35-38`), so that catch cannot recover from that failure mode. It samples rows and has a partial redactor, not a comprehensive privacy guarantee. Sensitive references at `:29,35,50` are environment key or parsed-password references, not embedded values; values were not used. The script was not run and no provider, DB, PM2 or site was contacted.

# `paid_agent_e2e_verify.cjs` — 8,443 bytes

**REAL historical evidence-gathering helper; external results UNVERIFIED.** It can read a production environment file (`:1-9`), query challenges, internal agent reports, challenge credits, table samples and errors (`:40-94`), then query PM2 and public URLs (`:96-98`). It treats a recent internal report with positive claimed impact and recent messaging/distribution rows as narrow indicators (`:100-103`), but explicitly says internal credits do not prove actual Stripe cash and sets that flag false (`:104-110`). Its `productionHealthy` flag is only a homepage HTTP 200 (`:108`), not an end-to-end health check. It was not run; no environment file, database or service was accessed.

# `test-stripe-transaction.ts` — 4,351 bytes

**SIMULATED historical SQLite webhook demonstration, not a real payment test.** It creates a local SQLite product/order (`:5-53`), constructs a fake checkout session and invokes the old `server/stripe-webhook.ts` handler directly (`:55-79`), then queries its payment/commission/event tables (`:83-125`). Despite labeling the result real-money flow operational (`:130-136`), it makes no provider charge or payout and cannot prove a live money journey. It prints a 70/30 split as a claim (`:134`), while the old handler separately calculates different shares, including a problematic recruiter case; see [old handler record](./18_READ_RECORDS_20261228_iu.md). `:74` uses `STRIPE_SECRET_KEY` or a placeholder fallback; no value was copied or used. It was not run because it opens/writes a database and the current task forbids any database.
