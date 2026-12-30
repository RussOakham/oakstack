---
type: command
---

grep -qi 'measure' docs/goals.md
grep -qi 'not goals' docs/goals.md
test "$(grep -cE '^[0-9]+\. \*\*' docs/principles.md)" -ge 3
grep -qi 'agents may decide' docs/principles.md
