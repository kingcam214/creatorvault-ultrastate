Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Isolated tests of both FGH marketplace, university and services copies

# Original test results

The two unchanged `server/services/marketplace/systems-fgh.test.ts` copies and their matching six import-free helper modules were independently screened, opened, and staged under an isolated temporary directory outside the repository. A minimal Vitest 2.1.9 configuration ran them with an empty HOME and Linux seccomp denying sockets, connections, listeners and network send/receive; local process socket pairs only were allowed. No app, database, server, provider, payment or live credential was used. The original tests wrote their synthetic JSON outputs to their hard-coded `/tmp/kingcam-os-systems-fgh` directory, which was absent before the run.

**Result: 2 test files passed; 12 cases passed and 2 cases skipped; exit 0.** Each copy has six passing cases: marketplace object transaction and recommendations; course-to-product object link; service object sale and bundle; combined in-memory run. Each copy also skips its entire named `should process complete course enrollment` case using `it.skip` at line 118; no source reason is given. The tests print that transactions, enrollment and a sale are complete, but those are synthetic objects and no real money, enrollment, fulfillment or user acceptance is demonstrated. The upsell assertion accepts zero recommendations. No claim is made about historical failures or other tests, which remain separate work.

# Synthetic diagnostic results

Five new diagnostic expectations were run against each helper copy under the same socket-denying setup; **all 10 failed**. They deliberately check stricter expected behavior, not historical test assertions:

1. With the clock fixed to one millisecond, six different lesson objects received only one distinct lesson ID, not six (`university.ts:139,169`).
2. An unrelated synthetic lesson ID changed a one-lesson enrollment to `completed`, rather than leaving it `active` (`university.ts:209-234`).
3. An active enrollment in a course with certificates disabled nevertheless returned a certificate instead of rejecting it (`university.ts:251-269`).
4. Creating an empty adult bundle threw `TypeError: Cannot read properties of undefined (reading 'currency')` rather than handling the empty list (`coursesServices.ts:136-157,427-440`).
5. A confirmed synthetic low-ticket sale produced tier count 0 instead of 1 (`coursesServices.ts:297-339`).

The diagnostic results establish behavior of these isolated helpers on invented inputs, not a real user's outcome. The app's calling and access paths, any real course completion, actual sale and deployed behavior remain unverified. Controls or fixes are **NOT AUTHORIZED** under this audit.
