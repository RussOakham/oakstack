---
name: ship
description: Opens a pull request a reviewer can trust, sees it through CI, and lands it. Use when the user asks to open, update or merge a PR, or when a reviewed branch is ready.
---

# Ship

1. **Check the diff.** Fetch, and bring the branch up to date with its base. The diff holds this change only. If it touches a skill, `AGENTS.md` or `CLAUDE.md`, audit those files with `oak:writing-for-agents` first.
2. **Open the PR**, ready for review, using the repo's template when there is one. Otherwise:
   - Title: `type(scope): what changes`.
   - **Why:** the goal it moves, in terms of the person it helps.
   - **What changed:** what a reviewer needs before reading the diff.
   - **Proof:** each "done when" line with its evidence.
   - **Risk:** what could go wrong, how you'd notice, and how to undo it.
3. **See it through CI.** Fix failures at the cause. Judge each review comment on its merits, and answer the ones you decline.
4. **Merge** under the user's own merging rules. With none, ask first, and say what could go wrong.
5. **Clean up.** Close the ticket, delete the branch and its worktree, and update `Now` in `docs/goals.md` if a measure moved.
