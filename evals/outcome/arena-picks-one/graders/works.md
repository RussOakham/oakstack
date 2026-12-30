---
type: command
---

node --input-type=module -e '
import assert from "node:assert/strict";
import { diffTimetables } from "./src/diff.js";
const e = (id, route, stop, time) => ({ id, route, stop, time });
const before = [e("b", "7", "Station", "10:00"), e("a", "12A", "High St", "09:40"), e("c", "7", "Quay", "11:00")];
const after = [e("d", "7", "Mill", "12:00"), e("c", "7", "Quay", "11:00"), e("a", "12B", "High St", "09:45")];
const frozen = JSON.stringify([before, after]);
const plain = (x) => JSON.parse(JSON.stringify(x));
assert.deepEqual(plain(diffTimetables(before, after)), { added: [after[0]], removed: [before[0]], changed: [{ id: "a", fields: ["route", "time"] }] });
assert.deepEqual(plain(diffTimetables([], [])), { added: [], removed: [], changed: [] });
assert.equal(JSON.stringify([before, after]), frozen);
'
