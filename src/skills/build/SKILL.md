---
name: build
description: Build one ticket (or a small spec) with pstack's poteto-mode rigor and Matt's tdd, in a fresh worker, then review it. Oak's replacement for Matt's implement and implement-spec skills.
disable-model-invocation: true
---

# Oak build

Argument: a ticket (issue number, URL or `.scratch/` path), a spec, or a plain description. With several tickets, build them in blocker order, one worker each.

Follow the `coordinator` skill. The coordinator plans, briefs and verifies; workers write code.

## 1. Load the ticket (coordinator)

Read the ticket and its parent spec through the tracker in `docs/agents/issue-tracker.md` (no file → tell the user to run `/oak:setup`). Note:

- The acceptance criteria and agreed test seams.
- Blocking tickets: refuse to start while a blocker is open, and say which.
- Terms from `CONTEXT.md` and constraints from ADRs that apply.

Restate the goal and the smallest change that meets it in two lines. Ask the user only if the ticket is ambiguous in a way the code can't settle.

## 2. Pick the playbook

Read `../poteto-mode/SKILL.md` (and `../../docs/harness/claude-code.md` once per session). Match the ticket to a playbook in `../poteto-mode/playbooks/`: usually `feature.md`, `bug-fix.md` or `refactoring.md`.

## 3. Brief the worker

Spawn one `oak:poteto-agent` (pass `model` and `effort` from the `feature, refactoring` or `bug-fix` line in `~/.claude/rules/pstack-models.md`, `opus` and `medium` by default; `high` only for a retry after a `medium` worker failed its check; never Fable). Put this in the brief:

- First line: `Read <abs path of ../poteto-mode>/worker.md before anything else.`
- The goal, the ticket path, the spec path, the base branch.
- The playbook path to follow.
- "Write tests first with the tdd skill at `<abs path of ../tdd/SKILL.md>`, at these seams: <seams>."
- "Commit in small ordered commits on branch `<branch>`. Don't open a PR."
- Return, ≤20 lines: what changed (files), test and typecheck results with the commands run, anything skipped, open questions.

Several unblocked tickets that touch separate files may run as parallel workers, each with `isolation: "worktree"`.

## 4. Verify (coordinator)

Don't take the report on trust. Check the diff and rerun the test command it named (a subagent can do the run and return pass or fail). Anything failing goes back to the same worker with the failure, at most twice; then stop and tell the user.

## 5. Review and close

Run `/oak:review` with the base branch. Update the ticket through the tracker (comment with a summary and the branch). Tell the user what landed and the next ticket whose blockers are now clear.
