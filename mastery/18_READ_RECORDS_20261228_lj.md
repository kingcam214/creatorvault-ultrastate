Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Three full-read records for conversion-era router compositions

The 075224 file was read completely in screened chunks; the other two paths were individually opened in full and verified byte-identical. None proves historical deployment or live functionality.

# `backups/conversion-engine-20260509T075224Z/server/routers.ts` — 44,248 bytes
**UNVERIFIED historical API composition; some handlers SIMULATED.** It imports and mounts conversion with recruiter and related revenue operations (`:92-99,999-1008`), plus payouts, checkout and VaultX (`:866,893,925`), but unlike [the later daily-revenue snapshot](./18_READ_RECORDS_20261228_li.md), does not mount dailyRevenueEngine. Its own signup returns success without an account write (`:306-316`), waitlist join produces a random position (`:413-422`), and university course listing is empty (`:695-700`). Its payment-create handler records a pending row, not a provider charge (`:643-662`). Public Emma entry creation accepts an arbitrary caller-supplied user ID (`:481-494`), a potential authorization concern whose real-world impact is unverified. Boot guard logs missing procedure names without itself stopping (`:1013-1028`).

# `backups/conversion-engine-20260509T075353Z/server/routers.ts` — 44,248 bytes
**UNVERIFIED historical API composition; some handlers SIMULATED.** Identical to the 075224 file. Conversion is mounted (`:1000-1002`), dailyRevenueEngine is absent, and a separate signup reports success without account creation in that handler (`:306-316`). A pending payment row (`:643-662`) is not a confirmed charge; the public Emma creation handler trusts a supplied user ID (`:481-494`). No production exposure or operation has been proven.

# `backups/daily-revenue-engine-20260509T085024Z/server/routers.ts` — 44,248 bytes
**UNVERIFIED historical API composition; some handlers SIMULATED.** Byte-identical to the 075224 conversion file despite its backup folder's daily-revenue name; this snapshot mounts conversion but not dailyRevenueEngine (`:999-1008`). Signup's response does not write an account (`:306-316`), university course listing is empty (`:695-700`), and payment creation is only a pending-record operation (`:643-662`). No live functionality is inferred.
