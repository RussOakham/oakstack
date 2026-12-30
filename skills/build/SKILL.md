---
name: build
description: Builds a ticket, spec or described change, and proves it works in the running app. Use to implement anything larger than a one-line edit.
---

# Build

Argument: a ticket, a spec, or a description. With several tickets, take them in blocker order.

## Before

Read the ticket and its spec (`docs/agents/issue-tracker.md` says where they live), `docs/goals.md`, `docs/principles.md` and `docs/architecture.md`. An open blocker stops the build: say which one.

If "done when" has no proof, write one before any code. When the ticket leaves a choice open, settle it with a principle and note it. Ask only when neither the code nor the principles can answer.

## Build

Write the test that shows each behaviour first and see it fail. Test through the public interface, with expected values from the spec rather than recomputed by the code. Test what this code decides, and trust the compiler and the libraries: when a function starts by parsing its input with Zod, test the rules that follow and any custom rule in the schema, and leave Zod's own checks to Zod. Work on the ticket's branch, and commit each piece that works.

Make the change look like the code around it, unless that code is a workaround: then fix the cause or say so, rather than copy it. Before each commit, read the diff once as a reviewer and remove what the ticket doesn't need: narrating comments, guards for cases that can't happen, casts that silence the type checker, unused options, tests of a library.

Docs and comments describe the code as it is now. Rewrite the lines your change made untrue, wherever they are, as if the code had always been this way. What it used to do, and why it changed, goes in the commit message, the changelog and `docs/decisions.md`.

## Prove

Follow the project's `verify` skill, or `oak:verify` when there is none. Do what a user would do and capture what happened. A passing test suite isn't this proof: wiring between tested parts is where changes break. Run the full suite, linter and type checker once, at the end.

When a proof fails, fix the cause and try again. After three failed rounds, stop and report what you know.

## Close

Update the ticket with the branch, the commits, and each "done when" line with its evidence. Report what a user can now do, how you proved it, choices you made and their principle, and anything unproven. Then continue to the next unblocked ticket.

When none is left, offer `oak:review` and stop. Inside an `/oak:oak` run, go straight on to it, unless the change is small and its proof covers all of it.

## Handing a ticket to a worker

The `coordinator` skill says when. Brief it with the ticket path, the branch and base, the path of this file to follow, and any limits. Check its evidence before closing the ticket.

Workers running in parallel each need `isolation: "worktree"`, `scripts/worktree-setup.sh` in the base branch (`oak:worktrees` adds it), and this line: "Create `<branch>` from `<base>`, then run `bash scripts/worktree-setup.sh`. If it fails, stop and return the error."
