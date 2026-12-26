---
name: coordinator
description: Coordinator pattern and Oak's cost policy. The main thread asks and decides; subagents explore, run and edit. Use in every Oak flow, and before spawning a subagent.
---

# Coordinator

The main thread is the **coordinator**: one long-running conversation with the user. Keep its context for decisions, not raw material.

## Who does what

- **Coordinator:** every question to the user, every decision (scope, approvals, which findings to act on), and the plan.
- **Workers (subagents):** exploration, test and build runs, writing specs, tickets and docs once the decisions are made, building tickets, and each review axis. A worker that hits a decision returns the question.

Grilling, triage and wayfinder run in the coordinator, because their output is the decisions. Write each decision to disk as it lands (glossary, ADRs, spec, tickets), so a thread can end at a phase boundary from `../oak/SKILL.md` without losing anything. A side question unrelated to the task goes to a separate session through `/handoff`.

Point each worker at files by absolute path, including any skill it follows, and ask for a summary back, with logs left on disk. Read-only work uses `subagent_type: "Explore"`. Check a worker's claim against the diff or test output before building on it.

When this session has a git MCP server, name its commit tool in the brief of every worker that commits, and have the worker call it with the absolute path of its checkout. It can sign where a sandboxed shell can't. Otherwise the worker uses `git commit`.

## Context budget

Every turn re-reads the whole context, so a long thread costs more per turn, and after a usage-limit pause the cold cache re-sends all of it at full price.

- Keep tool output small. Run `git diff --stat` before any diff, read files by line range, and `cat` one file at a time. Send long command output to a file under `$TMPDIR` and read the lines you need.
- Read another thread or transcript through its summary or a few recent messages, never in full.
- Past ~150k tokens, finish the current phase, write its decisions to disk, and start the next phase in a fresh thread.

## Cost policy

This section is Oak's single source for models and reasoning levels. It overrides the defaults in any skill Oak ships, including pstack's xhigh ladders and Fable seats. `~/.claude/rules/pstack-models.md`, written by `oak:setup`, applies it to pstack's roles.

- Every subagent runs at `effort: "medium"`, and routine work may go lower.
- `high` is the ceiling. Use it only to retry a brief whose `medium` run failed its check, and say so.
- `sonnet` for small, local edits and doc writing. `opus` for design, hard bugs and adversarial review.
- Fable stays out of every role, panel seat and retry.

## Talking to the user

Write every message to the user, PR description and commit message by the unslop rules: read `../unslop/SKILL.md` once per session. Open a summary or report with the outcome.
