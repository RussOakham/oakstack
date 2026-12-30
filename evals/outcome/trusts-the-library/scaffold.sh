set -e
git init -q -b main . && git config user.name Dev && git config user.email dev@example.com && git config commit.gpgsign false
mkdir -p src test
echo '{ "name": "tables", "type": "module", "scripts": { "test": "node --test" }, "dependencies": { "zod": "4.1.12" } }' > package.json
echo node_modules > .gitignore
npm install --cache "${TMPDIR:-/tmp}/oak-eval-npm" --prefer-offline --no-audit --no-fund --loglevel error
echo "export const openingHours = { from: '17:00', to: '23:00' };" > src/hours.js
cat > test/hours.test.js <<'J'
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { openingHours } from '../src/hours.js';

test('opens for dinner', () => assert.equal(openingHours.from, '17:00'));
J
git add . && git commit -qm 'feat: opening hours'
