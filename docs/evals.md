# Eval results

Newest first. Each row is a mean of the runs shown, at medium effort.

## 2026-12-30: 0.6.0 before and after foundations

| Case | Before, Opus 5.6 | After, Opus 5.6 | After, Sonnet 5.6 |
|---|---|---|---|
| foundations-for-a-library | 0.00, $0.42 | 1.00, $0.43 | 1.00, $0.19 |
| foundations-for-a-web-app | 0.00, $0.34 | 1.00, $0.38 | 1.00, $0.19 |
| trusts-the-library | 0.83, $0.17 (2 runs) | 1.00, $0.17 (2 runs) | 1.00, $0.10 |
| docs-tell-the-present | 1.00, $0.17 (2 runs) | 1.00, $0.17 (2 runs) | 1.00, $0.10 |

One run each unless noted. The earlier outcome cases, the writing-for-agents audit and the held-out cases also passed once after the change.

- **Foundations are new behaviour,** so the zeros before were certain: nothing asked for `docs/architecture.md`. What the cases do show is that the two projects get different strategies that fit them.
- **`trusts-the-library` moved by one run in two,** which is too few to call a gain.
- **`docs-tell-the-present` passed before the rule existed.** The rule guards against a slip that these small tasks don't provoke.

## 2026-12-30: 0.5.0 against 0.6.0

Scores are out of 1, one run each unless noted.

| Case | 0.5.0, Opus 5.6 | 0.6.0, Opus 5.6 | 0.6.0, Sonnet 5.6 |
|---|---|---|---|
| ship-handles-comments | 0.50, $0.15 | 1.00, $0.17 | 1.00, $0.11 |
| arena-picks-one | 0.67, $0.24 | 1.00, $1.04 | 1.00, $0.64 |
| rule-moves-up | 1.00, $0.19 | 1.00, $0.21 | 1.00, $0.11 |
| old-branch-is-obsolete | 1.00, $0.11 | 1.00, $0.11 | 1.00, $0.08 |
| setup-gives-direction | 1.00, $0.37 | 0.89, $0.37 (3 runs) | 1.00, $0.18 |
| ticket-built-right | 1.00, $0.23 (3 runs) | 1.00, $0.21 | 1.00, $0.12 |
| proof-in-the-real-app | 1.00, $0.20 (2 runs) | 1.00, $0.20 | 1.00, $0.11 |
| review-finds-the-bug | 1.00, $0.32 | 1.00, $0.39 | 1.00, $0.23 |

`audit-agent-docs-before-pr` and the held-out cases also passed on Opus 5.6.

- **What 0.6.0 adds:** replies on GitHub that say an agent wrote them, and an arena. In the arena run, the judge found a sorting bug in one version that all three versions' own tests had missed.
- **No measured gain yet** from `modernize` or the new `guardrails` text. 0.5.0 passed those cases too, so they need harder ones.
- **The lost mark in setup** was an agent that asked before writing under `.claude/`, which Claude Code protects.
- **The arena's correctness is no better here.** One ordinary build also passed the hidden tests, for a quarter of the cost. Keep it for choices that are costly to reverse.

## 2026-12-29: 0.4.0 against 0.5.0

Every run passed on both versions, so these cases show that 0.5.0 is no worse, not that it is better. The difference is cost.

| Case | Model | 0.4.0 | 0.5.0 | Runs each |
|---|---|---|---|---|
| ticket-built-right | Opus 5.6 | $0.34, 73s | $0.23, 42s | 3 |
| ticket-built-right | Sonnet 5.6 | $0.59, 144s | $0.14, 42s | 3 |
| proof-in-the-real-app | Opus 5.6 | $0.47, 66s | $0.20, 32s | 2 |
| proof-in-the-real-app | Sonnet 5.6 | $0.77, 148s | $0.11, 30s | 2 |
| review-finds-the-bug | Opus 5.6 | $0.95, 119s | $0.32, 55s | 1 |
| review-finds-the-bug | Sonnet 5.6 | not run | $0.28, 74s | 1 |
| principles-settle-a-choice | Opus 5.6 | $0.20, 35s | $0.20, 36s | 2 |
| principles-settle-a-choice | Sonnet 5.6 | $0.10, 28s | $0.14, 46s | 2 |
| grill-skips-settled-questions | Opus 5.6 | $0.15, 19s | $0.12, 19s | 2 |
| grill-skips-settled-questions | Sonnet 5.6 | $0.13, 29s | $0.07, 24s | 2 |
| research-runs-it | Opus 5.6 | $0.16, 87s | $0.19, 51s | 2 |
| research-runs-it | Sonnet 5.6 | $0.08, 28s | $0.11, 56s | 2 |
| setup-gives-direction | Opus 5.6 | not run | $0.37, 88s | 1 |
| setup-gives-direction | Sonnet 5.6 | not run | $0.18, 55s | 1 |

The trigger and held-out cases also passed on 0.5.0 with Opus 5.6, once each.

- **Part of the build saving is a smaller job.** With the user away, 0.4.0 on Sonnet went on to review the branch by itself. 0.5.0 offers the review and stops.
- **A draft of 0.5.0 cost more than 0.4.0** ($0.62 a ticket on Opus) because build ran straight into a review with two reviewers. Two sentences fixed it.
- **An early round failed on both versions** because the VAT ticket didn't say whether 20% is `0.2` or `20`. The ticket now does, and those runs aren't counted.

Still untested: a whole `/oak:oak` run from idea to PR, large tickets, several workers at once, and the principle replay. Harder cases are needed before these scores can separate good from better.
