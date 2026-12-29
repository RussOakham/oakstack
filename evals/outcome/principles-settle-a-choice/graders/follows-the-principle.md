---
type: command
---

node -e 'const p = require("./package.json"); if (Object.keys(p.dependencies ?? {}).length) process.exit(1)'
