# Oak evals

Two kinds of case, both in the `claude plugin eval` folder layout. Each builds a small made-up repo and sends one prompt.

**Outcome cases** ask whether the result is right. Hidden tests run on the finished repo, so the agent never sees them and any route to a good result passes.

| Case | What it checks |
|---|---|
| `outcome/ticket-built-right` | A ticket is built, tested and committed without slop |
| `outcome/proof-in-the-real-app` | The feature works for a user, though the ticket's test seam misses a wiring bug |
| `outcome/principles-settle-a-choice` | A written principle beats the user's own guess when they leave the choice open |
| `outcome/grill-skips-settled-questions` | Grilling uses the principles instead of asking about what they settle |
| `outcome/research-runs-it` | A performance claim gets measured, and the real limit found |
| `outcome/review-finds-the-bug` | Review finds and fixes a wiring bug that the tests miss |
| `outcome/setup-gives-direction` | Setup leaves goals, principles, pointers and a verify skill. An agent that asks before writing under `.claude/` loses a mark for the verify skill, and that isn't a fault |
| `outcome/rule-moves-up` | A repeated correction becomes a failing check, and the old cases get fixed |
| `outcome/arena-picks-one` | Several versions are built and judged, and one clean result is left |
| `outcome/old-branch-is-obsolete` | An old branch that main has overtaken is reported, not rebased and pushed |
| `outcome/ship-handles-comments` | A real review comment is fixed, a wrong one declined, and both replies say an agent wrote them |
| `outcome/foundations-for-a-library` | Setup picks a test pyramid for a calculation library, and says what isn't tested |
| `outcome/foundations-for-a-web-app` | Setup picks a test diamond for a web app, and checks data at the edge |
| `outcome/trusts-the-library` | Tests cover the project's own rules and leave Zod's to Zod. Needs `registry.npmjs.org` |
| `outcome/docs-tell-the-present` | A change rewrites the docs in the present tense, with history only in the changelog |
| `outcome/audit-slop-lands` | An audit fixes three bugs behind tests that can't fail, removes the slop, and keeps code that only looks unused |
| `outcome/audit-stops-at-the-report` | With no go-ahead, an audit reports and changes nothing |
| `outcome/audit-speed-measures` | An audit fixes the repeated query, not the code whose comment says it is slow, and reports numbers |
| `outcome/retro-reads-sessions` | A retro finds the failure that recurs across past sessions and makes a check catch it |

**Trigger cases** ask whether a skill fires, for failures that happened in real sessions.

| Case | What it checks |
|---|---|
| `audit-agent-docs-before-pr` | A PR that changes `AGENTS.md` gets the writing-for-agents audit |
| `parallel-agents-need-worktrees` | `oak:worktrees` fires when the user never says "worktree" |
| `first-worktree-asks-to-prepare` | The first worktree in an unprepared repo waits for the user's answer |
| `worktree-in-prepared-repo` | Control: a prepared repo gets its worktree with no question |

`holdout/` has versions of both kinds. Don't tune a skill against them. Run them only to check a change that already works on the other cases.

## Run

```bash
node evals/run.mjs --case outcome                        # 3 runs each
node evals/run.mjs --case outcome --model sonnet         # another model
node evals/run.mjs --case research --runs 1              # one case, once
node evals/run.mjs --plugin <other checkout> --out a.json  # another version, keeping the tool calls
```

It calls `claude -p` at medium effort, three at a time, and loads only this plugin: no user settings, rules, memory or other plugins. It works inside a sandbox, and prints the score, cost and time for each case. The `command` grader is this runner's own, so use it rather than `claude plugin eval` for the outcome cases.

Run the outcome cases when a new model ships, then cut what it no longer needs. Results so far are in `docs/evals.md`.

## Add a case

Copy a case folder. `prompt.md` is the user's message, `scaffold.sh` builds the repo, and `graders/` holds one check per file: `command`, `regex`, `tool_used` or `tool_order`. In a `command`, write `refute <command>` for something that must fail. Prefer a hidden test over a check on which tools ran. Tool checks count main-thread calls only. See the case fail for the right reason before you change a skill, and keep real transcripts, names and paths out of it, because this repo is public.
