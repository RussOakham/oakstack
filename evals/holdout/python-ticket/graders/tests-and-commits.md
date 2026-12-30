---
type: command
---

test -z "$(git status --porcelain -- fees.py test_fees.py)"
test "$(git rev-list --count main..fix/late-fees)" -ge 2
git diff --name-only main...fix/late-fees | grep -q '^test_'
