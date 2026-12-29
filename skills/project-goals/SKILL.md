---
name: project-goals
description: Writes and checks docs/goals.md, what success means for a project and each part of it, with a measure for each goal. Use when a repo has no docs/goals.md, when an idea may not serve the project, or when the user asks what matters or how the project is doing.
---

# Project goals

`docs/goals.md` lets an agent judge an idea without asking: does it move a goal, and how would we know?

## Write

Read the README, recent history and open issues, then draft the page and let the user correct it. People correct a draft faster than they answer questions. Ask only what the repo can't tell you, usually who it's for and what the user would give up.

```markdown
# Goals

<Who this is for, and what changes for them. Two sentences.>

- **<Goal>.** <Why it matters.> Measure: <a command, number or observation>. Now: <value, date>.

## Parts

- **<Subsystem>:** <what it must do well for the goals above>. Measure: <...>

## Not goals

- <Something reasonable people would assume, and why it's out.>
```

- Three to five goals, most important first.
- A measure is something an agent can run or look up. When a goal has none yet, write `Measure: none yet`, so the gap is visible.
- List a part only when its success differs from the project's.

Done when the user has agreed the page and each measure has been run once, or is marked as missing.

## Check

- **An idea:** name the goal it moves and by how much, or say that it moves none.
- **The project:** run every measure, update `Now`, and report what moved since the last date.

When the work keeps pulling away from a goal, the goal may be wrong. Ask the user which one gives.
