---
name: setup
description: Set up a repo (and, once per device, the model choices) for Oak Stack. Runs Matt's repo setup and pstack's model setup in one pass. Safe to re-run.
disable-model-invocation: true
---

# Oak setup

Follow the `coordinator` skill: the user answers questions here; exploration goes to an `Explore` subagent.

## 1. Survey (one Explore subagent)

Brief it to return ≤15 lines covering:

- `git remote -v`, and whether `CLAUDE.md` or `AGENTS.md` exists with an `## Agent skills` section.
- Whether `docs/agents/`, `CONTEXT.md`, `CONTEXT-MAP.md`, `docs/adr/` exist.
- Monorepo signals (`pnpm-workspace.yaml`, `workspaces`, populated `packages/*`).
- Whether `~/.claude/rules/pstack-models.md` exists, and its `# budget` and `# defaults` lines.
- Whether a project `verify-*` skill or formal verification skill exists.

Show the user what's present and what's missing in a short table.

## 2. Repo setup

If `docs/agents/` is missing or the user wants to change it, read `../setup-matt-pocock-skills/SKILL.md` and follow it, using the survey instead of re-exploring. Recommended answers: the GitHub tracker when the remote is GitHub, otherwise local markdown; default triage labels; single-context domain docs.

**Instruction files: Oak overrides that skill's "Pick the file to edit" step. Don't ask the user which file.** `AGENTS.md` holds the instructions, so every harness reads one source; `CLAUDE.md` only imports it:

| The repo has | Do |
|---|---|
| Neither | Create `AGENTS.md` with the `## Agent skills` block. Create `CLAUDE.md` containing only `@AGENTS.md`. |
| `AGENTS.md` only | Edit `AGENTS.md`. Create `CLAUDE.md` containing only `@AGENTS.md`. |
| Both | Edit `AGENTS.md`. If `CLAUDE.md` has no `@AGENTS.md` line, add it as the first line; leave the rest of `CLAUDE.md` alone. |
| `CLAUDE.md` only | Ask once: move its content into a new `AGENTS.md` and replace it with `@AGENTS.md` (recommended), or keep `CLAUDE.md` as the only file and edit it. |

`CLAUDE.md` keeps only Claude-specific notes, below the import. Claude Code reads an imported `AGENTS.md` once, even when it also loads `AGENTS.md` directly.

Then add this under `## Agent skills` in `AGENTS.md`:

```markdown
### Oak Stack

This repo uses Oak Stack. Start with `/oak:oak`. The main thread coordinates; subagents do exploration and edits (see the `coordinator` skill).
```

## 3. Device setup (models)

Skip when `~/.claude/rules/pstack-models.md` exists with a `# defaults: 3` line and the user doesn't want changes. Otherwise read `../setup-pstack/SKILL.md` and follow it through its step 6 only. Its verification offers come next, once.

## 4. Verification (offer once each)

Skip any the survey found. Otherwise offer `/oak:create-verification-skill`, then `/oak:create-formal-verification-skill`, as `../setup-pstack/SKILL.md` steps 7–8 describe.

## 5. Report

List what was written, what was skipped and why, and the next command: `/oak:oak`.
