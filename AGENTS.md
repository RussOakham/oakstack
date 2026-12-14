# Oak Stack: agent instructions

This repo is the `oak` Claude Code plugin and, at the same root, its `oakstack` marketplace.

## Edit the sources

- Oak's own skills: `src/skills/<name>/`.
- Which upstream skills ship, their renames, text rewrites and injected notes: `oak.config.mjs`.
- `skills/`, `agents/`, `docs/harness/`, `docs/guide/` and `licenses/` are build output. Run `scripts/oak build` after a source change and commit the output with it.
- `vendor/` holds the pinned upstream submodules (Matt Pocock's skills, pstack). `scripts/oak bump` moves them to the latest upstream.

## Release

`scripts/oak check` must pass. Every change to what the plugin ships carries a version bump in `.claude-plugin/plugin.json`; CI rejects a PR without one. Russell's commits are signed through 1Password, which a sandboxed agent can't reach: stage the change and give him the commit command.

## Writing

Apply `skills/writing-for-agents/SKILL.md` to every skill or doc you change.
