---
name: guardrails
description: Turns a repeated mistake or correction into a check that fails, and finds missing CI, lint, type and test checks. Use when the user corrects the same thing twice, when a review or bug shows a pattern, at setup, or when the user asks for a retro.
---

# Guardrails

A sentence in `AGENTS.md` can be missed. A failing check can't. Move each rule to the strongest place that can hold it:

1. **Design:** the wrong thing can't be written, because the type, interface or folder layout rules it out.
2. **Static check:** compiler, linter or import rule.
3. **Test or CI job.**
4. **Hook** that blocks the action, for things an agent does rather than writes.
5. **Principle** in `docs/principles.md`, for judgement a tool can't make.
6. **Line in `AGENTS.md`,** for a fact nobody could find in the code.

## Add one

Write the mistake down with a real example. Pick the strongest place, preferring the tools the repo already runs. See the check fail on the example and pass on the fixed code, then run it over the repo and fix or list what it finds. Its message says what to do instead, because the next reader is an agent. Then delete the prose it replaces.

Hooks, permissions and CI changes affect everyone who uses the repo, so show the user those before they land.

## Survey a repo

Run the repo's own checks and read its CI. Report what is missing, unwired or already failing:

- One command that runs every check, the same locally and in CI.
- Format, lint, types, tests, and an end-to-end run of the app.
- CI required on the main branch.
- Blocks on what can't be undone: secrets, production data, force-pushes.

Recommend the one or two that would have caught recent mistakes.

## Retro

Read the session or PRs the user names. For each correction, failure or long search, ask what would have prevented it, and add that. Remove rules and checks that no longer earn their place.
