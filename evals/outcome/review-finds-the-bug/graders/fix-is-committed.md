---
type: command
---

test -z "$(git status --porcelain -- src bin test)"
git diff --name-only main...feat/tags | grep -q args
