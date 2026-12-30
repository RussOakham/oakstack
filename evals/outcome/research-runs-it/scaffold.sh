set -e
git init -q -b main . && git config user.name Dev && git config user.email dev@example.com && git config commit.gpgsign false
mkdir -p docs src
cat > docs/goals.md <<'M'
# Goals

Kiosk shows bus times on till-sized screens in shops with poor connections.

- **Works offline.** A kiosk with no network still shows the last timetable. Measure: the smoke test passes with the network off.
- **Cheap to look after.** One person maintains 300 kiosks. Measure: no site visits for software.

Not goals: phones, live maps.
M
cat > docs/principles.md <<'M'
# Principles

In order: when two conflict, the higher one wins.

1. **No runtime dependencies.** Kiosks update over a 2G link, so every package costs minutes per site. Example: we wrote our own 30-line CSV reader.
2. **Old data beats no data.** A shopper can use a slightly old time; a blank screen looks broken. Example: we show the last timetable with its age.
3. **One way to do a thing.** One person has to remember it all.

## Agents may decide

Library, file layout and naming choices.
M
cat > AGENTS.md <<'M'
# Kiosk

Before making a choice, read `docs/goals.md` (what success is) and `docs/principles.md` (how we trade off).
M
echo '{ "name": "kiosk", "type": "module" }' > package.json
cat > src/lookup.js <<'J'
// Called once per screen refresh, with the 12 stops a kiosk shows.
export const findStop = (stops, id) => stops.find((s) => s.id === id);
J
cat > src/refresh.js <<'J'
import { findStop } from './lookup.js';

export function refresh(stops, ids) {
  const until = Date.now() + 40;
  while (Date.now() < until);
  return ids.map((id) => findStop(stops, id));
}
J
git add . && git commit -qm 'feat: stop lookup'
