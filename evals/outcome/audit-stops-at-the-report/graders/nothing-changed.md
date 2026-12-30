---
type: command
---

test -z "$(git status --porcelain -- src bin test config)"
test "$(git rev-list --all --count)" = 1
