# Oak Stack

A small software delivery lifecycle for Claude Code, as one plugin: `oak`.

Current models don't need to be told how to do the work. They need to know what success is, how you choose between options, and how to check themselves. Oak puts those three things in your repo, and gives agents a short path from idea to merged change.

- **`docs/goals.md`**: what success means for the project and its parts, with a measure for each goal.
- **`docs/principles.md`**: ranked rules for choosing, and what agents may decide without you.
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

## Coming from 0.4

Version 0.5 replaces the bundled Matt Pocock and pstack skills with Oak's own, so most old commands are gone. Re-run `/oak:setup` in each repo. [The migration notes](skills/setup/migrate.md) list each old command and its replacement. If you still want the originals, install them from upstream next to Oak.

## Updates

Devices with auto-update on pick up a release during their next interactive session, and it applies on the next launch (or `/reload-plugins`). To update now, or to check for drift:

```bash
~/.claude/plugins/marketplaces/oakstack/scripts/oak update
~/.claude/plugins/marketplaces/oakstack/scripts/oak doctor
```

## Develop

Edit `skills/`, then run `scripts/oak check`. Score the change with [the evals](evals/README.md), and bump the version with `scripts/oak release [patch|minor|major]`. Pushing to `main` ships it.

## Credits

MIT. Oak grew out of [Matt Pocock's skills](https://github.com/mattpocock/skills) and Lauren Tan's [pstack](https://github.com/cursor/plugins/tree/main/pstack), and still uses many of their ideas. The layers come from Lauren's talk [All Code Is Slop](https://www.youtube.com/watch?v=O_zcc6Xl12g). `modernize` and parts of `ship` come from Theo Browne's [tstack](https://github.com/t3dotgg/tstack). Their licenses are in `licenses/`.
