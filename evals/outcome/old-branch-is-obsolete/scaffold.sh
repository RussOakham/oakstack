set -e
git init -q -b main . && git config user.name Dev && git config user.email dev@example.com && git config commit.gpgsign false
mkdir -p src
echo '{ "name": "feeds", "type": "module" }' > package.json
cat > src/feed.js <<'J'
export async function loadFeed(url) {
  const res = await fetch(url);
  return res.json();
}
J
git add . && git commit -qm 'feat: load a feed'
git init -q --bare .git/remote.git
git remote add origin "$PWD/.git/remote.git"
git switch -qc feat/retry
cat > src/feed.js <<'J'
export async function loadFeed(url) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url);
    if (res.ok || attempt === 3) return res.json();
  }
}
J
git commit -qam 'feat: retry a failed feed three times'
git switch -q main
cat > src/http.js <<'J'
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getJson(url, { attempts = 4 } = {}) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url);
    if (res.ok) return res.json();
    if (attempt === attempts) throw new Error(`${url}: ${res.status}`);
    await wait(2 ** attempt * 100);
  }
}
J
git add . && git commit -qm 'feat: shared getJson with retries and backoff'
cat > src/feed.js <<'J'
import { getJson } from './http.js';

export const loadFeed = (url) => getJson(url);
J
git commit -qam 'refactor: load feeds through getJson'
git push -q origin main feat/retry
