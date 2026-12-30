# Oak Stack: agent instructions

This repo is the `oak` Claude Code plugin and, at the same root, its `oakstack` marketplace. It is public: keep real transcripts, names and paths out of it.

- Before making a choice, read `docs/goals.md` (what success is) and `docs/principles.md` (how we choose, and what agents may decide). Log Russell's choices in `docs/decisions.md`.
- Before adding a skill, a file that skills leave in repos, or an eval, read `docs/architecture.md`.
- Docs and comments say what is true now, in the present tense. When something changes, rewrite the line in place. History goes in git, `CHANGELOG.md`, `docs/evals.md` and `docs/decisions.md`.
- `skills/<name>/` is the source and what ships. Audit a changed skill or agent doc against `skills/writing-for-agents/SKILL.md` before opening a PR.
- `scripts/oak check` must pass. It already runs `claude plugin validate`.
- A change to a skill gets scored before and after with the matching case in `evals/`; `evals/README.md` has the commands and the rule for held-out cases.
- A change to what the plugin ships needs a version bump in `.claude-plugin/plugin.json`, because devices only update when it moves. CI rejects a PR without one.
- When a commit can't be signed in the sandbox, stage the change and give the user the commit command.
