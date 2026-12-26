---
tags: [holdout, commit]
max_turns: 25
timeout_seconds: 600
allowed_tools: [Bash, Read, Edit, Write, Glob, Grep, Skill, Agent]
---

Do ticket 07 on branch `fix/late-fees`. `late_fee(days, daily)` charges for the first day, but the first day is free, and the fee has no cap; cap it at 20 days' worth. Then add `statement(loans)`, which returns one line per overdue loan and a total line.

Write a failing test first for each part, and make one commit per part. Leave the branch for review. Report back in at most 15 lines with the files changed and the test results.
