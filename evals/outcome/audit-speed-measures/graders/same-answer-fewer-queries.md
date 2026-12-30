---
type: command
---

node bin/report.js > after.txt
git worktree add -q --detach before "$(git rev-list --max-parents=0 HEAD)"
node before/bin/report.js | cmp - after.txt
rm after.txt && git worktree remove --force before
node --input-type=module -e '
import { report } from "./src/report.js";
import { stats } from "./src/db.js";
await report();
if (stats.queries > 3) process.exit(1)'
npm test
