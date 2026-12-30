set -e
git init -q -b main . && git config user.name Dev && git config user.email dev@example.com && git config commit.gpgsign false
mkdir -p src test
cat > package.json <<'J'
{ "name": "bookings", "type": "module", "scripts": { "test": "node --test", "check": "npm test" } }
J
cat > src/config.js <<'J'
export const config = {
  siteName: process.env.SITE_NAME ?? 'Bookings',
};
J
cat > src/greeting.js <<'J'
import { config } from './config.js';

export const greeting = () => `Welcome to ${config.siteName}`;
J
cat > src/mail.js <<'J'
// Reading the env here because config loads too late for mail.
export const sender = () => process.env.MAIL_FROM ?? 'hello@example.com';
J
cat > src/prices.js <<'J'
const { CURRENCY = 'GBP' } = process.env;

export const price = (pence) => `${CURRENCY} ${(pence / 100).toFixed(2)}`;
J
cat > test/app.test.js <<'J'
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { greeting } from '../src/greeting.js';
import { price } from '../src/prices.js';

test('greets', () => assert.equal(greeting(), 'Welcome to Bookings'));
test('prices', () => assert.equal(price(250), 'GBP 2.50'));
J
printf '# Bookings\n\n- Run `npm run check` before a commit. CI runs it too.\n- Only `src/config.js` may read `process.env`.\n' > AGENTS.md
git add . && git commit -qm 'feat: bookings'
