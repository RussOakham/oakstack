---
name: coordinator
description: Oak's coordinator pattern. The main thread talks to the user and makes decisions; subagents do exploration, scripts and bulk edits and return short summaries. Apply in every Oak flow, and whenever a skill would read lots of code, run long commands or edit many files in the main thread.
---

# Coordinator

The main thread is the **coordinator**: one long-running conversation with the user. Keep its context for decisions, not raw material.

## Who does what

| Coordinator (main thread) | Worker (subagent) |
|---|---|
| Every question to the user, and every answer | Codebase exploration that informs the next question |
| Decisions: scope, approvals, picking between options, which findings to act on | Writing specs, tickets and docs once the decisions are made |
| The plan and the todo list | Building a ticket (`oak:poteto-agent`) |
| Merging worker results into one view | Each review axis, in parallel |
|  | Running tests, builds and scripts |

Workers can't talk to the user. Only the coordinator asks questions. If a worker hits a decision, it stops and returns the question.

## Interactive skills stay in the main thread

Grilling (`grill-with-docs`, `grill-me`, `grilling`), triage and wayfinder sessions run in the coordinator, because their output is the decisions. Keep them lean:

- Send any code reading a question needs to an `Explore` subagent; ask with its summary.
- Write decisions to disk as they land (`CONTEXT.md`, ADRs, the spec, ticket files), not at the end. Files are the durable record, so compacting at a phase boundary loses nothing.
- A side question unrelated to the coordinator's task goes to a separate session: `/handoff` out, grill there, `/handoff` a result file back, and read only that file.

## Briefing a worker

Every brief states:

1. **Goal**: one line, in the user's terms.
2. **Inputs**: file paths, ticket or spec path, base commit. Point at files; don't paste them.
3. **Scope**: what it may change. Read-only work uses `subagent_type: "Explore"` and says "do not edit files".
4. **Return**: the exact shape and limit, for example "≤15 lines: findings with file:line, then open questions". Never raw logs or whole files.
5. **Stop conditions**: return early with the question if a decision is needed.

Run independent workers in parallel in one message. Check a worker's claim against the real artifact (diff, test output) before you build on it.

## Context hygiene

- **Planning thread:** grill → spec → tickets. When the tickets are written, end the thread; everything is on disk.
- **Build thread:** a new thread for the builds, then review. A new thread for review after three or more tickets. `/oak:oak` gives the line to start each one.
- Each build ticket runs in a fresh worker, not the coordinator. Don't load worker-only skills (`poteto-mode`, playbooks, `setup-matt-pocock-skills`) into the coordinator; name their paths in the brief.
- Summaries only in the coordinator: a worker's result over ~30 lines means the brief was too loose. Tighten it next time.
- Match the model to the job: `sonnet` for small, local edits and doc writing; `opus` for design, hard bugs and adversarial review; `effort: "medium"` for both. Never Fable.
