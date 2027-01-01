# Oak Stack

An AI-native development lifecycle (ADLC) for Claude Code, as one plugin: `oak`. You set the direction and approve the result. Agents spec, build, check and ship.

It is driven by people and agents, which makes it different from a software factory. A factory runs on events: a ticket lands and a pipeline starts. With Oak, you start each piece of work, and it comes back to you when there is a decision to make.

Current models don't need to be told how to do the work. They need to know what success is, how you choose between options, and how to check themselves. Oak puts those things in your repo, and gives agents a short path from idea to merged change.

- **`docs/goals.md`**: what success means for the project and its parts, with a measure for each goal.
- **`docs/principles.md`**: ranked rules for choosing, and what agents may decide without you.
- **`docs/architecture.md`**: the structure, data boundaries and testing strategy, settled before the first feature.
- **`.claude/skills/verify/`**: how to start the real app, use it like a user, and show that a change works.

## Install

```text
/plugin marketplace add RussOakham/oakstack
/plugin install oak@oakstack
```

Turn on auto-update: `/plugin` → Marketplaces → `oakstack` → Enable auto-update. Or declare it in `~/.claude/settings.json`:

```json
{
  "extraKnownMarketplaces": {
    "oakstack": { "source": { "source": "github", "repo": "RussOakham/oakstack" }, "autoUpdate": true }
  },
  "enabledPlugins": { "oak@oakstack": true }
}
```

## Use

`/oak:oak <idea>` finds where the work is and runs the next phase. It stops for you twice: when the spec is ready, and before the merge.

Take `/oak:oak let people export a report as CSV`:

1. Oak reads the repo's goals, principles and architecture, and asks you only what they don't settle. Your answers go in `docs/decisions.md`.
2. It writes a spec, with tickets if the work is too big for one session. **You approve it.**
3. It builds, runs the real app to prove the change works, then reviews the code and fixes what the review can prove.
4. It opens a PR that shows the proof, the risk and how to undo it. **You approve the merge.**

A small, clear change goes straight to step 3.

| Phase | Skill |
|---|---|
| Set up a repo | `/oak:setup`, with `/oak:project-goals` and `/oak:design-principles` |
| Settle what to build | `/oak:grill` |
| Check an idea by running it | `/oak:empirical-research` |
| Write the spec and tickets | `/oak:scope` |
| Build | `/oak:build` |
| Prove it in the real app | `/oak:verify` |
| Review | `/oak:review` |
| Open and land the PR | `/oak:ship` |

At any time:

- `/oak:diagnose` for bugs.
- `/oak:guardrails` to turn a repeated mistake into a failing check.
- `/oak:audit slop|speed|cost|agents` to sweep a whole codebase, then land the wins you pick as small PRs.
- `/oak:arena` to build something three ways and keep the best, when the right design isn't obvious. It costs three to four times a normal build.
- `/oak:modernize` to decide whether an old PR should be updated, reworked or closed.
- `/oak:worktrees` to run several agents at once.

## How Oak earns trust

Each kind of mistake should be caught in the highest layer that can catch it. The higher the layer, the cheaper and more reliable the catch.

| Layer | What it does | In Oak |
|---|---|---|
| 1. Codebase | Makes the wrong thing hard to write, and the right thing easy to copy | `guardrails`, `build` |
| 2. Static checks | Types, lint, tests, CI: the same answer every time | `guardrails` |
| 3. Verification | Runs the app and shows that it does what you meant | `verify` |
| 4. Prose | Principles and skills, for judgement | `design-principles`, `review` |
| 5. Your review | Goals, taste, and what can't be undone | The two stops in `/oak:oak` |

When the same comment comes up twice, the rule lives too low, and `guardrails` moves it up.

**Giving agents more room.** Stay close while the goals and principles take shape. Oak logs your choices, and `/oak:design-principles` can replay them to a fresh agent that hasn't seen your answers. Where it chooses as you did, hand that kind of choice over.

## What gets written down

A document stays only if a later agent or person will act on it. Pages that guide say what is true now and get rewritten in place. Records keep the history.

| Where | Holds | Kind |
|---|---|---|
| `docs/goals.md` | What success is, with measures | Guide |
| `docs/principles.md` | How to choose, and what agents may decide | Guide |
| `docs/architecture.md` | Structure, data boundaries, what is tested and what isn't | Guide |
| `GLOSSARY.md` | Words the project uses in its own way, once there are some | Guide |
| `.claude/skills/verify/` | How to run and check the app, and its feature map | Guide |
| `AGENTS.md`, `docs/agents/issue-tracker.md` | Pointers to the above, and where tickets live | Guide |
| `docs/decisions.md` | One row for each choice you made, and why | Record |
| `docs/research/` | Measurements that a later choice rests on | Record, dated |
| Your tracker: GitHub issues, or `.scratch/` | One spec for a piece of work, and tickets when it needs splitting | Closed when it ships |
| The PR | Proof, risk and how to undo it | Record |

There are no ADR files. A row in `docs/decisions.md` does that job, and links to a spec or research note when the reasoning is longer. ADRs already in a repo stay.

## Updates

Devices with auto-update on pick up a release during their next interactive session, and it applies on the next launch (or `/reload-plugins`). To update now, or to check for drift:

```bash
~/.claude/plugins/marketplaces/oakstack/scripts/oak update
~/.claude/plugins/marketplaces/oakstack/scripts/oak doctor
```

## Develop

Edit `skills/`, then run `scripts/oak check`. Score the change with [the evals](evals/README.md), and bump the version with `scripts/oak release [patch|minor|major]`. Pushing to `main` ships it. [The changelog](CHANGELOG.md) says what each version changed.

## Credits

MIT. Oak grew out of [Matt Pocock's skills](https://github.com/mattpocock/skills) and Lauren Tan's [pstack](https://github.com/cursor/plugins/tree/main/pstack), and still uses many of their ideas. The layers come from Lauren's talk [All Code Is Slop](https://www.youtube.com/watch?v=O_zcc6Xl12g). `modernize` and parts of `ship` come from Theo Browne's [tstack](https://github.com/t3dotgg/tstack), and `audit` from the codebase prompts Theo has posted. Their licenses are in `licenses/`.
