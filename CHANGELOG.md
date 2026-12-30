# Changelog

## 0.7.0

- New: `audit` sweeps a whole repo for slop, slow paths, running costs or time agents waste. It tries to disprove each finding, reports, and waits for your pick before changing anything.
- `guardrails` retros can read a repo's past sessions, and rebuild a recurring failure as a small task before rewording a skill.
- Moving a repo from 0.4 keeps `triage-labels.md` and `domain.md` when something else there still uses them.
- `scripts/oak check` limits the words that load in every session, in place of the total across all skills.
- Eval graders use `refute` for a command that must fail. The `!` they used before could never fail in the middle of a script.
- Each eval run has its own temp folder.

## 0.6.0

- `design-principles` settles architecture, data boundaries and testing strategy early, in `docs/architecture.md`. `grill`, `scope`, `build` and `review` use it.
- Tests cover what the project's own code decides, and leave out what a library or the compiler already guarantees.
- Docs and comments describe the code as it is now. History goes in git, changelogs, status files and `docs/decisions.md`.
- New: `arena` and `modernize`.
- `guardrails` names five layers of trust and moves a repeated mistake to the highest one that can catch it.
- `ship` follows CI and comments, and labels its replies as written by an agent.

## 0.5.0

**Breaking.** Oak's own 16 skills replace the 92 bundled from Matt Pocock and pstack, so most commands from 0.4 are gone. Re-run `/oak:setup` in each repo. [The migration notes](skills/setup/migrate.md) list each old command and its replacement. If you still want the originals, install them from upstream next to Oak.

- New: `project-goals`, `design-principles`, `empirical-research`, `verify`, `guardrails`.
- The submodules and the build step are gone. `skills/` is the source.
