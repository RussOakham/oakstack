# Oak Stack: agent instructions

This repo is the `oak` Claude Code plugin and, at the same root, its `oakstack` marketplace.

## Edit the sources

- Oak's own skills: `src/skills/<name>/`.
- Which upstream skills ship, their renames, text rewrites and injected notes: `oak.config.mjs`.
- `skills/`, `agents/`, `docs/harness/`, `docs/guide/` and `licenses/` are build output. Run `scripts/oak build` after a source change and commit the output with it.
- `vendor/` holds the pinned upstream submodules (Matt Pocock's skills, pstack). `scripts/oak bump` moves them to the latest upstream.

## Evals

When you change what makes a skill fire, score it before and after with the matching case in `evals/`; `evals/README.md` has the commands and the rule for held-out cases.

## Release

`scripts/oak check` must pass. It runs the build itself, so don't chain it after `scripts/oak build`, and don't follow it with `claude plugin validate`, which it also runs. Every change to what the plugin ships carries a version bump in `.claude-plugin/plugin.json`; CI rejects a PR without one. When a commit can't be signed in the sandbox, stage the change and give the user the commit command.

## Writing

Before opening a PR, audit every changed skill or agent-facing doc against `skills/writing-for-agents/SKILL.md`.
