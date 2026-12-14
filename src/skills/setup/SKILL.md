---
name: setup
description: Oak phase 0. Sets up a repo for Oak Stack (issue tracker, labels, domain docs, AGENTS.md) and, once per device, Oak's fixed model rule. Run when the user or /oak:oak asks. Safe to re-run.
---

# Oak setup

Follow the `coordinator` skill. This thread only asks questions and reports; subagents read the setup skills and write the files.

## 1. Survey (one Explore subagent)

Brief it to return ≤15 lines covering:

- `git remote -v`, and whether `CLAUDE.md` or `AGENTS.md` exists with an `## Agent skills` section.
- Whether `docs/agents/`, `CONTEXT.md`, `CONTEXT-MAP.md`, `GLOSSARY.md`, `docs/adr/` exist.
- Monorepo signals (`pnpm-workspace.yaml`, `workspaces`, populated `packages/*`).
- Whether `~/.claude/rules/pstack-models.md` exists and matches the rule in step 4.
- Whether a project `verify-*` skill or formal verification skill exists.

Show the user what's present and what's missing in a short table.

## 2. Ask (coordinator)

Skip when `docs/agents/` exists and the user doesn't want changes. Otherwise ask these three in one message, each with its recommended answer:

1. Issue tracker: GitHub when the remote is GitHub, otherwise local markdown under `.scratch/`.
2. Triage labels: the defaults.
3. Domain docs: single context, unless the survey found a monorepo.

The instruction files need no question, except when only `CLAUDE.md` exists (see step 3).

## 3. Write the repo files (one worker subagent)

Don't read `setup-matt-pocock-skills` here. Brief a `general-purpose` worker (`model: "sonnet"`, `effort: "medium"`) to:

- Read `<abs path of ../setup-matt-pocock-skills/SKILL.md>` and follow it with the user's three answers and the survey, without asking anything.
- Override that skill's "Pick the file to edit" step with this table. `AGENTS.md` holds the instructions, so every harness reads one source; `CLAUDE.md` only imports it:

  | The repo has | Do |
  |---|---|
  | Neither | Create `AGENTS.md` with the `## Agent skills` block. Create `CLAUDE.md` containing only `@AGENTS.md`. |
  | `AGENTS.md` only | Edit `AGENTS.md`. Create `CLAUDE.md` containing only `@AGENTS.md`. |
  | Both | Edit `AGENTS.md`. If `CLAUDE.md` has no `@AGENTS.md` line, add it as the first line; leave the rest of `CLAUDE.md` alone. |
  | `CLAUDE.md` only | The coordinator asks first: move its content into a new `AGENTS.md` and replace it with `@AGENTS.md` (recommended), or keep `CLAUDE.md` as the only file. Pass the answer in the brief. |

- Add this under `## Agent skills` in `AGENTS.md`:

  ```markdown
  ### Oak Stack

  This repo uses Oak Stack. Start with `/oak:oak`. The main thread coordinates; subagents do exploration and edits (see the `coordinator` skill).
  ```

- Return ≤10 lines: each file written or changed, and anything skipped.

## 4. Device model rule

Oak fixes the models, so don't run `setup-pstack`. Oak's cost policy: no Fable in any role; every role at `medium`; a role goes to `high` only after a `medium` run of the same brief failed its check.

`~/.claude/rules/pstack-models.md` must hold exactly this, with no frontmatter:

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

If it matches, skip. If it's missing, write it. If it differs, show the lines that differ and ask once whether to replace it (recommended) or keep the user's lines; kept lines that name Fable or `high`/`xhigh` still follow the cost policy. If the write is blocked (a sandbox), give the user a one-line `cat > ~/.claude/rules/pstack-models.md <<'EOF'` command with the content instead.

## 5. Verification skills (offer, default later)

Skip any the survey found. Otherwise mention `/oak:create-verification-skill` and `/oak:create-formal-verification-skill` in one line each, and recommend **later**: each costs a full worker run, and it pays off once the repo has behaviour worth proving. Run one now only if the user asks.

## 6. Report

List what was written, what was skipped and why, and the next step: grilling the user's idea (`oak:grill-with-docs`), behind the usual gate.
