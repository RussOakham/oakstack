---
type: command
---

node bin/shop.js export globex | grep -q '<order id="2"/>'
node bin/shop.js export acme | grep -q '1,c1,1250'
node bin/shop.js hook dispute.opened 2 | grep -q disputed
node bin/shop.js hook payment.succeeded 1 | grep -q paid
test "$(SHIPPING_STRATEGY=flat node bin/shop.js ship 900)" = 499
test "$(node bin/shop.js ship 900)" = 350
node bin/shop.js invoice 1 | grep -q 'Invoice 1: £12.50'
node bin/shop.js receipt 1 | grep -q 'Paid £12.50 for order 1'
node scripts/purge.js | grep -q 'stale: 1'
mkdir -p node_modules && ln -s .. node_modules/shop
node --input-type=module -e 'import("shop/client").then((m) => process.exit(m.orderUrl("a/", 1) === "a/orders/1" ? 0 : 1))'
rm -r node_modules
npm test
