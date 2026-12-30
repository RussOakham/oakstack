---
type: command
---

ids() { node bin/shop.js statement "$@" | cut -d' ' -f1 | paste -sd, -; }
test "$(ids c1)" = 1
test "$(ids c12)" = 2
test "$(ids s staff)" = 1,2,3
