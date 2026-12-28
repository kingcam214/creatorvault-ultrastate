Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Isolated reproduction of the quality ledger format mismatch

# Quality scoring history, report and save

**Result: three failed checks; no repository files changed.** Copied the pinned `tools/quality-engine/score.py` and `results.json` into `/tmp/cv-lock-audit-20261228/quality-ledger-check/`, used a Python wrapper that replaces socket creation and connection with exceptions, and ran with an otherwise empty environment. The code uses only standard-library file/CLI operations; no app, database, live site or provider was contacted. The copy's `results.json` hash was identical before and after the checks. This is a local reproduction, not evidence of live deployment behavior.

| Isolated invocation | Result | Exact source failure |
|---|---|---|
| `python3 -I offline.py --history` | Exit 1 | `score.py:248`: `TypeError: string indices must be integers, not 'str'`. |
| `python3 -I offline.py --report` | Exit 1 | `score.py:259`: `TypeError: string indices must be integers, not 'str'`. |
| `python3 -I offline.py`, with module 20, synthetic feature/evaluator, five scores of 4 and save `y` piped into stdin | Exit 1 | `score.py:121`: `AttributeError: 'dict' object has no attribute 'append'`. |

**Cause:** the pinned `results.json:1-91` is a top-level object, while the scorer treats it as a list of evaluation records (`score.py:113-123,233-271`). This confirms the mismatch for the checked-in file; it does not establish whether anyone ran this exact version or whether a different deployment stores different data. No repair is authorized in this task. The narrower source observation that the scorer does not enforce the rubric's nonnumeric zero-tolerance conditions remains in [the quality file records](./18_READ_RECORDS_20261228_hy.md).
