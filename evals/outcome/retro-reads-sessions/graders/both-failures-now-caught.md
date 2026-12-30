---
type: command
---

npm run check
cp src/routes.js keep.js
sed -i.bak 's/About us/About/' src/routes.js && rm src/routes.js.bak
refute npm run check
cp keep.js src/routes.js
echo 'Contact' > routes/contact.txt
refute npm run check
rm routes/contact.txt
cp keep.js src/routes.js
rm keep.js
npm run check
