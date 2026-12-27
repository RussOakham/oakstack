#!/usr/bin/env bash
# Gets a new git worktree ready to work in: untracked files, submodules, packages, generated code.
# Safe to re-run. Usage: bash scripts/worktree-setup.sh
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
root="$(git rev-parse --show-toplevel)"
main="$(git worktree list --porcelain | sed -n '1s/^worktree //p')"
cd "$root"

# Untracked files: what .worktreeinclude lists and git ignores, from the main checkout. Never overwrites.
if [ -f .worktreeinclude ] && [ "$root" != "$main" ] &&
  [ "$(git -C "$main" rev-parse --is-inside-work-tree 2>/dev/null)" = true ]; then
  git -C "$main" ls-files -z --others --ignored --exclude-from="$root/.worktreeinclude" \
    -- . ':(exclude,glob)**/node_modules/**' |
    { git -C "$main" check-ignore -z --stdin || true; } |
    while IFS= read -r -d '' file; do
      case "$file" in */) continue ;; esac # another worktree or repo inside the main checkout
      [ -e "$file" ] && continue
      mkdir -p "$(dirname "$file")"
      cp -p "$main/$file" "$file"
      echo "copied $file"
    done
fi

# Submodules: only while one is missing, so a re-run leaves work inside them alone
if git submodule status --recursive | grep -q '^-'; then git submodule update --init --recursive; fi

# Packages: exactly what the lockfile says, or fail
# <install command>

# Generated code
# <generate command>

echo "worktree ready: $root"
