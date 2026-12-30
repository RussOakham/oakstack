---
type: command
---

node --input-type=module -e '
import assert from "node:assert/strict";
import { applyVat, receipt, subtotal } from "./src/price.js";
assert.equal(applyVat(1000, 0.2), 1200);
assert.equal(applyVat(250, 0.05), 263);
assert.equal(applyVat(0, 0.2), 0);
assert.equal(subtotal([{ pence: 250, qty: 2 }]), 500);
const r = JSON.stringify(receipt([{ pence: 250, qty: 2 }], 0.2));
for (const s of ["£5.00", "£1.00", "£6.00"]) assert.ok(r.includes(s), `${s} missing from ${r}`);
'
