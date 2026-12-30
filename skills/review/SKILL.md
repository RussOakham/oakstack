---
name: review
description: Reviews a branch once against its spec, the project's principles and the running app, then fixes what is proven. Use after a build, or on any branch or PR the user wants reviewed.
---

# Review

Argument: the base (default: `Base:` in the spec, else the merge-base with the main branch).

The reviewer starts fresh: a subagent that didn't write the code. Give it the base, the spec, `docs/goals.md`, `docs/principles.md`, `docs/architecture.md`, any coding standards, and this brief:

> Find what is wrong with `git diff <base>...HEAD`. Check that each "done when" line holds in the running app, that nothing was added that the spec didn't ask for, that the change follows the principles and the architecture, that docs and comments are true of the code as it is now, and that no test only tests a library or the compiler. Then try to break it. Prove a finding by running something, and give the command and output. A finding you can't prove is a judgement: name the principle or standard behind it. Leave out anything a tool already enforces. Finding nothing is a valid result.

One reviewer is the default. Add a second, told only to break it, when a mistake would be hard to undo once shipped: sign-in, taking payments, migrating stored data, a published interface. Keep the first one's findings from it.

Then, in this thread:

1. Rerun the command behind each proven finding, and drop those that don't hold.
2. Fix the proven ones, one commit each, with a test that would have caught it.
3. Fix a judgement when a principle clearly backs it. List the rest for the user with your recommendation.
4. Rerun the proofs the fixes could affect.

That is the whole review. A second round needs the user's go-ahead.

For each finding, name the highest layer in `oak:guardrails` that could have caught it. If that is a design change or a static check, add it there when it's small, and list it otherwise. Good reviews leave less for the next one to find.

Add `Reviewed: <HEAD commit>` beside `Base:` in the spec. Report what was fixed, what is left for the user, and what wasn't checked. Next is `oak:ship`.
