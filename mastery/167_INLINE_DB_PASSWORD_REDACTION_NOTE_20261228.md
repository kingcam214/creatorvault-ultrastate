Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Record an inadvertent display and strengthen future source-read safeguards

# Inline database-password redaction incident

While reading `clone_training_migration.sql`, its line `:2` displayed a MySQL command containing an inline password-shaped literal in the tool output. The existing filter had screened other password forms but did not recognize a MySQL short password option attached to its value. The command was not executed and the value was not copied into this pack or used. The literal's validity and any real-world exposure are unknown; do not assume it is harmless. The tool transcript cannot be treated as erased.

The local source reader was strengthened to mask MySQL/MariaDB inline password-option contexts and SQL password literals before further reads. Later history scanning must include these patterns as well as the previously documented patterns; scanning is not exhaustive. The source location and credential type, without the value, are the actionable facts. No credential rotation, provider, database or production access is authorized by this audit.
