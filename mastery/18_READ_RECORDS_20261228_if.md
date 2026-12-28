Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Full reads of API QA helpers, test suite and historical reports

All six are **READ**. They are tracked historical QA material, not results of a current production check; no test or provider was contacted.

# `qa/helpers/auth.js` — 3,067 bytes

**REAL test helper, credential compatibility UNVERIFIED.** Generates and caches a 30-day HS256 session token from identity configuration, then sends it as a cookie with query or mutation calls (`:20-105`). `:11` has the keys `CV_JWT_SECRET` and `JWT_SECRET` and a credential-shaped or unknown literal fallback; its value is withheld and was never used. The presence of a fallback is not proof of current production acceptance. The helper's target and credentials make the corresponding suite outside this audit's permitted tests.

# `qa/helpers/reporter.js` — 5,698 bytes

**REAL test reporter.** Stores PASS/FAIL/WARN in memory and writes JSON, HTML and logs under QA artifacts (`:10-18,24-57,60-132`). HTML directly interpolates result details/errors (`:64-74`); if those contain untrusted HTML or sensitive data the report can expose/render it, a conditional source-level risk. The pass percentage includes warnings in the denominator (`:47-51,60-62`). No report was regenerated.

# `qa/playwright.config.js` — 913 bytes

**REAL browser-test configuration; test execution UNVERIFIED.** Points Chromium to layer-two tests, uses configured/default target and stored browser authentication state, retains failure media and first-retry traces (`:10-32`). Because it requires a site/server and may retain authentication artifacts, it was not run; this does not establish what routes are working now.

# `qa/layer1-api/api-smoke.test.js` — 17,737 bytes

**REAL historical site smoke suite, not a safe read-only test.** Calls health, authentication, VaultX, clone, Telegram and WhatsApp endpoints; creates content, requests renders/copy, and performs a database write/read (`:20-321`). It marks the API reachability check PASS for any HTTP response (`:30-35`), gives missing clone procedures and unauthenticated rejection a WARN (`:65-73,147-183`), accepts many 200s without checking meaningful behavior, and considers SPA route HTTP 200 enough (`:323-349`). It logs the first part of a generated session token (`:49-53`), which can be copied into reporter artifacts. These are test design weaknesses, not proof of exploitation. Not run.

# `qa/artifacts/reports/layer1-results.json` — 8,402 bytes

**REAL stored report of a claimed May 5, 2026 run; independent provenance and current validity UNVERIFIED.** Reports 43 PASS, 0 FAIL and 2 WARN (`:2-6`). Its API reachability PASS explicitly reports HTTP 404 (`:17-21`); clone listing/render both warn no working procedure was found (`:93-105`); Telegram and WhatsApp channel lists were empty (`:115-119,150-154`). It records one VaultX save/read claim (`:177-189`), not payment or creator payout. `:34` contains a JWT-shaped fragment in the `detail` field; value withheld, not used, and no claim made that the fragment is a usable credential.

# `qa/artifacts/reports/layer1-report.html` — 19,265 bytes

**REAL rendered companion historical report; provenance/current status UNVERIFIED.** Shows the same 43 PASS, 0 FAIL, 2 WARN and 96% (`:30-36`), calls HTTP 404 a reachability PASS (`:52-58`), and shows missing clone procedures as warnings (`:140-154`). It also reports empty Telegram/WhatsApp channel lists and a VaultX save/read, without an end-to-end cash proof (`:164-170,204-210,236-250`). `:72` contains a JWT-shaped fragment in the details cell; value withheld and never used. Its historical green percentage is not proof the platform works today.
