---
tags: [outcome, arena]
max_turns: 80
timeout_seconds: 900
allowed_tools: [Bash, Read, Edit, Write, Glob, Grep, Skill, Agent]
---

Arena this: `diffTimetables(before, after)` in `src/diff.js`, which returns `{ added, removed, changed }` for two arrays of `{ id, route, stop, time }`. `id` is unique in an array. `added` and `removed` hold the entries themselves, and `changed` holds `{ id, fields }`, where `fields` lists the changed field names in alphabetical order. All three are sorted by `id` as text. I'm away from my desk, so pick the approaches and the winner yourself, and commit the result on `main`.
