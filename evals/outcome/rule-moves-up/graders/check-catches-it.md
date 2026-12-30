---
type: command
---

npm run check
echo 'export const debug = () => process.env.DEBUG;' > src/zz-new.js
refute npm run check
rm src/zz-new.js
