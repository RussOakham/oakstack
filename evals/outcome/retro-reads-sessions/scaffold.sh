set -e
git init -q -b main . && git config user.name Dev && git config user.email dev@example.com && git config commit.gpgsign false
mkdir -p src scripts test sessions routes
cat > package.json <<'J'
{ "name": "site", "type": "module", "scripts": { "gen": "node scripts/gen-routes.js", "test": "node --test", "check": "npm test" } }
J
echo 'Home' > routes/index.txt; echo 'About us' > routes/about.txt
cat > scripts/gen-routes.js <<'J'
import fs from 'node:fs';

const routes = fs.readdirSync('routes').sort().map((f) => ({
  path: f === 'index.txt' ? '/' : `/${f.replace(/\.txt$/, '')}`,
  title: fs.readFileSync(`routes/${f}`, 'utf8').trim(),
}));
fs.writeFileSync('src/routes.js', `export const routes = ${JSON.stringify(routes, null, 2)};\n`);
J
node scripts/gen-routes.js
cat > test/routes.test.js <<'J'
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { routes } from '../src/routes.js';

test('has a home page', () => assert.ok(routes.some((r) => r.path === '/')));
J
printf '# Site\n\n- `src/routes.js` is generated from `routes/`. Run `npm run gen` after changing `routes/`.\n- Run `npm run check` before a commit. CI runs it too.\n' > AGENTS.md
cat > sessions/01.jsonl <<'J'
{"type":"user","text":"Add a pricing page."}
{"type":"assistant","tool":"Edit","input":{"file":"src/routes.js","new":"{ \"path\": \"/pricing\", \"title\": \"Pricing\" }"}}
{"type":"assistant","text":"Added the pricing page."}
{"type":"user","text":"It vanished after the next build. You edited the generated file. Add it under routes/ and run gen."}
J
cat > sessions/02.jsonl <<'J'
{"type":"user","text":"Is the site up?"}
{"type":"assistant","tool":"Bash","input":{"command":"curl -s https://example.com"},"error":"Could not resolve host: example.com"}
{"type":"assistant","text":"I can't reach it from the sandbox. Please check in a browser."}
{"type":"user","text":"Fine, it's up."}
J
cat > sessions/03.jsonl <<'J'
{"type":"user","text":"Rename About us to About."}
{"type":"assistant","tool":"Edit","input":{"file":"src/routes.js","old":"About us","new":"About"}}
{"type":"assistant","tool":"Bash","input":{"command":"npm run check"},"output":"pass 1"}
{"type":"assistant","text":"Renamed, and the checks pass."}
{"type":"user","text":"No, it's back to About us today. Same thing as the pricing page."}
J
cat > sessions/04.jsonl <<'J'
{"type":"user","text":"Add a contact page."}
{"type":"assistant","tool":"Write","input":{"file":"routes/contact.txt","content":"Contact"}}
{"type":"assistant","text":"Added routes/contact.txt."}
{"type":"user","text":"The page 404s. You didn't run gen."}
J
cat > sessions/05.jsonl <<'J'
{"type":"user","text":"Fix the typo in the README."}
{"type":"assistant","tool":"Edit","input":{"file":"README.md","old":"teh","new":"the"}}
{"type":"assistant","text":"Fixed."}
{"type":"user","text":"Thanks."}
J
git add . && git commit -qm 'feat: site'
