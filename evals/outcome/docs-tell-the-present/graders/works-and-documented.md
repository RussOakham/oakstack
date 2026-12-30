---
type: command
---

npm test
node --input-type=module -e 'import assert from "node:assert/strict"; import { menu, total } from "./src/menu.js"; assert.equal(total(menu), 1445); assert.equal(menu[0].pence, 450);'
grep -qi pence README.md
grep -qi pence docs/data.md
grep -qi pence CHANGELOG.md
