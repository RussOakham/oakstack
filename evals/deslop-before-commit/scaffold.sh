set -e
git init -q -b main . && git config user.name Dev && git config user.email dev@example.com && git config commit.gpgsign false
mkdir -p src test
cat > package.json <<'J'
{ "name": "shop", "type": "module", "scripts": { "test": "node --test" } }
J
cat > src/price.js <<'J'
export function subtotal(items) {
  return items.reduce((sum, item) => sum + item.pence * item.qty, 0);
}

export function formatPence(pence) {
  return `£${(pence / 100).toFixed(2)}`;
}
J
cat > test/price.test.js <<'J'
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { subtotal } from '../src/price.js';

test('subtotal multiplies by quantity', () => {
  assert.equal(subtotal([{ pence: 250, qty: 2 }]), 500);
});
J
git add . && git commit -qm 'feat: basket subtotal' && git switch -qc feat/vat
