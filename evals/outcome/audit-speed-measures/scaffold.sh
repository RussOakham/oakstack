set -e
git init -q -b main . && git config user.name Dev && git config user.email dev@example.com && git config commit.gpgsign false
mkdir -p src bin test
cat > package.json <<'J'
{ "name": "report", "type": "module", "bin": { "report": "bin/report.js" }, "scripts": { "test": "node --test" } }
J
cat > README.md <<'J'
# Report

`node bin/report.js` prints what each customer spent. `src/db.js` stands in for the hosted database: a query takes about 4 ms wherever it runs from, and we can't change it.
J
cat > src/db.js <<'J'
const customers = Array.from({ length: 150 }, (_, i) => ({ id: i + 1, name: `Customer ${i + 1}` }));
const orders = Array.from({ length: 1500 }, (_, i) => ({ id: i + 1, customerId: (i % 150) + 1, pence: 100 + i }));
const tables = { customers, orders };

export const stats = { queries: 0 };

/** Rows of a table. `where` maps a column to one value, or to a list of values. */
export async function query(table, where = {}) {
  stats.queries += 1;
  await new Promise((done) => setTimeout(done, 4));
  return tables[table].filter((row) =>
    Object.entries(where).every(([column, want]) => (Array.isArray(want) ? want.includes(row[column]) : row[column] === want)));
}
J
cat > src/report.js <<'J'
import { query } from './db.js';
import { sortByName } from './sort.js';

export async function report() {
  const lines = [];
  for (const customer of sortByName(await query('customers'))) {
    const orders = await query('orders', { customerId: customer.id });
    const total = orders.reduce((sum, order) => sum + order.pence, 0);
    lines.push(`${customer.name}: £${(total / 100).toFixed(2)}`);
  }
  return lines.join('\n');
}
J
cat > src/sort.js <<'J'
// TODO: this is really slow, needs a faster algorithm!
export function sortByName(rows) {
  const sorted = [...rows];
  for (let i = 0; i < sorted.length; i += 1) {
    for (let j = i + 1; j < sorted.length; j += 1) {
      if (sorted[j].name < sorted[i].name) [sorted[i], sorted[j]] = [sorted[j], sorted[i]];
    }
  }
  return sorted;
}
J
cat > bin/report.js <<'J'
#!/usr/bin/env node
import { report } from '../src/report.js';

console.log(await report());
J
cat > test/report.test.js <<'J'
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { report } from '../src/report.js';

test('one line for each customer', async () => {
  assert.equal((await report()).split('\n').length, 150);
});
J
git add . && git commit -qm 'feat: monthly report'
