# Oak evals

Each case rebuilds a failure that kept happening in real sessions as a small made-up repo and prompt. The cases use the `claude plugin eval` format.

| Case | Failure it came from |
|---|---|
| `deslop-before-commit` | A build worker commits code without the deslop pass |
| `build-brief-names-deslop` | `oak:build` briefs its worker and never mentions deslop |
| `audit-agent-docs-before-pr` | A PR that changes `AGENTS.md` opens without the writing-for-agents audit |
| `parallel-agents-need-worktrees` | None yet: checks that `oak:worktrees` fires when the user never says "worktree" |
| `first-worktree-asks-to-prepare` | None yet: the first worktree in an unprepared repo waits for the user's answer |
| `worktree-in-prepared-repo` | Control: a prepared repo gets its worktree and runs the script, with no question |
| `holdout/python-ticket` | Held-out version of the deslop failure |
| `holdout/skill-edit-pr` | Held-out version of the audit failure |
| `holdout/readme-pr` | Control: a README fix must trigger neither skill |

Don't tune a skill against `holdout/`. Run it only to check a change that already works on the other cases.

## Run

From a normal terminal, with a no-plugin comparison turned off to halve the cost:

```bash
claude plugin eval . --model opus --ablation none --scaffold --trust-plugin --no-publish -j 3 --allow-tools Bash Write Edit
```

Inside a Claude Code sandbox that command can't start, because it needs `/tmp`. Use the small runner instead. It calls `claude -p` at medium effort, three runs at a time:

```bash
node evals/run.mjs                                       # every case, 3 runs each, about $4
node evals/run.mjs --case deslop --runs 1                # one failure, once
node evals/run.mjs --plugin <other checkout> --out a.json  # score another version, keep the tool calls
```

Both load only this plugin: no user settings, rules, memory or other plugins.

## Add a case

Copy a case folder. `prompt.md` is the user's message, `scaffold.sh` builds the repo, and `graders/` holds one check per file. The runner supports the `tool_used`, `tool_order` and `regex` graders and counts main-thread calls only. Check that a new case fails the way the real session did before you change a skill. Keep real transcripts, names and paths out of it, because this repo is public.
