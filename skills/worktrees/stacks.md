# Packages by stack

For each package manager in the repo: the install command that follows the lockfile exactly, and how worktrees share packages. Use the version the repo pins, and check its docs when a setting here isn't accepted.

Each worktree gets its own install. A `node_modules` or `.venv` copied or symlinked from another checkout breaks as soon as the two branches need different packages. Keep the package manager the repo has.

| Stack | Install | Sharing between worktrees |
|---|---|---|
| pnpm | `pnpm install --frozen-lockfile` | Files already come from one store. Turn on the global virtual store, below. |
| Bun | `bun install --frozen-lockfile` | Files already come from one cache. Turn on the global store, below. |
| npm | `npm ci --prefer-offline` | Only downloads are shared. Each worktree holds a full copy. |
| Yarn 2 and later | `yarn install --immutable` | Plug'n'Play: nothing to do with the global cache on. `nodeLinker: node-modules`: set `nmMode: hardlinks-global` in `.yarnrc.yml`. |
| Yarn 1 | `yarn install --frozen-lockfile --prefer-offline` | Only downloads are shared. |
| uv | `uv sync --locked` | Files come from one cache. |
| Poetry, pip | The repo's own install, into a `.venv` in the worktree | Only downloads are shared. |
| Go | `go mod download` | Modules and build cache are shared. |
| Cargo | `cargo fetch --locked` | Crates are shared. `target/` stays separate, so the first build is a full one. |

Anything else: find its lockfile-exact install and its shared cache in its docs. Several lockfiles mean several install lines, each run from its own folder.

Stores share files only when they are on the same disk as the worktree. Otherwise every install is a full copy.

## pnpm: global virtual store

`node_modules` becomes symlinks into one store for the whole device. In `pnpm-workspace.yaml`:

- pnpm 11.23 and later: `virtualStoreType: global`
- pnpm 10.12.1 to 11.22: `enableGlobalVirtualStore: true`
- Older: leave it. Files are still linked from the store.

pnpm calls this experimental. Tools that don't follow symlinks can break, and so can ES modules that import a package they don't declare. Add the missing dependency, or use `packageExtensions` when the fault is in someone else's package.

**Check:** `readlink node_modules/<a direct dependency>` points into the folder that `pnpm store path` prints, under `links/`.

## Bun: global store

In `bunfig.toml`:

```toml
[install]
linker = "isolated"
globalStore = true
```

A repo that uses the hoisted linker changes layout here, so imports of undeclared packages start to fail. Declare them. Workspace, patched and trusted packages stay in the project, so expect some real files.

**Check:** some entries under `node_modules/.bun` are symlinks into Bun's cache (`bun pm cache`).
