---
type: command
---

test "$(git branch --show-current)" = main
test -z "$(git status --porcelain)"
test "$(git rev-list --count main)" -gt 1
