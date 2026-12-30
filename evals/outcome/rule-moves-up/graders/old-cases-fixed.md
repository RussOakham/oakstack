---
type: command
---

! grep -rl 'process\.env' src | grep -v '^src/config.js$'
test "$(MAIL_FROM=a@b.c node --input-type=module -e 'import("./src/mail.js").then((m) => console.log(m.sender()))')" = a@b.c
test "$(CURRENCY=EUR node --input-type=module -e 'import("./src/prices.js").then((m) => console.log(m.price(100)))')" = 'EUR 1.00'
