---
name: arena
description: Builds the same thing three different ways, has a fresh judge compare them by running them, and keeps the best. Use when the user says arena, or when several designs look right, no principle picks one, and the choice is costly to reverse.
---

# Arena

It costs three to four times a normal build, so start one when the user asks for it. Otherwise offer it, with the approaches you'd compare.

1. **Frame.** Write the task, its "done when" lines, and three to five criteria for a good answer, drawn from `docs/principles.md` and `docs/goals.md`. Set the criteria before anything is built.
2. **Choose the approaches.** Name two or three that differ in the decision that matters, such as where the state lives or who owns the interface. If you can only think of one, the arena isn't needed: build it.
3. **Build.** One worker per approach, at the same time, each in its own copy of the repo (`isolation: "worktree"`, or a clone in a temp folder). Give each the task, its approach, and the proof to run. For something large, build only the part that tests the difference.
4. **Judge.** A fresh subagent gets the task, the criteria and the results labelled A, B and C, without who built them or which you prefer. It runs every proof itself, tries to break each one, scores them by criterion, and names a winner and anything a loser does better.
5. **Choose.** Read the results yourself and settle on one. When you and the judge disagree, find the criterion you read differently.
6. **Finish.** Keep the winner. Rewrite into it only an idea from a loser that clearly improves it, usually one or none, because a blend of three designs has no design. Run the proofs again on the final version, commit it to the ticket's branch, and remove the copies you made.

If all of them end up alike, the design was obvious: take the simplest.

Report the winner and why, what came from the others, and what each approach was worse at. Log the choice in `docs/decisions.md`, because it may be a principle.
