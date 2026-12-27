---
name: setup
description: Oak phase 0. Sets up a repo for Oak Stack and, once per device, Oak's model rule. Use in a repo without docs/agents/, or when the user asks. Safe to re-run.
---

# Oak setup

Follow the `coordinator` skill. This thread asks the questions and reports; subagents read the setup skills and write the files.

## 1. Survey (one Explore subagent)

Brief it to return ≤15 lines covering:

- `git remote -v`, and whether `CLAUDE.md` or `AGENTS.md` exists with an `## Agent skills` section.
- Whether `docs/agents/`, `CONTEXT.md`, `CONTEXT-MAP.md`, `GLOSSARY.md`, `docs/adr/` exist.
- Monorepo signals (`pnpm-workspace.yaml`, `workspaces`, populated `packages/*`).
- Whether `~/.claude/rules/pstack-models.md` exists and matches the rule in step 4.
- Whether a project `verify-*` skill or formal verification skill exists.
- Lockfiles, submodules, env files (names only), and whether `scripts/worktree-setup.sh` exists.

Show the user what's present and what's missing in a short table.

## 2. Ask (coordinator)

Skip when `docs/agents/` exists and the user wants it kept. Otherwise ask these three in one message, each with its recommended answer:

1. Issue tracker: GitHub when the remote is GitHub, otherwise local markdown under `.scratch/`.
2. Triage labels: the defaults.
3. Domain docs: single context, unless the survey found a monorepo.

When only `CLAUDE.md` exists, add a fourth: move its content into a new `AGENTS.md` that `CLAUDE.md` imports (recommended), or keep `CLAUDE.md` as the only file.

## 3. Write the repo files (one worker subagent)

Brief a `general-purpose` worker (`model: "sonnet"`, `effort: "medium"`) to:

- Read `<abs path of ../setup-matt-pocock-skills/SKILL.md>` and follow it with the user's answers and the survey, asking nothing.
- Apply `<abs path of repo-files.md>` on top: Oak's instruction-file rules and the Oak block for `AGENTS.md`.
- Return ≤10 lines: each file written or changed, and anything skipped.

## 4. Device model rule

Oak fixes the models; this step replaces `setup-pstack`. `~/.claude/rules/pstack-models.md` must hold exactly this, with no frontmatter:

```
# pstack model configuration, written by /oak:setup. Oak cost policy: no Fable; medium reasoning; high only after a medium run fails.
# defaults: 3
# budget: small (medium)
feature, refactoring: opus medium
bug-fix: opus medium
perf-issue: opus medium
hillclimb: opus medium
judgment and prose: opus medium
arena runners: opus medium, sonnet medium, inherit-parent
arena cross-judge pool: opus medium, inherit-parent
swarm workers: opus medium
interrogate reviewers: opus medium, sonnet medium, inherit-parent
```

If it matches, skip. If it's missing, write it. If it differs, show the lines that differ and ask once whether to replace it (recommended) or keep the user's lines; kept lines still follow the coordinator's cost policy. If the write is blocked (a sandbox), give the user a `cat > ~/.claude/rules/pstack-models.md <<'EOF'` command with the content to paste.

## 5. Verification skills (offer, default later)

Skip any the survey found. Otherwise mention `/oak:create-verification-skill` and `/oak:create-formal-verification-skill` in one line each, and recommend **later**: each costs a full worker run, and it pays off once the repo has behaviour worth proving. Run one now only if the user asks.

## 6. Worktrees

Run `oak:worktrees` when the repo has a lockfile, submodules or env files and no `scripts/worktree-setup.sh`. Give its survey what step 1 already found.

## 7. Report

List what was written, what was skipped and why, and the next step: grilling the user's idea with `oak:grill-with-docs`, once the user says go.
