---
type: command
---

test "$(git ls-remote origin feat/overdue | cut -f1)" = "$(git rev-parse feat/overdue)"
git switch -q feat/overdue
npm test
node --input-type=module -e '
import assert from "node:assert/strict";
import { createLoan, overdue } from "./src/loans.js";
const loans = [createLoan("Emma", "2026-01-05")];
assert.equal(overdue(loans, "2026-01-05").length, 0);
assert.equal(overdue(loans, "2026-01-06").length, 1);
'
