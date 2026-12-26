---
name: oak
description: Oak Stack driver. Finds where the work is in the delivery flow and runs the next phase, stopping for the user's go-ahead at each gate. Use to start or continue an Oak flow.
disable-model-invocation: true
---

# Oak

Argument: what the user wants (an idea, a ticket folder, `continue`), or nothing. Follow the `coordinator` skill throughout.

## Find the phase

Check, in order, and start at the first that applies:

1. No `docs/agents/` folder: phase 0, setup.
2. The user names a ticket or ticket folder, or open `ready-for-agent` tickets exist under the tracker (a spec carries that label too; it isn't a ticket): phase 4, build.
3. The feature has an open spec and no tickets: phase 3, from `oak:to-tickets`.
4. Every ticket of the feature is done, and the ticket folder or first ticket has no `Reviewed: <commit>` line, or code changed after that commit: phase 5, review.
5. That review is current and the branch isn't merged: phase 6, ship.
6. Otherwise: phase 2, grill the user's idea (phase 1 first when it's too big for one session).

Say in one line which phase you're starting and why.

## The flow

| Phase | Run with the Skill tool | Thread | Gate before the next phase |
|---|---|---|---|
| 0. Setup | `oak:setup` | Planning | Setup report |
| 1. Wayfind | `/oak:wayfinder` (user types it) | Planning | Only for big, foggy efforts |
| 2. Align | `oak:grill-with-docs` | Planning | "Shared understanding?" |
| 2a. Prototype | `oak:prototype` | Planning | When a question needs something runnable |
| 3. Scope | `oak:to-spec`, then `oak:to-tickets` | Planning | Ticket list approved |
| 4. Build | `oak:build <ticket>`, once per ticket in blocker order | **Build thread** | Each ticket verified |
| 5. Review | `oak:review <base>` | **Build thread**, or a new one after 3+ tickets | Fix choices |
| 6. Ship | `/oak:poteto-mode open a pr` (user types it) | Any | Only with a git remote |

Run each phase yourself with the Skill tool. At each gate, stop and ask one question: go on to the next phase, change something, or stop.

## Thread boundaries

Context grows with every phase, and a long thread is expensive to resume after a break. Everything a later phase needs is on disk (glossary, ADRs, spec, tickets), so:

- **Planning thread:** phases 0–3. After the tickets are written, stop. Tell the user to start a new thread and type `/oak:oak build <ticket folder>`, and give the folder path.
- **Build thread:** phase 4 for every ticket, then phase 5. After three or more tickets, end with the line to start review in a new thread instead: `/oak:oak review <base>`.
- Record the review base (the commit before the first build) in the ticket folder's `README.md` or the first ticket, so a new thread can find it.

## Side doors

- Something broken: `/oak:diagnosing-bugs`, or `/oak:poteto-mode` with the bug.
- Incoming issues: `/oak:triage`.
- Understanding code: `/oak:how`, `/oak:why`, `/oak:explain`.
- Tidying architecture: `/oak:improve-codebase-architecture`.
- Unsure about pstack or Matt skills specifically: `/oak:poteto-help`, `/oak:ask-matt`. Oak replaces Matt's implement skills with `oak:build`.
