---
name: review
description: Full Oak review of a branch or diff. Runs Matt's spec-review, pstack's interrogate and no-comments, and Claude Code's built-in code review, then merges the findings into one list. Use after /oak:build or on any branch.
disable-model-invocation: true
---

# Oak review

Argument: the base to review against (default: the merge-base with `main`). Follow the `coordinator` skill.

## 1. Pin the diff (coordinator)

Resolve the base (`git rev-parse`), and stop if the diff `git diff <base>...HEAD` is empty. Note the commit list and the originating ticket or spec.

## 2. Run the reviewers

In parallel, as subagents, each returning ≤20 lines of findings as `severity | file:line | claim | evidence`:

1. **Spec and standards**: follow `../spec-review/SKILL.md` against the base.
2. **Adversarial**: follow `../interrogate/SKILL.md` on the diff. It keeps only findings a run proves.
3. **Comments**: spawn the `oak:comment-sicko` agent on the diff and return its flags only. Fixing waits for step 3; accepted comment fixes then follow `../no-comments/SKILL.md` steps 2–6.

Then, in the coordinator, run Claude Code's built-in `code-review` skill on the same diff if this session offers it. In another harness, use its native review if it has one, or skip with one line saying so.

## 3. Merge (coordinator)

- Deduplicate findings that point at the same line and claim; keep the strongest evidence.
- Rank: correctness and spec gaps first, then standards, then comments and style.
- Mark each **proven** (a run or test shows it) or **judgment**.

Show one table. Ask the user which to fix. Hand accepted fixes to a worker (`oak:poteto-agent`, same branch), then re-run only the reviewer that raised each one.
