---
name: design-principles
description: Settles how a project chooses, early: its ranked principles in docs/principles.md, and its architecture, data boundaries and testing strategy in docs/architecture.md. Use when a repo lacks either file, when options conflict, when the user overrules a choice or explains a preference, or to test whether agents can decide alone.
---

# Design principles

A principle settles a real choice the way the user would. "Write clean code" settles nothing. "Old data beats no data" settles a caching argument.

## Foundations

Structure, data boundaries and testing strategy come first, because everything else is built on them. When `docs/architecture.md` is missing, or a change would break what it says, follow [foundations.md](foundations.md).

## Write

Principles come from choices already made. Read `docs/decisions.md`, ADRs, reverts, review comments and the user's corrections, then ask why each went the way it did. Draft, and let the user correct and rank.

```markdown
# Principles

In order: when two conflict, the higher one wins.

1. **<The rule, as a choice between two good things>.** <Why, for this project.> Example: <a real decision it settled>.

## Agents may decide

- <A kind of choice the user has handed over.>

## Always ask

- <A kind of choice that stays with the user, on top of anything that can't be undone.>
```

Aim for five to ten. A rule that a linter, type or test could enforce belongs there: use `oak:guardrails`.

## Apply

Name the principle that settles the choice and carry on. When none does, or the top two are close, it's the user's call. Give your recommendation, then record the answer and the principle it reveals.

## Record

Log each choice the user makes in `docs/decisions.md`, newest last:

`<date> | <question> | <options> | <choice> | <why> | <principle, or "new">`

Link anything that needs more than a row, such as a spec or a research note. When three entries share a reason that isn't written down, propose the principle.

## Test

This is how agents earn more room to decide.

1. Take the logged decisions that the principles don't quote as examples.
2. Give a fresh subagent `docs/goals.md`, `docs/principles.md`, and the questions with their options. Leave out the choices and the log. Ask for a choice and the principle behind each.
3. Compare its choices with the user's. Each miss is a missing, vague or badly ranked principle: fix that one and rerun.

Report the score by kind of choice. Where there are at least five decisions of a kind and all of them match, offer to add that kind to **Agents may decide**. Only the user can agree to that.
