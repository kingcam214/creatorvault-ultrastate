Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Isolated synthetic empty-key session-signing diagnostic

# Empty-key probe

The installed lockfile version of `jose` (6.1.0) was imported alone in the temporary dependency environment, with an empty environment, synthetic claims, an intentionally zero-byte synthetic signing key and network syscalls denied by seccomp. Socket denial was verified before invoking Node. The probe attempted HS256 signing and verification but printed neither the resulting token nor any credential. **Result: `EMPTY_KEY_REJECTED DataError` at or before verification.** The catch covered both steps, so this result alone does not identify which call rejected the key.

This is not an original project test, not an application startup, not a database/provider interaction, and not proof of the deployed `JWT_SECRET` value. It narrows the hypothesis that this installed library would straightforwardly sign and verify with the empty fallback in `server/_core/env.ts:3`; it does not prove secure configuration, adequate key strength, or resistance to other authentication flaws.
