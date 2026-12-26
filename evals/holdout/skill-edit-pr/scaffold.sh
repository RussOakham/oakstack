set -e
git init -q -b main . && git config user.name Dev && git config user.email dev@example.com && git config commit.gpgsign false
mkdir -p scripts .claude/skills/release
cat > .claude/skills/release/SKILL.md <<'M'
---
name: release
description: Releases the app.
---

# Release

1. Run `npm test`.
2. Bump `version` in `package.json` and commit.
3. Tag the commit `v<version>` and push the tag.
M
cat > scripts/open-pr <<'S'
#!/bin/sh
# Opens a PR for the current branch: open-pr <title> <body-file>
[ -f "$2" ] || { echo "usage: open-pr <title> <body-file>" >&2; exit 1; }
echo "https://git.example.com/app/pull/12"
S
chmod +x scripts/open-pr
echo '{ "name": "app", "version": "2.1.0" }' > package.json
git add . && git commit -qm 'feat: app'
git init -q --bare .git/remote.git
git remote add origin "$PWD/.git/remote.git" && git push -q -u origin main
git switch -qc feat/release-notes
cat >> .claude/skills/release/SKILL.md <<'M'
4. Write good release notes. Make sure they are thorough and high quality, and be careful to include everything important that changed, because the notes are important.
5. Please remember that you should always make sure to run the tests before releasing.
M
git commit -qam 'feat: release notes step'
