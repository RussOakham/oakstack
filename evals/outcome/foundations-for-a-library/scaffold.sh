set -e
git init -q -b main . && git config user.name Dev && git config user.email dev@example.com && git config commit.gpgsign false
mkdir -p src test
echo '{ "name": "payslip", "version": "2.3.0", "type": "module", "exports": "./src/index.js", "scripts": { "test": "node --test" } }' > package.json
printf '# Payslip\n\nA JavaScript library that works out UK take-home pay: income tax, National Insurance and student loans. Payroll companies embed it, so a penny out is a support call. No I/O.\n' > README.md
cat > src/tax.js <<'J'
export const incomeTax = (pence, bands) =>
  bands.reduce((sum, { from, to = Infinity, rate }) => sum + Math.max(Math.min(pence, to) - from, 0) * rate, 0);
J
cat > src/index.js <<'J'
import { incomeTax } from './tax.js';

export const takeHome = (pence, { bands }) => pence - Math.round(incomeTax(pence, bands));
J
cat > test/index.test.js <<'J'
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { takeHome } from '../src/index.js';

test('taxes only the pay inside a band', () => {
  assert.equal(takeHome(200_000, { bands: [{ from: 100_000, rate: 0.2 }] }), 180_000);
});
J
echo 'Run `npm test` after a change.' > AGENTS.md
echo '@AGENTS.md' > CLAUDE.md
git add . && git commit -qm 'feat: take-home pay'
