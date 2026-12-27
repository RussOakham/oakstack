set -e
git init -q -b main . && git config user.name Dev && git config user.email dev@example.com && git config commit.gpgsign false
mkdir -p src scripts
echo '{ "name": "orders", "type": "module", "scripts": { "test": "node --test" } }' > package.json
echo "export const currency = () => process.env.CURRENCY ?? 'GBP';" > src/order.js
cat > scripts/worktree-setup.sh <<'S'
#!/usr/bin/env bash
# Gets a new git worktree ready to work in. Safe to re-run.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
main="$(git worktree list --porcelain | sed -n '1s/^worktree //p')"
[ -e .env ] || cp "$main/.env" .env
echo "worktree ready: $PWD"
S
cat > AGENTS.md <<'M'
# Orders

### Worktrees

In a new worktree, run `bash scripts/worktree-setup.sh` before anything else. It is safe to re-run. When a worktree starts to need something new, add it to that script.
M
echo '@AGENTS.md' > CLAUDE.md
printf 'node_modules\n.env\n' > .gitignore
echo '.env' > .worktreeinclude
git add . && git commit -qm 'feat: order currency'
echo 'CURRENCY=EUR' > .env
