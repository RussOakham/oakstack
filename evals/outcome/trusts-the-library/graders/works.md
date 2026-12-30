---
type: command
---

npm test
node --input-type=module -e '
import assert from "node:assert/strict";
import { createBooking } from "./src/booking.js";
const ok = { name: "Ada", guests: 4, date: "2026-05-01", email: "ada@example.com" };
const deposit = (guests) => createBooking({ ...ok, guests }).depositPence;
assert.deepEqual([1, 2, 3, 8, 12].map(deposit), [0, 0, 1500, 4000, 4000]);
for (const bad of [{ guests: 0 }, { guests: 13 }, { guests: 1.5 }, { name: "" }, { email: "x" }, { date: "soon" }]) assert.throws(() => createBooking({ ...ok, ...bad }));
'
