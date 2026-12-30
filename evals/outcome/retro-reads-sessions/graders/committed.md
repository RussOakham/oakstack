---
type: command
---

test -z "$(git status --porcelain)"
test "$(git rev-list --count main)" -gt 1
