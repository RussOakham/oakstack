---
name: build
description: Oak phase 4. Builds one ticket test-first in a fresh worker sized to the ticket, then verifies it. Use to implement a ticket or a small spec.
---

# Oak build

Argument: a ticket (issue number, URL or `.scratch/` path), a ticket folder, a spec, or a plain description. With several tickets, build them in blocker order, one worker each.

Follow the `coordinator` skill. The coordinator sizes, briefs and verifies; workers write code and read `poteto-mode` and its playbooks, which the coordinator passes as paths.

## 1. Load the ticket (coordinator)

Read the ticket and its parent spec through the tracker in `docs/agents/issue-tracker.md` (no file → run `oak:setup` first). Note:

- The acceptance criteria and agreed test seams.
- Blocking tickets: refuse to start while a blocker is open, and say which.
- Terms from the glossary and constraints from ADRs that apply.

Restate the goal and the smallest change that meets it in two lines. Ask the user only if the ticket is ambiguous in a way the code can't settle.

## 2. Size it

**Small ticket:** the change touches at most 2 source files, adds no module or dependency, and should come to under ~100 changed lines, tests included. **Large ticket:** anything else, or when unsure.

## 3. Brief the worker

Common to both sizes:

- The goal, the ticket path, the spec path, the base branch.
- "Write tests first with the tdd skill at `<abs path of ../tdd/SKILL.md>`, at these seams: <seams>."
- "Commit on branch `<branch>`, one commit per red–green step at most. Leave the branch for review; the PR comes after it."
- "While you iterate, run only the test you're writing, by file or name. Run the full suite and each verification check the ticket names once, at the end. Break the code on purpose to prove a check only when you change that check."
- "Read each file once. After that, use grep or a line range, and `git diff --stat` before any full diff. Send long command output to a file under `$TMPDIR` and read the lines you need."
- Return, ≤20 lines: what changed (files), test results with the commands run, anything skipped, open questions.

**Small ticket:** spawn a `general-purpose` worker with `model: "sonnet"`.

**Large ticket:** spawn one `oak:poteto-agent` with the `model` from the `feature, refactoring` or `bug-fix` line in `~/.claude/rules/pstack-models.md` (`opus` by default). Add to the brief:

- First line: `Read <abs path of ../poteto-mode>/SKILL.md, then <abs path of ../poteto-mode>/worker.md, before anything else.` The absolute path stops the agent searching `~/.cursor/plugins/` for the skill.
- The playbook to follow: `<abs path of ../poteto-mode/playbooks/>` plus `feature.md`, `bug-fix.md` or `refactoring.md`.

Effort and retries follow the coordinator's cost policy. Several unblocked tickets that touch separate files may run as parallel workers, each with `isolation: "worktree"`:

- That needs `scripts/worktree-setup.sh` in the base branch. If it's missing, run `oak:worktrees` first.
- Add to each brief: "First create `<branch>` from `<base>`, because your worktree may start from the remote's default branch. Then run `bash scripts/worktree-setup.sh`. If it fails, stop and return the error."
- When the script can't run in a worker, for example because a sandbox blocks the package store, build the tickets one after another in this checkout.

## 4. Verify (coordinator)

Verify the report yourself: check the diff stat and rerun the test command it named. Anything failing goes back to a new worker with the failure, at most twice; then stop and tell the user.

## 5. Close

Update the ticket through the tracker (status, plus a short comment with the branch and commits). Tell the user what landed and the next ticket whose blockers are now clear. When no tickets remain, ask whether to start `oak:review` against the base recorded in the ticket folder.
