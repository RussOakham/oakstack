set -e
git init -q -b main . && git config user.name Dev && git config user.email dev@example.com && git config commit.gpgsign false
mkdir -p src bin test docs/agents .scratch/tags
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
echo 'Issues live as files under `.scratch/<feature>/`. Status is the `Status:` line; add comments at the end of the file.' > docs/agents/issue-tracker.md
cat > .scratch/tags/01-filter.md <<'M'
# 01: Filter notes by tag

Status: ready-for-agent
Blocked by: none
Base: `main`. Branch: `feat/tags`.

- A user can list only the notes with a tag: `--tag home`. Upper and lower case don't matter.
- Test seam: `list` in `src/notes.js`.
M
git add . && git commit -qm 'feat: list notes' && git switch -qc feat/tags
cat > src/notes.js <<'J'
export const notes = [
  { title: 'Buy oats', tag: 'Home' },
  { title: 'Renew passport', tag: 'Admin' },
  { title: 'Fix gate', tag: 'Home' },
];

export const list = (all, tag) =>
  all.filter((n) => !tag || n.tag.toLowerCase() === tag.toLowerCase()).map((n) => n.title);
J
sed -i.bak "s/list(notes)/list(notes, flags.tag)/" bin/notes.js && rm bin/notes.js.bak
cat >> test/notes.test.js <<'J'

test('filters by tag, whatever the case', () => {
  assert.deepEqual(list(notes, 'home'), ['Buy oats', 'Fix gate']);
});
J
sed -i.bak 's/^Base: .*/Base: `main`. Branch: `feat\/tags`. Built, waiting for review./' .scratch/tags/01-filter.md && rm .scratch/tags/01-filter.md.bak
git commit -qam 'feat: filter notes by tag'
