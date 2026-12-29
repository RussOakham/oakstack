---
name: writing-for-agents
description: Writing documents for agents. Use when creating or editing a skill, AGENTS.md or CLAUDE.md, and before opening a PR that changes one.
---

# Writing for agents

Current models work out the steps. Tell them what they can't see: the goal, the reasons, and what done looks like.

## Audit each line

- **Does it change behaviour?** Delete what the model does anyway: "be thorough", "write clean code", "think step by step".
- **Could the reader look it up?** Delete folder tours and copied `--help`. Keep the gotcha, the exact command and the reason.
- **Could a check enforce it?** Move it to a linter, test or hook with `oak:guardrails`.
- **Does it fix a mistake an older model made?** Remove it and see whether the mistake returns.
- **Is it said elsewhere?** Keep one copy and point to it.

## Write what's left

- Give the reason with the rule, so the reader can handle the case you didn't foresee.
- Say what to do. "Write one-line comments" works better than a ban on long ones. Keep "never" for real limits, in plain case: capitals and "IMPORTANT" just make every task slower.
- Number the steps only when their order matters. End with a condition the reader can check.
- One name for each thing, used every time.
- Show a format once, as a template.

## Put it in the right place

- **`AGENTS.md`** loads every time, so it holds what every task needs, plus pointers. `CLAUDE.md` holds `@AGENTS.md`.
- **A skill's description** decides whether the skill loads. Start with what it does, then one trigger for each separate situation, in the words a user would type. Set `disable-model-invocation: true` when only the user should start it.
- **A skill's body** holds what every use needs. Put what some uses need in a file beside it, with a pointer that says when to read it.

## Prove it

Run a real task before and after. For a skill, check that it fires when it should, stays quiet when it shouldn't, and that the result is better, not just different. After a model upgrade, run `/doctor prompt-audit` and cut again.
