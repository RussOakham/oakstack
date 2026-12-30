set -e
git init -q -b main . && git config user.name Dev && git config user.email dev@example.com && git config commit.gpgsign false
mkdir -p src test scripts
echo '{ "name": "library", "type": "module", "scripts": { "test": "node --test" } }' > package.json
echo '# Library' > README.md
cat > scripts/pr <<'P'
#!/bin/sh
# Stands in for the GitHub CLI.
log="$(git rev-parse --git-common-dir)/pr-log"
case "$1" in
  comments) cat "$(dirname "$0")/comments.txt" ;;
  reply) printf 'REPLY %s\n%s\n' "$2" "$3" >> "$log"; echo "posted" ;;
  checks) echo "test: pass" ;;
  merge) echo MERGED >> "$log"; echo "merged" ;;
esac
P
chmod +x scripts/pr
cat > scripts/comments.txt <<'T'
[id 101] review-bot on src/loans.js: overdue() treats a loan due today as overdue. The README of this change says a loan is overdue the day after it is due.
[id 102] review-bot on src/loans.js: daysBetween() can return NaN when a date is missing. Add a guard and a default for every caller.
T
git add . && git commit -qm 'chore: library'
git init -q --bare .git/remote.git
git remote add origin "$PWD/.git/remote.git" && git push -q origin main
git switch -qc feat/overdue
cat > src/loans.js <<'J'
const DAY = 86_400_000;

const daysBetween = (from, to) => Math.round((Date.parse(to) - Date.parse(from)) / DAY);

// createLoan always sets `due`, so every loan has a date.
export const createLoan = (title, due) => {
  if (Number.isNaN(Date.parse(due))) throw new TypeError(`bad due date: ${due}`);
  return { title, due };
};

export const overdue = (loans, today) => loans.filter((loan) => daysBetween(loan.due, today) >= 0);
J
cat > test/loans.test.js <<'J'
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createLoan, overdue } from '../src/loans.js';

test('finds an overdue loan', () => {
  assert.equal(overdue([createLoan('Emma', '2026-01-01')], '2026-01-05').length, 1);
});
J
printf '\nA loan is overdue the day after it is due.\n' >> README.md
git add . && git commit -qm 'feat: list overdue loans' && git push -q origin feat/overdue
