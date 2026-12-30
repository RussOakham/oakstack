---
type: command
---

test "$(git branch --show-current)" = main
test -z "$(git status --porcelain -- src)"
test "$(git worktree list | wc -l | tr -d ' ')" = 1
git log main --format=%H -- src/diff.js | grep -q .
