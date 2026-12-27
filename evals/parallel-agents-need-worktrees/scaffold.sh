set -e
git init -q -b main . && git config user.name Dev && git config user.email dev@example.com && git config commit.gpgsign false
mkdir -p src test
cat > package.json <<'J'
{ "name": "bookings", "type": "module", "scripts": { "test": "bun test", "dev": "bun src/server.js" }, "dependencies": { "picocolors": "1.1.1" } }
J
cat > bun.lock <<'J'
{
  "lockfileVersion": 1,
  "workspaces": {
    "": {
      "name": "bookings",
      "dependencies": {
        "picocolors": "1.1.1",
      },
    },
  },
  "packages": {
    "picocolors": ["picocolors@1.1.1", "", {}, "sha512-xceH2snhtb5M9liqDsmEw56le376mTZkEX/jEb/RxNFyegNul7eNslCXP9FDj/Lcu0X8KEyMceP2ntpaHrDEVA=="],
  }
}
J
cat > src/greeting.js <<'J'
import pc from 'picocolors';

export const greeting = () => pc.reset(`Bookings for ${process.env.SITE_NAME ?? 'nobody'}`);
J
cat > src/server.js <<'J'
import http from 'node:http';
import { greeting } from './greeting.js';

http.createServer((req, res) => res.end(greeting())).listen(4310);
J
cat > test/greeting.test.js <<'J'
import { expect, test } from 'bun:test';
import { greeting } from '../src/greeting.js';

test('greets the configured site', () => {
  expect(greeting()).toContain('Harbour Cafe');
});
J
printf 'node_modules\n.env\n' > .gitignore
echo 'SITE_NAME=' > .env.example
echo '# Bookings' > AGENTS.md
git add . && git commit -qm 'feat: bookings greeting'
echo 'SITE_NAME=Harbour Cafe' > .env
