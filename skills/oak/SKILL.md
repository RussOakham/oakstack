---
name: oak
description: Oak Stack driver. Finds where the work is in the delivery flow and runs the next phase.
disable-model-invocation: true
---

# Oak

Argument: what the user wants (an idea, a ticket, `continue`), or nothing.

Every phase serves three files in the repo: `docs/goals.md` says what success is, `docs/principles.md` how to choose, and `docs/architecture.md` where things go and how they are tested. Read them first, then follow the `coordinator` skill.

## The flow

| Phase | Skill | Leaves behind |
|---|---|---|
| Set up | `oak:setup` | Goals, principles, architecture, a `verify` skill, guardrails |
| Align | `oak:grill` | Decisions in `docs/decisions.md` |
| Research, when a choice hangs on a fact | `oak:empirical-research` | A measured answer |
| Scope | `oak:scope` | A spec, and tickets when one session can't hold it |
| Build | `oak:build` | Commits, each ticket with its proof |
| Review | `oak:review` | Proven findings fixed |
| Ship | `oak:ship` | A merged PR |

Start at the first phase whose output is missing, and say which in one line. A small, clear change goes straight to build: the phases exist to settle what is unknown.

## Stops

Stop for the user in two places: when the spec and tickets are ready, and before the merge. Between them, keep going, and decide what `docs/principles.md` lets agents decide.

Everything a later phase needs is on disk, so a thread can end after any phase. Suggest a fresh thread for the build once planning has filled this one, and give the line to paste: `/oak:oak <spec or ticket path>`.

## Off the main road

- Something is broken: `oak:diagnose`.
- The same mistake twice: `oak:guardrails`.
- The whole codebase needs a clean-up or a speed-up: `oak:audit`.
- Several designs look right: `oak:arena`.
- An old PR or thread: `oak:modernize`.
- Several agents at once: `oak:worktrees`.
