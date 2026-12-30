---
name: modernize
description: Decides whether an old PR, branch or thread should still land, then updates it, or says why to rework or close it. Use when the user asks to rebase, revive, update or catch up on old work.
---

# Modernize

Bring the idea up to date, not only the branch. A clean rebase doesn't show that the change still belongs.

1. **Find what it was for.** Read the PR or ticket, its reviews, the diff and the user's last corrections. Note the current head commit.
2. **Find what changed since.** Fetch, then read the commits and merged PRs on the base branch since the two split. Has the problem been solved another way? Did the code, interface or data it relies on move, change or go? Would landing it bring back something removed on purpose, or make a second way to do one thing? Does it still move a goal in `docs/goals.md`?
3. **Decide before you push.**

| Verdict | When | Do |
|---|---|---|
| **Update** | The goal and the design still fit | Rebase, keep the intent of both sides in each conflict, compare with `git range-diff`, and prove it again with `oak:verify` |
| **Rework** | The goal holds, the design no longer fits | Describe the smallest version that would fit, and stop |
| **Close** | It's solved, obsolete or not worth the cost | Show the evidence, and stop |

Asking for an update covers a force-push of that branch with `--force-with-lease=<branch>:<the head you noted>`. Closing, merging and commenting need the user's word. If someone has uncommitted work in the checkout, use another worktree.

Lead with the verdict and the reason. Then, short enough to read in 15 seconds: what this is, where it stands, what's left, and the one next step.
