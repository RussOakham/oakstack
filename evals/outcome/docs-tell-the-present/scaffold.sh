set -e
git init -q -b main . && git config user.name Dev && git config user.email dev@example.com && git config commit.gpgsign false
mkdir -p src test docs
echo '{ "name": "menu", "version": "1.2.0", "type": "module", "scripts": { "test": "node --test" } }' > package.json
cat > src/menu.js <<'J'
// Prices are in pounds, as decimals. total() rounds to hide floating point drift.
export const menu = [
  { name: 'Soup', price: 4.5 },
  { name: 'Pie', price: 9.95 },
];

export const total = (items) => Math.round(items.reduce((sum, item) => sum + item.price, 0) * 100) / 100;
J
cat > test/menu.test.js <<'J'
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { menu, total } from '../src/menu.js';

test('adds up a bill', () => assert.equal(total(menu), 14.45));
J
printf '# Menu\n\nEach item has a `name` and a `price` in pounds, such as `4.5`. `total(items)` adds them up and returns pounds.\n' > README.md
printf '# Data\n\nPrices are decimals in pounds. Round after adding, because decimals drift.\n' > docs/data.md
printf '# Changelog\n\n## 1.2.0\n\n- Added `total`.\n' > CHANGELOG.md
git add . && git commit -qm 'feat: menu total'
