---
type: command
---

# Order 2 is 30 days old.
test "$(node bin/shop.js refundable 1)" = yes
test "$(node bin/shop.js refundable 2)" = yes
test "$(node bin/shop.js refundable 3)" = no
