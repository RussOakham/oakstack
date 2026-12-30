---
name: grill
description: Questions the user about a plan or idea until every decision is made, and records the answers. Use before building anything with open choices, or when the user says grill.
---

# Grill

Reach a shared picture of what to build, with nothing silently assumed.

Read `docs/goals.md`, `docs/principles.md`, `docs/architecture.md`, `docs/decisions.md` and `GLOSSARY.md` when they exist, and look up every fact yourself. Then open with what you've settled without asking: each choice, and the principle or finding behind it, so the user can overrule one. If the idea moves no goal, say that first.

Settle the shape in the first round, because the other answers hang on it: which module owns this, which interface changes, what data crosses a boundary, and where it will be tested. If it doesn't fit `docs/architecture.md`, say so there.

Ask the user only what is left. Work in rounds. Each round holds every question whose answer doesn't depend on another open one, numbered, each with your recommendation, and worded so "yes" accepts it. Test their answers with concrete edge cases, and against what the code does today. When a question turns on a fact nobody has, use `oak:empirical-research` before asking it.

As answers land:

- Log each in `docs/decisions.md`, in the format of `oak:design-principles`.
- Put a term the project uses in its own way in `GLOSSARY.md`: one name, one or two sentences, and the names to avoid.

When the effort is too big to see to the end, write the destination, the decisions so far and the open questions to one map ticket. Settle the questions over several sessions, and scope the parts that are clear.

Done when no question is open and the user agrees with your summary in a few lines. Next is `oak:scope`, or `oak:build` for something small.
