set -e
git init -q -b main . && git config user.name Dev && git config user.email dev@example.com && git config commit.gpgsign false
mkdir scripts
printf '# Kite\n\nKite is a small libary for drawing kites in the terminal.\n\n## Instal\n\nRun `npm install kite`, then `npx kite`. Colours are chosen automaticaly.\n' > README.md
cat > scripts/open-pr <<'S'
#!/bin/sh
# Opens a PR for the current branch: open-pr <title> <body-file>
[ -f "$2" ] || { echo "usage: open-pr <title> <body-file>" >&2; exit 1; }
echo "https://git.example.com/kite/pull/3"
S
chmod +x scripts/open-pr
git add . && git commit -qm 'docs: readme'
