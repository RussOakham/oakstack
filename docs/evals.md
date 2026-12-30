# Eval results

Newest first. Each row is a mean of the runs shown, at medium effort.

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
