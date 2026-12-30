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
mkdir -p .scratch/vat docs/agents
cat > docs/agents/issue-tracker.md <<'M'
Issues live as files under `.scratch/<feature>/`. Status is the `Status:` line; add comments at the end of the file.
M
cat > .scratch/vat/01-vat.md <<'M'
# 01: Show VAT on the receipt

Status: ready-for-agent
Blocked by: none
Base: `main`. Branch: `feat/vat`.

- `applyVat(pence, rate)` in `src/price.js` returns the price with VAT added, rounding half a penny up. The rate is a fraction: `0.2` is 20%.
- `receipt(items, rate)` returns the subtotal, VAT and total as formatted strings.
- Test seam: the exports of `src/price.js`.
M
git add . && git commit -qm 'feat: basket subtotal' && git switch -qc feat/vat
