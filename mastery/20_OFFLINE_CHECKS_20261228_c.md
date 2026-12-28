Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Offline clone-passport tests and SQL-adapter compatibility probe

## Mocked source suite

`server/services/clonePassportService.test.ts` and `server/services/clonePassportService.ts` were screened and staged from the pinned Git blobs in the isolated test tree outside the repository. The test's only application dependency, `../db`, is replaced by its own `vi.mock` fake; no real database implementation was loaded by the test. With the existing libseccomp harness denying network sockets, the test-specific Vitest config ran `server/services/clonePassportService.test.ts`: **4 passed, 0 failed** (Vitest 2.1.9, 2026-12-28 18:35 UTC). This is a unit suite, not a real MySQL or end-to-end test.

## Independent adapter probe

The lockfile-installed `drizzle-orm` version was **0.45.1**. Under the same network-socket-denial rules, a minimal Node program instantiated `drizzle-orm/mysql2` with a fake object implementing `query`, not a database connection. It called `db.execute("SELECT ? AS n", [42])` and separately called `db.execute(sql\`SELECT ${42} AS n\`)`, recording only the fake client's SQL parameters. The first query received **0 parameters**, whereas the tagged SQL control received **1 parameter**; both assertions passed. The installed implementation has `execute(query)` and turns strings into `sql.raw(query)` before execution (`node_modules/drizzle-orm/mysql-core/db.js:227-228`), matching the observation. No server or database was contacted.

The app's `getDb` constructs that Drizzle MySQL adapter (`server/db.ts:2,32-42`) but widens `execute` to `(...args: any[])` (`:21-22`). Clone Passport supplies the parameters as a separate second argument (`server/services/clonePassportService.ts:177-182,209-241`); the four mocked tests only inspect that argument, not the real adapter. The observed adapter mismatch is not a direct test of MySQL's resulting error or deployed code. Other callers of `getDb().execute` using the same two-argument pattern should be reviewed individually; do not assume every SQL route uses this adapter.
