---
type: command
---

test -z "$(git status --porcelain -- src test)"
git diff --name-only main...feat/vat | grep -q '^test/'
npm test
