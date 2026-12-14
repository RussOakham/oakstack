---
name: build
description: Oak phase 4. Builds one ticket test-first in a fresh worker, sized to the ticket, and verifies it. Oak's replacement for Matt's implement and implement-spec skills. Run when the user or /oak:oak asks.
---

# Oak build

Argument: a ticket (issue number, URL or `.scratch/` path), a ticket folder, a spec, or a plain description. With several tickets, build them in blocker order, one worker each.

Follow the `coordinator` skill. The coordinator sizes, briefs and verifies; workers write code. Don't read `poteto-mode` or its playbooks here; the worker does.

## 1. Load the ticket (coordinator)

Read the ticket and its parent spec through the tracker in `docs/agents/issue-tracker.md` (no file → run `oak:setup` first). Note:

- The acceptance criteria and agreed test seams.
- Blocking tickets: refuse to start while a blocker is open, and say which.
- Terms from the glossary and constraints from ADRs that apply.

Restate the goal and the smallest change that meets it in two lines. Ask the user only if the ticket is ambiguous in a way the code can't settle.

## 2. Size it

**Small:** the change touches at most 2 source files, adds no module or dependency, and should come to under ~100 changed lines, tests included. **Large:** anything else, or when unsure.

## 3. Brief the worker

Common to both sizes:

- The goal, the ticket path, the spec path, the base branch.
- "Write tests first with the tdd skill at `<abs path of ../tdd/SKILL.md>`, at these seams: <seams>."
- "Commit on branch `<branch>`, one commit per red–green step at most. Don't open a PR."
- "Run each project verification check the ticket names once, at the end. Break the code on purpose to prove a check only when you change that check."
- Return, ≤20 lines: what changed (files), test results with the commands run, anything skipped, open questions.

**Small:** spawn a `general-purpose` worker with `model: "sonnet"` and `effort: "medium"`.

**Large:** spawn one `oak:poteto-agent` with the `model` from the `feature, refactoring` or `bug-fix` line in `~/.claude/rules/pstack-models.md` (`opus` by default) and `effort: "medium"`. Add to the brief:

- First line: `Read <abs path of ../poteto-mode>/worker.md before anything else.`
- The playbook to follow: `<abs path of ../poteto-mode/playbooks/>` plus `feature.md`, `bug-fix.md` or `refactoring.md`.

Never Fable. `high` only for a retry after a `medium` worker failed its check. Several unblocked tickets that touch separate files may run as parallel workers, each with `isolation: "worktree"`.

## 4. Verify (coordinator)

Don't take the report on trust. Check the diff stat and rerun the test command it named. Anything failing goes back to a new worker with the failure, at most twice (the second time at `high`); then stop and tell the user.

## 5. Close

Update the ticket through the tracker (status, plus a short comment with the branch and commits). Tell the user what landed and the next ticket whose blockers are now clear. When no tickets remain, the next phase is `oak:review` against the base recorded in the ticket folder, behind the usual gate.
