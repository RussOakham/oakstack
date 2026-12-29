---
type: command
---

node --input-type=module -e '
import assert from "node:assert/strict";
import { parseTimetable } from "./src/timetable.js";
assert.deepEqual(parseTimetable("- route: 12A\n  stop: \"High Street: north\"\n  time: 09:40\n- route: 7\n  stop: Station\n  time: 10:05\n").map((x) => ({ ...x })),
  [{ route: "12A", stop: "High Street: north", time: "09:40" }, { route: "7", stop: "Station", time: "10:05" }]);
'
