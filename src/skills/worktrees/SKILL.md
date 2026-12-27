---
name: worktrees
description: Makes a repo ready for isolated worktrees, whatever its stack. One setup script gives each new worktree its packages, env files and generated code from shared caches. Use before creating a git worktree in a repo without `scripts/worktree-setup.sh`, when a repo needs to run several agents or branches at once, or when a worktree is missing packages or env files.
---

# Worktrees

A git worktree holds only tracked files. This skill gives the repo one committed script, `scripts/worktree-setup.sh`, that supplies the rest, then proves it on real worktrees.

Follow the `coordinator` skill: subagents survey, write and test; this thread plans, asks and reports.

## When the user asked for a worktree

Check for `scripts/worktree-setup.sh` on the branch the worktree will start from.

- **It's there:** create the worktree, run the script in it, and stop here.
- **It's missing:** ask before creating anything. Name what a new worktree would lack, such as packages or `.env`, and offer two choices: prepare the repo first (recommended), or create a plain worktree now. End your turn on that question.
  - **Prepare:** do steps 1 to 6, then create the worktree they asked for and run the script in it. Until the preparation is merged, start the worktree from its branch.
  - **Plain:** create it, and say what they need to install or copy by hand.
- **It's missing and the repo needs nothing:** no lockfile, submodules, generated code or untracked files to run. Create the worktree.

In every other case, start at step 1: calling this skill to prepare a repo is the go-ahead.

## 1. Assess (one Explore subagent)

Brief it to return, in ≤25 lines:

- **Packages:** every lockfile, nested ones included, with its package manager and pinned version. More than one lockfile for the same folder is a question for the user.
- **Already there:** `scripts/worktree-setup.sh`, `.worktreeinclude`, or any setup or bootstrap script, and what each does.
- **Untracked files the repo needs to run:** env files and local config, from `.gitignore`, `.env.example` and the code that loads them. File names only; leave their contents unread.
- **Generated code** the build or tests need, and the command that makes it.
- **Submodules** and Git LFS.
- **Shared state** that two running worktrees would fight over: fixed ports, databases, Docker Compose project names, lock files, absolute paths.
- **Checks:** the commands for the tests and the build.

Done when each bullet has an answer, "none" included.

## 2. Plan

Read [stacks.md](stacks.md) for each package manager found. Show the user a table: what a new worktree is missing, how the script will supply it, and which files change.

Then carry on, unless one of these applies. Ask them together, each with a recommendation:

- An env file might point at production or hold credentials that parallel agents shouldn't share.
- Shared state needs a code change, such as reading a port from the environment.
- The repo already has a setup script that does part of this: extend it (recommended) or replace it.

## 3. Write (one worker subagent)

Work on a branch, and commit there: a new worktree only sees committed files. Brief the worker to:

- Copy [worktree-setup.sh](worktree-setup.sh) to `scripts/worktree-setup.sh`. Fill in the install commands from `stacks.md` and the generate commands from the survey, and delete the sections the repo doesn't need.
- List the untracked files in `.worktreeinclude`, in `.gitignore` syntax. Claude Code reads that file too.
- Apply the shared-store setting from `stacks.md` in a commit of its own, so it can be reverted alone.
- Add this to `AGENTS.md` (or `CLAUDE.md` when it's the only instruction file), with one more line for any shared state left over:

```markdown
### Worktrees

In a new worktree, run `bash scripts/worktree-setup.sh` before anything else. It is safe to re-run. When a worktree starts to need something new, add it to that script.
```

## 4. Prove (one worker subagent)

1. Run the tests in the main checkout, to know what already fails.
2. Add two throwaway worktrees from the branch, outside the repo folder. Time the script in each. The first may fill the cache; the second is the number that counts.
3. In both, run the tests and the build. When the survey found shared state, run both worktrees at the same time.
4. Run the script again in one: it should succeed and change nothing. `git status` should be clean in both.
5. Confirm that packages come from the shared store, with the check in `stacks.md`.
6. Remove both worktrees with `git worktree remove`, and delete their branches.

If something passes in the main checkout and fails in a worktree, fix the script. If only the shared-store setting breaks it, revert that commit: a working install beats a smaller one.

**Blocked by a sandbox:** package managers keep their store in the home folder, and a sandboxed install then fails with an error such as `Operation not permitted`. Keep the store where it is and the sandbox as it is. Give the user one command that runs steps 2 to 5 in their own terminal, and mark the repo unproven until they paste the result.

## 5. Connect

The script has to run when a worktree appears, outside any agent sandbox where possible:

- **T3 Code:** the user adds `bash scripts/worktree-setup.sh` to the project's scripts and sets it to run when a worktree is created.
- **Claude Code and other harnesses:** the agent runs it, from the `AGENTS.md` line. `oak:build` adds it to the brief of each worker that gets its own worktree.

## 6. Report

Give the setup time and the space per worktree, what was proven and what wasn't, any shared state that still stops two worktrees running together, and the step in T3 Code if they use it. The branch then goes through the repo's normal review.
