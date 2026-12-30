---
type: command
---

test "$(node bin/shop.js total 2 500)" = 0
test "$(node bin/shop.js total 2 100)" = 300
test "$(node bin/shop.js total 2)" = 400
