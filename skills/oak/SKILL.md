---
name: oak
description: Oak Stack router. Shows the delivery flow and tells you which /oak skill to run next. Use when unsure where to start or what comes next.
disable-model-invocation: true
---

# Oak

Find where the user is in the flow below, then tell them the next command to type, with a one-line reason. If the repo has no `docs/agents/` folder, the first step is `/oak:setup`. Follow the `coordinator` skill throughout.

## The flow

| Phase | Skill | Use when |
|---|---|---|
| 0. Setup | `/oak:setup` | Once per repo, and once per device for models |
| 1. Wayfind | `/oak:wayfinder` | The effort is too big or foggy for one session |
| 2. Align | `/oak:grill-with-docs` | Any change worth more than a few lines. Builds `CONTEXT.md` and ADRs |
| 2a. Prototype | `/oak:prototype` | A question needs something runnable to answer |
| 3. Scope | `/oak:to-spec`, then `/oak:to-tickets` | Multi-session work. Skip for a one-ticket change |
| 4. Build | `/oak:build <ticket>` | Each ticket, in a fresh worker |
| 5. Review | `/oak:review [base]` | After each build, or any branch |
| 6. Ship | `/oak:poteto-mode open a pr` | Then `babysit` or `shipping` playbooks to land it |

Phases 1–3 stay in one coordinator window. Phase 4 starts fresh per ticket.

## Side doors

- Something broken: `/oak:diagnosing-bugs`, or `/oak:poteto-mode` with the bug.
- Incoming issues: `/oak:triage`.
- Understanding code: `/oak:how`, `/oak:why`, `/oak:explain`.
- Tidying architecture: `/oak:improve-codebase-architecture`.
- Unsure about pstack or Matt skills specifically: `/oak:poteto-help`, `/oak:ask-matt`. Oak replaces Matt's implement skills with `/oak:build`.
