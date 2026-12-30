---
name: empirical-research
description: Answers "should we?" and "is it true?" by weighing an idea against the project's goals and principles, then running something to check. Use for a new idea, a library or design choice, a claim about speed or behaviour, or any question a plan depends on.
---

# Empirical research

An answer here rests on something that ran, not on what a page says.

1. **Frame.** Read `docs/goals.md` and `docs/principles.md`. State the question, the goal it would move, and the result that would change the decision. If a principle already settles it, say so and stop.
2. **Read.** Use primary sources: official docs, source code, the project's own history. Note the version and link for each claim you rely on.
3. **Test the claim the decision hangs on.** Build the smallest thing that could prove it wrong: a benchmark on real data, a throwaway prototype, a call to the real API. Compare it with what the project does today. For a number, run it enough times to see the noise, and find out what limits it.
4. **Decide.** Recommend one option, with what you measured, which goal and principle it serves, and what would change your mind.

For an interface or a feel question, build two or three rough versions the user can try. Their reaction is the measurement.

Label each claim **ran it**, **read it** or **guess**. A recommendation that rests on a guess names the check that would settle it.

Lead with the answer. When a later choice will rest on the finding, save it to `docs/research/<slug>.md` with the date, the commands and the output. Delete the prototype, or keep it on a branch that the note names.
