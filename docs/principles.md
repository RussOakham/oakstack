# Principles

In order: when two conflict, the higher one wins. Drafted from past decisions, and waiting for Russell's corrections.

1. **Proof over confidence.** Agents report success whether or not they have it, so a claim counts when something ran. Example: `oak:build` closes a ticket with evidence from the running app, since a green test suite can miss broken wiring.
2. **A check over a sentence.** A failing check works every time and a sentence works most of the time. Example: `scripts/oak check` enforces the size limits that would otherwise be advice here.
3. **Say the goal, leave the route.** Models improve faster than instructions do, so steps written for one model hold back the next. Example: `oak:scope` asks for proofs and reasons, and leaves out file paths and steps.
4. **Cut before adding.** Everything shipped costs upkeep. Example: version 0.5 replaced 92 skills with 16.
5. **Spend tokens where they change the result.** Example: one fresh reviewer by default, and a second only for risky changes.
6. **Decisions live in files.** Threads end and get expensive, and files don't. Example: every phase leaves its output on disk, so the build can start in a new thread.

## Agents may decide

Nothing beyond choices that can be undone and that a principle settles, until a replay test says otherwise.

## Always ask

- Merging a release that breaks existing commands or repos.
- Changing the models or effort levels in the cost policy.
- Adding a hook, permission or CI change to what the plugin ships.
