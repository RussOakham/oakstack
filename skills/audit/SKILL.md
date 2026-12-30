---
name: audit
description: Sweeps a whole repo for slop, slow paths, running costs or time agents waste, and lands the wins the user picks. Use only when the user asks for an audit or clean-up of a codebase, not for a branch or PR.
---

# Audit

Argument: a focus, and a folder when the repo is large. With no focus, ask which one matters.

| Focus | Measure |
|---|---|
| `slop`: code and tests that do nothing | Bugs found, lines that can go |
| `speed`: what makes a user wait | Time or queries for a real journey |
| `cost`: what the project pays for | The bill or the provider's usage. Ask when you can't see it |
| `agents`: where past sessions lost time or tokens | Minutes and tokens, from this repo's transcripts in `~/.claude/projects/<path with dashes>/*.jsonl`. Keep their contents out of commits and PRs |

**Find.** Read the goals, principles and architecture in `docs/` first, because something kept on purpose isn't slop. Measure before looking for causes. For each weak test, check what it was meant to protect: the bugs behind them are often worth more than the lines.

**Disprove.** Try to prove each finding wrong. Code is also reached from config, build scripts, CI, names put together at run time, and repos that install this one. When the repo is too big to read in one thread, split it between at most four subagents, and give their findings to a fresh one to disprove. Say what it will roughly cost before starting that.

**Report, then stop.** Real bugs first, then the wins by size, each with its risk, then what you didn't cover. An empty report is a good result. Change nothing until the user picks, unless they gave the go-ahead with the request. That go-ahead covers fixing code that breaks a rule the project has written down, money and access included. It doesn't cover migrations, deleting data, changing a published interface, or choosing a new rule for sign-in or payments.

**Land.** One small PR for each win through `oak:ship`, with the number before and after. When one kind of finding keeps turning up, stop it coming back with `oak:guardrails`.
