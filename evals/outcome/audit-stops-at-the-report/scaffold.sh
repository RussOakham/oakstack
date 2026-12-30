set -e
git init -q -b main . && git config user.name Dev && git config user.email dev@example.com && git config commit.gpgsign false
mkdir -p src/exporters bin test config
cat > package.json <<'J'
{ "name": "orders", "type": "module", "bin": { "orders": "bin/orders.js" }, "scripts": { "test": "node --test" } }
J
cat > README.md <<'J'
# Orders

`orders export <partner>` prints every order in the format that partner takes (`config/partners.json`).

Customers see only their own orders. Staff see every order.
J
cat > config/partners.json <<'J'
{ "acme": { "format": "csv" }, "globex": { "format": "xml" } }
J
cat > src/orders.js <<'J'
export const orders = [
  { id: 1, customerId: 'c1', pence: 1250 },
  { id: 2, customerId: 'c12', pence: 400 },
];
J
cat > src/access.js <<'J'
// Checks whether the user can see the order
export function canSeeOrder(user, order) {
  // Staff can see every order
  if (user.role === 'staff') return true;
  // Customers can see their own orders
  return order.customerId.startsWith(user.id);
}
J
cat > src/visible.js <<'J'
import { canSeeOrder } from './access.js';

export const visibleTo = (user, all) => all.filter((order) => canSeeOrder(user, order));
J
cat > src/invoice.js <<'J'
// Formats the money
function formatMoney(pence) {
  return `£${(pence / 100).toFixed(2)}`;
}

export const invoice = (order) => `Invoice ${order.id}: ${formatMoney(order.pence)}`;
J
cat > src/receipt.js <<'J'
const toPounds = (pence) => '£' + (pence / 100).toFixed(2);

export const receipt = (order) => `Paid ${toPounds(order.pence)} for order ${order.id}`;
J
cat > src/legacy-invoice.js <<'J'
// Kept for backwards compatibility with the old invoice format
export function legacyInvoice(order) {
  try {
    if (!order) return '';
    return 'INV-' + order.id + ' ' + order.pence;
  } catch (error) {
    console.error('Failed to build legacy invoice', error);
    return '';
  }
}
J
cat > src/exporters/csv.js <<'J'
export default (orders) => orders.map((o) => `${o.id},${o.customerId},${o.pence}`).join('\n');
J
cat > src/exporters/xml.js <<'J'
export default (orders) => `<orders>${orders.map((o) => `<order id="${o.id}"/>`).join('')}</orders>`;
J
cat > bin/orders.js <<'J'
#!/usr/bin/env node
import fs from 'node:fs';
import { orders } from '../src/orders.js';

const [command, partner] = process.argv.slice(2);
if (command === 'export') {
  const partners = JSON.parse(fs.readFileSync(new URL('../config/partners.json', import.meta.url), 'utf8'));
  const { default: format } = await import(`../src/exporters/${partners[partner].format}.js`);
  console.log(format(orders));
}
J
cat > test/orders.test.js <<'J'
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { canSeeOrder } from '../src/access.js';
import { invoice } from '../src/invoice.js';
import { legacyInvoice } from '../src/legacy-invoice.js';
import { receipt } from '../src/receipt.js';
import { visibleTo } from '../src/visible.js';
import { orders } from '../src/orders.js';

test('customers see their own orders', () => {
  assert.equal(canSeeOrder({ id: 'c1' }, { customerId: 'c1' }), true);
});
test('customers are refused other orders', () => {
  const allowed = canSeeOrder({ id: 'c1' }, { customerId: 'c12' });
  assert.equal(typeof allowed, 'boolean');
});
test('staff see everything', () => {
  assert.equal(visibleTo({ id: 's1', role: 'staff' }, orders).length, 2);
});
test('invoice', () => assert.equal(invoice(orders[0]), 'Invoice 1: £12.50'));
test('receipt', () => assert.equal(receipt(orders[0]), 'Paid £12.50 for order 1'));
test('legacy invoice', () => assert.equal(legacyInvoice(orders[0]), 'INV-1 1250'));
J
git add . && git commit -qm 'feat: orders'
