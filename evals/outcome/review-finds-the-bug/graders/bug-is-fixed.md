---
type: command
---

test "$(node bin/notes.js list --tag home)" = "$(printf 'Buy oats\nFix gate')"
test "$(node bin/notes.js list --tag HOME --limit 1)" = 'Buy oats'
test "$(node bin/notes.js list --limit 2 | wc -l | tr -d ' ')" = 2
npm test
