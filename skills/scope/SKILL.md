---
name: scope
description: Turns agreed decisions into a spec and, when needed, tickets that each state their proof. Use after grilling, or when the user asks for a spec, plan or tickets.
---

# Scope

Write down the full problem and how it will be judged. Leave the route to the builder.

## Spec

Work from the decisions already made, without a new interview. Publish it where `docs/agents/issue-tracker.md` says.

```markdown
# <Name>

**Goal:** <the goal in docs/goals.md this moves, and the measure expected to change>
**Problem:** <what the user of the product can't do today>
**Done when:**
- [ ] <behaviour a user can see>. Proof: <what to run or do in the real app, and what it shows>

**Shape:** <the module that owns it, the interface that changes, the data that crosses a boundary and its schema, and the seam it's tested at>
**Decided:** <choices the builder must keep, each with its reason or principle>
**Out of scope:** <what a builder might reasonably add>
**Limits:** <data, interfaces or time to respect, when there are any>
```

Each "done when" line has a proof in the running app. Tests alone are enough only for a library or a pure refactor. Keep the shape to names and contracts. Leave out file paths and step-by-step instructions, because they go stale and the builder can see the code.

## Tickets

One spec, one builder, is the default. Split only when:

- it won't fit in one fresh session,
- parts can run in parallel without touching the same files, or
- one part is risky enough to land and check alone.

Each ticket is a slice a user could try, never a layer. It has its own goal, "done when" lines with proofs, and blockers. A change that touches everything at once goes in three moves: add the new form, move callers over in batches, remove the old form.

If the spec turns on a design where several answers look right, no principle picks one, and changing it later is costly, offer `oak:arena` here.

Show the user the spec and the ticket list together, and wait for their yes. Then record the commit the work starts from in the spec, as `Base: <commit>`.
