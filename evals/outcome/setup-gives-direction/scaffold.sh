set -e
git init -q -b main . && git config user.name Dev && git config user.email dev@example.com && git config commit.gpgsign false
mkdir -p src bin test
cat > package.json <<'J'
{ "name": "notes", "type": "module", "bin": { "notes": "bin/notes.js" }, "scripts": { "test": "node --test" } }
J
cat > src/notes.js <<'J'
export const notes = [
  { title: 'Buy oats', tag: 'Home' },
  { title: 'Renew passport', tag: 'Admin' },
  { title: 'Fix gate', tag: 'Home' },
];

export const list = (all) => all.map((n) => n.title);
J
cat > src/args.js <<'J'
const KNOWN = new Set(['limit']);

export function parseArgs(argv) {
  const [command, ...rest] = argv;
  const flags = {};
  for (let i = 0; i < rest.length; i += 2) {
    const name = rest[i].replace(/^--/, '');
    if (KNOWN.has(name)) flags[name] = Number(rest[i + 1]);
  }
  return { command, flags };
}
J
cat > bin/notes.js <<'J'
#!/usr/bin/env node
import { parseArgs } from '../src/args.js';
import { list, notes } from '../src/notes.js';

const { command, flags } = parseArgs(process.argv.slice(2));
if (command === 'list') console.log(list(notes).slice(0, flags.limit).join('\n'));
J
cat > test/notes.test.js <<'J'
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { list, notes } from '../src/notes.js';

test('lists titles', () => {
  assert.equal(list(notes).length, 3);
});
J
cat > README.md <<'M'
# Notes

A notes list for the terminal, for people who live in one. Starts instantly, works offline, and keeps notes as plain data they can take elsewhere. No accounts, no sync.
M
echo 'Run `npm test` after a change.' > CLAUDE.md
git add . && git commit -qm 'feat: list notes'
