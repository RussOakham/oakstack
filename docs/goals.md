# Goals

Oak Stack is for one developer who runs agents across several repos and devices. It should let them hand over a whole piece of work, come back to something that works, and trust it without rereading every line.

- **Finished work is right.** A result the user has to redo is worse than none. Measure: mean score of `node evals/run.mjs --case outcome`. Now: 1.00, 2026-12-30, on cases that are still too easy (`docs/evals.md`).
- **Agents decide as the user would.** Every question about something already settled costs the user's attention. Measure: none yet. The replay test in `oak:design-principles` needs at least five logged decisions of one kind.
- **Cheap to run.** An expensive run gets started less often. Measure: cost per case in the same eval run, next to its score. Now: $0.21 for a small ticket on Opus 5.6, 2026-12-30.
- **Small enough to hold in your head.** Every line has to be kept true as models change. Measure: the counts from `scripts/oak check`. Now: 19 skills, 7,111 words, of which 687 (the descriptions) load in every session, 2026-12-30.
- **One push updates every device.** Measure: `scripts/oak doctor` prints `OK` on each device after a release.

## Not goals

- A general library of skills. Something used once a year is better installed from upstream when it's needed.
- Tracking Matt Pocock's skills or pstack. They are sources of ideas.
- Supporting every harness. Claude Code comes first, then Grok Build where it reads the same files.
