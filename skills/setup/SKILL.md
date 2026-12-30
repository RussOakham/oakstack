---
name: setup
description: Gets a repo ready for Oak Stack, with goals, principles, architecture, a verify skill and guardrails. Use in a repo without docs/goals.md, or when the user asks. Safe to re-run, and moves repos over from older Oak versions.
---

# Setup

An agent can work alone in a repo that says what success is, how to choose, and how to check. Setup fills in whichever of those is missing. Keep what's there.

1. **Look.** Goals, principles, decisions or ADRs, `GLOSSARY.md`, the instruction files, where tickets live, CI and check commands, how the app runs, `.claude/skills/verify`, `scripts/worktree-setup.sh`. In a repo set up by an older Oak, also follow [migrate.md](migrate.md).
2. **Draft** `docs/goals.md` with `oak:project-goals`, then `docs/architecture.md` and `docs/principles.md` with `oak:design-principles`. Show all three, and ask everything you need in one message. This is the part that needs the user: the rest follows from it.
3. **Write the pointers.** `docs/agents/issue-tracker.md` says where specs and tickets live, and how to create, read, block and close one. Use GitHub issues when the remote is GitHub, else files under `.scratch/<feature>/`. Put this in `AGENTS.md`, and make `CLAUDE.md` hold `@AGENTS.md`. If only `CLAUDE.md` exists, ask before moving its content.

```markdown
## Oak Stack

- Before making a choice, read `docs/goals.md` (what success is) and `docs/principles.md` (how we choose, and what agents may decide). Log the user's choices in `docs/decisions.md`.
- Before adding a module, a data boundary or a test, read `docs/architecture.md`.
- Docs and comments say what is true now, in the present tense. When something changes, rewrite the line in place. History goes in git, changelogs, status files and `docs/decisions.md`.
- Before committing a change to the app, prove it with the `verify` skill in `.claude/skills/verify/`.
- Specs and tickets: `docs/agents/issue-tracker.md`. Start work with `/oak:oak`.
```

4. **Make it checkable.** When the repo has something that runs, write its verify skill with `oak:verify`. Survey the guardrails with `oak:guardrails`.
5. **Worktrees.** Offer `oak:worktrees` when several agents will work here at once.

Leave out the line for anything the repo doesn't have yet. Commit on a branch.

Report what was added, the goals without a measure, the guardrails worth adding first, and the next step.
