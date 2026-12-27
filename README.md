# Oak Stack

A personal software delivery lifecycle as one Claude Code plugin, `oak`. It combines:

- [Matt Pocock's skills](https://github.com/mattpocock/skills) for wayfinding, alignment, scoping and tickets.
- [pstack](https://github.com/cursor/plugins/tree/main/pstack) (`poteto-mode`) for build, verification, review and shipping.
- Oak's own skills (`oak`, `setup`, `build`, `review`, `worktrees`, `coordinator`) that join them, with one rule: **the main thread coordinates; subagents do the work.**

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

If you also have pstack or `mattpocock-skills` installed, turn them off: Oak ships both.

## Use

1. `/oak:oak <idea>` in a repo. It runs setup if needed, then grilling, spec and tickets, stopping for your go-ahead at each gate.
2. When the tickets are written, start a new thread with `/oak:oak build <ticket folder>`. It builds each ticket in a fresh worker, then reviews the branch once.

Each phase can also be run on its own:

| Phase | Command |
|---|---|
| Wayfind a big, foggy effort | `/oak:wayfinder` |
| Align on a change | `/oak:grill-with-docs` |
| Scope | `/oak:to-spec`, `/oak:to-tickets` |
| Build a ticket | `/oak:build <ticket>` |
| Review | `/oak:review [base]` |
| Ship | `/oak:poteto-mode open a pr` |

`/oak:worktrees` gets a repo ready for several agents at once: it adds one script that gives each new git worktree its packages, env files and generated code, and proves it. Setup runs it for you. In a repo that isn't ready, asking for a worktree gets you a question first: prepare the repo, or make a plain worktree.

## Updates

Devices with auto-update on pick up a release during their next interactive session, and it applies on the next launch (or `/reload-plugins`). To update now, or to check for drift:

```bash
~/.claude/plugins/marketplaces/oakstack/scripts/oak update
~/.claude/plugins/marketplaces/oakstack/scripts/oak doctor
```

## Develop

The repo root is both the marketplace and the plugin. `skills/`, `agents/`, `docs/harness/`, `docs/guide/` and `licenses/` are **generated**: edit `oak.config.mjs` or `src/skills/`, never the output.

```bash
git clone --recurse-submodules https://github.com/RussOakham/oakstack
scripts/oak build             # regenerate from vendor/ + src/
scripts/oak bump              # move vendor/ to the latest upstream, rebuild
scripts/oak release [patch]   # check, bump the plugin version, commit
```

Push to `main` to ship. CI fails if the generated files are stale or a change ships without a version bump.

## License

MIT. Upstream skills keep their own MIT licenses, copied to `licenses/`. `skills/.provenance.json` records the upstream commits this version was built from.
