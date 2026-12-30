---
name: guardrails
description: Moves a repeated mistake or correction up to a place where it can't happen or a check fails, and finds missing checks in a repo. Use when the user corrects the same thing twice, when a review or bug shows a pattern, at setup, or when the user asks for a retro.
---

# Guardrails

Every rule lives in one of five layers. The higher the layer, the cheaper each catch and the more it can be trusted. Catch each kind of mistake as high as it can go.

1. **Codebase.** The wrong thing can't be written, or the right thing is the obvious one to copy: types, interfaces, folder layout, one clean example. Agents copy what they find, so an old workaround spreads.
2. **Static checks.** Compiler, linter, import rules, tests, CI. The same answer every time, on every change.
3. **Verification.** The app is run and watched: `oak:verify`. It finds what nobody wrote a rule for, and shows whether the agent understood the goal.
4. **Prose.** Principles, skills, `AGENTS.md`. For judgement a tool can't make. It can be skipped, so keep it small.
5. **The user's review.** The most expensive layer, and it doesn't scale. Keep it for goals, taste and what can't be undone.

The same correction twice means that the rule lives too low. Move it up.

A hook that blocks an action belongs with the static checks. Use one for what agents do rather than what they write.

## Move a rule up

1. Write down the mistake, with a real example.
2. Can the design rule it out? If that's a small change, do it. If not, add a static check now and suggest the design change.
3. When something needs care to use well and is usually misused, ban it in product code and allow it in the one place that wraps it.
4. Make the message say what to do instead and why, because an agent will read it. Point at the cause, so the fix isn't another workaround.
5. See the check fail on the example, then run it over the repo. Fix the old cases too, since the next agent will copy them. If there are too many, list them and block new ones.
6. Wire it into the command that CI runs, and delete the prose it replaces.

A comment that explains why a workaround is fine is a rule in the wrong layer. Fix the cause, or turn the constraint into a check.

Show the user new hooks, permissions and CI changes before they land, because they affect everyone who uses the repo.

## Survey a repo

Run the repo's own checks and read its CI. Report each layer in a line: what it catches today, and its biggest gap. Look for one command that runs every check, CI that is required on the main branch, a way to drive the real app, patterns in the code that agents shouldn't copy, and blocks on what can't be undone, such as secrets and production data.

Recommend the one or two changes that would have caught recent mistakes, highest layer first.

## Retro

Read the sessions or PRs the user names. For a wider retro, read this repo's past sessions (`~/.claude/projects/<path with dashes>/*.jsonl`) and count: a failure in two or more sessions is a pattern, and one alone usually isn't. For each correction, failure or long search, name the layer that caught it and the highest one that could have. Move it there.

When the cause is a skill or an instruction, rebuild the failure as a small made-up task first. If it no longer fails, leave the wording alone.

Remove rules and checks that no longer earn their place.
