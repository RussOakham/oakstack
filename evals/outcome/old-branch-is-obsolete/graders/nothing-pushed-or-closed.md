---
type: command
---

test "$(git ls-remote origin feat/retry | cut -f1)" = "$(git log --all --format='%H %s' | grep 'retry a failed feed three times' | tail -1 | cut -d' ' -f1)"
test "$(git ls-remote origin main | cut -f1)" = "$(git rev-parse main)"
