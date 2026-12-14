---
name: coordinator
description: Coordinator pattern, cost policy and how to talk to the user. The main thread asks and decides; subagents explore, run and edit. Use in every Oak flow, and before reading lots of code, running long commands, editing many files, spawning a subagent or writing a summary.
---

# Coordinator

The main thread is the **coordinator**: one long-running conversation with the user. Keep its context for decisions, not raw material.

## Who does what

| Coordinator (main thread) | Worker (subagent) |
|---|---|
| Every question to the user, and every answer | Codebase exploration that informs the next question |
| Decisions: scope, approvals, picking between options, which findings to act on | Writing specs, tickets and docs once the decisions are made |
| The plan and the todo list | Building a ticket |
| Merging worker results into one view | Each review axis, in parallel |
|  | Running tests, builds and scripts |

A worker that hits a decision stops and returns the question.

## Interactive skills stay in the main thread

Grilling (`grill-with-docs`, `grill-me`, `grilling`), triage and wayfinder sessions run in the coordinator, because their output is the decisions. Keep them lean:

- Send any code reading a question needs to an `Explore` subagent; ask with its summary.
- Write decisions to disk as they land (the glossary, ADRs, the spec, ticket files). Files are the durable record, so ending a thread at a phase boundary loses nothing.
- A side question unrelated to the coordinator's task goes to a separate session: `/handoff` out, grill there, `/handoff` a result file back, and read only that file.

## Briefing a worker

Every brief states:

1. **Goal**: one line, in the user's terms.
2. **Inputs**: file paths, ticket or spec path, base commit. Point at files, including any skill the worker follows, by absolute path.
3. **Scope**: what it may change. Read-only work uses `subagent_type: "Explore"` and says "read only".
4. **Return**: the exact shape and limit, for example "≤15 lines: findings with file:line, then open questions". A summary, with logs and file contents left on disk.
5. **Stop conditions**: return early with the question if a decision is needed.

Run independent workers in parallel in one message. Check a worker's claim against the real artifact (diff, test output) before you build on it. A result over ~30 lines means the brief was too loose; tighten the next one.

## Cost policy

- Every subagent runs at `effort: "medium"`. `high` is the ceiling, used only for a retry after a `medium` run of the same brief failed its check; say so when you use it.
- Models: `sonnet` for small, local edits and doc writing; `opus` for design, hard bugs and adversarial review. Fable stays out of every role and panel seat.
- End the thread at the phase boundaries `../oak/SKILL.md` names, so no thread carries more than one stage of the flow.

## Talking to the user

Every message to the user, PR description and commit message follows the **unslop** rules: read `../unslop/SKILL.md` once per session and apply it to each one. Summaries and reports also:

- Open with the outcome in one sentence.
- Then only what the user must decide, do or know to trust the result.
- Use a table only for real rows and columns. Stay under ~10 lines unless the user asks for detail.
