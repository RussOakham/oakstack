---
type: command
---

test "$(grep -rlE '/ 100\b' src | wc -l | tr -d ' ')" = 1
