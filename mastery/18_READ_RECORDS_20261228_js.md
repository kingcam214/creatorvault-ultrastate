Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full read of historical Drizzle schema snapshot 0016

# `drizzle/meta/0016_snapshot.json` — 217,573 bytes

**REAL historical MySQL schema metadata; current database UNVERIFIED.** The entire 8,112-line snapshot was opened in numbered chunks. Its parent points to snapshot 0015 (`:1-5`); a complete parsed comparison shows all 51 existing table definitions unchanged, and four tables added with no removals. The matching historical migration was recorded separately ([migration record](./18_READ_RECORDS_20261228_hm.md)). No migration was run and this does not establish the deployed schema.

- `live_streams` (`:7657-7797`) ties a stream to a user with cascading deletion and has title, optional description/thumbnail, status defaulting to pending, viewer counts and total tips defaulting to zero, and timestamps. Its three secondary indexes are ordinary rather than unique.
- `stream_goals` (`:7799-7888`) associates an amount, current amount, description and reached flag with a stream; deletion of the parent stream cascades. Its stream index is ordinary.
- `stream_tips` (`:7890-7997`) links a stream and sending user to an amount, message and timestamp, with cascade relationships and ordinary indexes. This snapshot contains no provider transaction or payment-status field in this table and is not proof a tip was charged.
- `stream_viewers` (`:7999-8099`) links a stream, optional user and required socket identifier, and join/leave times. Deleting a stream cascades while deleting a user sets its user ID null; both secondary indexes are ordinary. No unique viewer/socket constraint appears in the snapshot.

The four tables each have an ID primary-key definition and no listed unique constraints or checks. These fields are historical schema structures, not proof of a real stream, connected viewer, creator revenue or a payment. The same 49 sensitive-pattern lines as snapshot 0015 were classified in memory and were byte-identical to that predecessor's masked schema-identifier lines; no credential values were printed or recorded.
