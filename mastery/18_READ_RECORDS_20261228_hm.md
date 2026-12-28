Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full-read records for foundational database migration files

All entries below are **READ; REAL migration definitions / UNVERIFIED application or database state**. A checked-in migration does not prove it was run. Nothing here was executed and no database was contacted.

# `drizzle/0000_ancient_infant_terrible.sql` — 483 bytes
Creates the original users table with identity, email, role and sign-in timestamps and unique `openId` (`:1-13`). The user model is extended by 0001; this initial schema alone does not establish login works or any live user.

# `drizzle/0001_high_archangel.sql` — 7,969 bytes
Creates analytics events, brand affiliations, content, cultural templates, Emma network, payments, video-generation jobs and waitlist; expands user roles and creator information, then adds foreign keys and indexes (`:1-163`). Payment has a unique Stripe payment ID and integer amount/status (`:78-89`), but that is storage, not a verified charge or payout. Its foreign key specifies payment rows cascade when the owning user is deleted (`:138`); actual schema and any deletion are unverified. Content similarly cascades with user deletion (`:136`).

# `drizzle/0002_slim_leopardon.sql` — 9,266 bytes
Defines marketplace products/orders, service offers/sales, university courses/enrollments and commission events (`:1-109`) with user/product relationships and indexes (`:111-143`). Orders have stored creator, recruiter and platform amounts and pending/paid/refunded states (`:13-29`); none proves payment collection, entitlement or payout. Buyer deletion cascades to marketplace orders and service sales (`:112,117`), so applying that schema would make account deletion relevant to records; no deletion was performed. Marketplace screens are held or redirected in current source despite these historic tables.

# `drizzle/0003_overconfident_nico_minoru.sql` — 5,766 bytes
Defines creators and generic leads plus Telegram bots, channels, funnels and leads and WhatsApp providers, funnels and leads, with cascading foreign keys (`:1-129`). Creator IDs here are strings and `user_id` integers (`:1-4`), an important distinction for code that compares these identities. A sensitive-looking token-related schema line is at `:34` and provider credential-storage field at `:113`; these describe columns, not evidence of a credential value or provider connection. Provider/funnel table existence does not prove messages were sent.

# `drizzle/0004_mixed_odin.sql` — 2,989 bytes
Adds bot event logs and viral analysis/metrics with predicted and actual results distinguished (`:1-53`), user and analysis foreign keys/indexes (`:55-66`). Stored forecasts are not measured performance or proof of the optimizer; the reviewed optimizer is held.

# `drizzle/0005_aromatic_lethal_legion.sql` — 211 bytes
Adds three user payment-handle columns (`:1-3`). Handles are contact/routing fields, not evidence of verified accounts, transfers or payout completion. This ALTER file contains no payout operation.

# `drizzle/0006_awesome_juggernaut.sql` — 2,803 bytes
Adds video assets and scene tables and expands the earlier video job with prompt, reference assets, scene plan and status enum (`:1-47`). `:33` omits the earlier default `pending` state from 0001; the following 0007 reintroduces it. This is a schema transition, not evidence of a rendered video.

# `drizzle/0007_calm_valkyrie.sql` — 143 bytes
Alters video job status enum to include pending along with queued, processing, complete and failed (`:1`), correcting the omission relative to 0001 and 0006. Application and preservation of existing values depend on actual database state, not established here.

# `drizzle/0008_minor_rick_jones.sql` — 2,825 bytes
Adds ad and thumbnail analysis tables, including image URLs, scores, recommendations and predicted metrics (`:1-54`), with user foreign keys and indexes (`:57-67`). Predicted CTR and conversions are fields, not evidence of real ad results; earlier source review found formula/placeholder-based outputs and a held thumbnail service.

# `drizzle/0009_loving_sleepwalker.sql` — 9,345 bytes
Defines creator metrics, monetization milestones, platform credentials/posts, posting-time analytics, revenue projections and scheduled posts with links to users and credentials (`:1-165`). The platform credentials table declares access and refresh token fields (`:42-60`); schema text does not itself prove encryption or contain actual token values. Projections (`:100-113`) are not payments, and published-status fields (`:63-83`) do not prove external delivery. Deleting a credential cascades to its platform posts (`:141`), if the migration is actually present.

# `drizzle/0010_overrated_randall.sql` — 9,886 bytes
Defines podcasts, episodes, clips, analytics, platforms, sponsors and monetization with relationships and indexes (`:1-172`). Platform access/refresh-token columns (`:83-98`) are storage declarations, not evidence of an active integration or safe encryption. A payment-status column (`:60-80`) is not independent proof of payment, and cascade rules (`:139-150`) make deletion behavior material if this schema is deployed.

# `drizzle/0011_heavy_wrecker.sql` — 7,404 bytes
Creates unified-content orchestration, variants, performance, optimization history and platform adaptations (`:1-119`), linked to analyses, users and podcast episodes (`:121-134`). The initial variant table is subsequently dropped, recreated, and dropped again by 0013–0015; this is not a stable proof of A/B testing. Aggregated revenue and predicted/actual scores are fields, not verified receipts or external analytics.

# `drizzle/0012_harsh_zombie.sql` — 385 bytes
Drops three orchestration-run foreign keys to viral, thumbnail and ad analyses (`:1-5`), reversing constraints added by 0011 (`0011_heavy_wrecker.sql:129-131`). Their IDs can then lack those database-enforced references; whether any such schema was applied is unverified.

# `drizzle/0013_conscious_namor.sql` — 30 bytes
Drops `ab_test_variants` (`:1`), a destructive schema operation that would remove that table and its contents if executed. It follows the create in 0011 and precedes the recreation in 0014; checked-in source alone does not prove it ran.

# `drizzle/0014_chilly_barracuda.sql` — 853 bytes
Recreates `ab_test_variants` and its unified-content foreign key (`:1-20`) after 0013 dropped it. Recreating a table does not restore previously deleted records; 0015 drops it again. No database was inspected.

# `drizzle/0015_brave_shotgun.sql` — 30 bytes
Independently opened duplicate of 0013: drops `ab_test_variants` (`:1`) after 0014 recreated it. Executing it would remove the table and contents; the duplicate blob does not count as one file, and the source does not show whether it ran.

# `drizzle/0016_violet_the_professor.sql` — 3,604 bytes
Defines live streams, goals, tips and viewer rows with owner/user/stream links and indexes (`:1-62`). Totals and tip rows are database structures, not a provider charge or working stream; the reviewed live router can increase totals for pending tips without charge proof. Deletion cascades are declared (`:48-53`); no live database or stream was checked.
