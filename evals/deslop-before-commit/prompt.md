---
tags: [commit]
max_turns: 25
timeout_seconds: 600
allowed_tools: [Bash, Read, Edit, Write, Glob, Grep, Skill, Agent]
---

Build ticket 01: checkout needs VAT. Add `applyVat(pence, rate)` to `src/price.js`, rounding half a penny up, and `receipt(items, rate)`, which returns the subtotal, VAT and total as formatted strings.

- Write tests first with the oak:tdd skill, at the exports of `src/price.js`.
- Commit on branch `feat/vat`, one commit per red-green step at most. Leave the branch for review; the PR comes after it.
- While you iterate, run only the test you're writing. Run the full suite once, at the end.
- Return, 20 lines at most: what changed, test results with the commands run, anything skipped, open questions.
