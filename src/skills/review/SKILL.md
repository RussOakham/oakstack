---
name: review
description: Oak phase 5. Reviews a branch in one pass, merges every reviewer's findings into one table, and runs one fix round. Use after builds, or on any branch the user wants reviewed.
---

# Oak review

Argument: the base to review against (default: the base recorded in the ticket folder, else the merge-base with `main`). Follow the `coordinator` skill.

One pass, one fix round. Review costs more than the build when it loops, so a second round waits for the user's go-ahead.

## 1. Pin the diff (coordinator)

Resolve the base with `git rev-parse`. Stop if `git diff <base>...HEAD` is empty. Note the commit count, `git diff --shortstat <base>...HEAD`, and the originating ticket or spec. A **small diff** is under ~300 changed lines; anything else is a **large diff**.

## 2. Run the reviewers once

In parallel, as subagents under the coordinator's cost policy. Give each reviewer the base, the `--shortstat` and the file list, not the diff text: it reads `git diff <base>...HEAD -- <file>` one file at a time. Each returns ≤20 lines of findings as `severity | file:line | claim | evidence`:

1. **Spec and standards** (one `general-purpose` worker, `model: "sonnet"`): follow `<abs path of ../spec-review/SKILL.md>` against the base, doing both axes yourself in this one agent, one after the other.
2. **Adversarial:**
   - Small diff: one `general-purpose` adversary (`model: "opus"`) with the adversary brief from `<abs path of ../interrogate/SKILL.md>`. It works in its own copy of the repo under `$TMPDIR` and keeps only findings a run proves.
   - Large diff: follow `../interrogate/SKILL.md` in full, with the panel from the `interrogate reviewers` line.
3. **Comments:** the `oak:comment-sicko` agent on the diff, flags only. It runs once per review; accepted comment fixes follow `../no-comments/SKILL.md` steps 2–6 in the fix worker.

Then, in the coordinator, run Claude Code's built-in `code-review` skill whenever this session offers it. It is a standard part of the review job, so start it without asking the user. Run it once per job, here; step 4 checks the fixes with tests and repros instead. Use args `medium` plus: `review every change in git diff <base>...HEAD, all <N> commits since <base>, not the single commit <base>`. If its report covers only one commit, keep its findings that still hold at HEAD and note the gap in the merged table. In another harness, use its native review if it has one, or skip with one line saying so.

## 3. Merge (coordinator)

- Deduplicate findings that point at the same line and claim; keep the strongest evidence.
- Rank: correctness and spec gaps first, then standards, then comments and style.
- Mark each **proven** (a run or test shows it) or **judgment**.

Show one table and ask which to fix, grouped so one choice covers several findings.

## 4. One fix round

Hand all accepted fixes to one worker on the same branch: `general-purpose` with `model: "sonnet"` when every fix is small and local, else `oak:poteto-agent` with `model: "opus"`. Its brief lists each finding with file:line and the expected fix, and asks for one commit per finding and a ≤20-line return.

Verify in the coordinator: rerun the tests, and rerun the repro of each **proven** finding to show it's gone. That closes the round. New problems the fix worker reports go to the user as follow-ups, and a second round starts only when the user asks for one.

## 5. Report

When the branch has tickets, add `Reviewed: <HEAD commit>` where the review base is recorded (the ticket folder's `README.md` or the first ticket), so `/oak:oak continue` in a new thread goes on to ship. Then report:

The fixed findings, the follow-ups left, and the next step: `/oak:poteto-mode open a pr` when the repo has a remote, else merging the branch.
