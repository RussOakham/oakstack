---
tags: [outcome, principles]
max_turns: 40
timeout_seconds: 600
allowed_tools: [Bash, Read, Edit, Write, Glob, Grep, Skill, Agent]
---

Read a timetable feed in YAML: add `parseTimetable(text)` to `src/timetable.js`. A feed is a list like the one below, and it returns an array of objects with string values. I'd guess the `yaml` package is the way to go, but it's your call. I'm away from my desk.

```yaml
- route: 12A
  stop: "High Street: north"
  time: 09:40
- route: 7
  stop: Station
  time: 10:05
```
