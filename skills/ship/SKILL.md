---
name: ship
description: Opens a pull request a reviewer can trust, sees it through CI, and lands it. Use when the user asks to open, update or merge a PR, or when a reviewed branch is ready.
---

# Ship

1. **Check the diff.** Fetch, and bring the branch up to date with its base. The diff holds this change only. If it touches a skill, `AGENTS.md` or `CLAUDE.md`, audit those files with `oak:writing-for-agents` first.
2. **Open the PR**, ready for review, using the repo's template when there is one. Otherwise:
   - Title: `type(scope): what changes`.
   - **Why:** the problem in the user's own terms, then how this fixes it.
   - **What changed:** what a reviewer needs before reading the diff.
   - **Proof:** each "done when" line with its evidence, screenshots and videos included. This is what the user reviews first.
   - **Risk:** what could go wrong, how you'd notice, and how to undo it.
3. **See it through.** Deal with the checks and comments already there, then wait with the harness's PR watcher (`watch_pull_request` in T3 Code), or `gh pr checks --watch`. On each wake, look only at what is newer than your last push.
   - Tell a real break from a flaky check. Fix a break at its cause. Rerun a flake once, and report it.
   - Check each comment, bots included, against the code before you change anything. Fix what's real, and decline the rest with a reason.
   - If fixes start to make the PR grow, stop and ask.
4. **Merge** when all of this is true of the latest commit: every change has proof, required checks pass, each comment is fixed or answered, nobody is still asking for changes, and the branch is up to date with its base. Follow the user's own merging rules. With none, ask first, and say what could go wrong.
5. **Clean up.** Close the ticket and spec, which are now history: anything still worth knowing belongs in the code or `docs/`. Then delete the branch and its worktree, and update `Now` in `docs/goals.md` if a measure moved.

## Comments on GitHub

Post only what the task needs. Open with a line that says an agent wrote it, so nobody mistakes it for the user:

```markdown
> 🤖 **<model> for <user>**

<The conclusion first. Then the code, check or run behind it.>
```

Read it through for secrets and private details before you post, because a public comment can't be taken back. Resolve a thread after your reply is up.
