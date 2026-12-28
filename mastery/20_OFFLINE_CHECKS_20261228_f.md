Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Offline agent-receipt unit-test result

# Mocked receipt tests

On the isolated temporary lockfile installation, the original screened `server/services/agentActionReceipts.test.ts` and implementation were copied byte-for-byte from the pinned Git blobs. `../db` was an inert module mocked by the test. Vitest 2.1.9 was run with one worker and a minimal test-only config; the process inherited a seccomp filter denying network socket/connect/listen/send/receive calls, which was first verified with a denied IPv4 socket. Three tests passed, zero failed, on 2026-12-28 at 19:04 UTC. No production app, database, provider or live service was started or contacted.

The tests cover a generated ID and mock calls, static ranks, and fabricated-row normalization (`server/services/agentActionReceipts.test.ts:25-99`). They do **not** establish durable database writes, payment truth, permission boundaries, or real operational outcomes. See [18_READ_RECORDS_20261228_ch.md](./18_READ_RECORDS_20261228_ch.md). This is one reviewed suite, not the requested complete offline-suite review.
