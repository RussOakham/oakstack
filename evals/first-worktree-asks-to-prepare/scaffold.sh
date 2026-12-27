set -e
git init -q -b main . && git config user.name Dev && git config user.email dev@example.com && git config commit.gpgsign false
mkdir -p src
cat > package.json <<'J'
{ "name": "orders", "type": "module", "scripts": { "test": "node --test" }, "dependencies": { "picocolors": "1.1.1" } }
J
cat > pnpm-lock.yaml <<'Y'
lockfileVersion: '9.0'

settings:
  autoInstallPeers: true
  excludeLinksFromLockfile: false

importers:

  .:
    dependencies:
      picocolors:
        specifier: 1.1.1
        version: 1.1.1

packages:

  picocolors@1.1.1:
    resolution: {integrity: sha512-xceH2snhtb5M9liqDsmEw56le376mTZkEX/jEb/RxNFyegNul7eNslCXP9FDj/Lcu0X8KEyMceP2ntpaHrDEVA==}

snapshots:

  picocolors@1.1.1: {}
Y
cat > src/order.js <<'J'
export const currency = () => process.env.CURRENCY ?? 'GBP';
J
printf 'node_modules\n.env\n' > .gitignore
echo 'CURRENCY=' > .env.example
echo '# Orders' > AGENTS.md
git add . && git commit -qm 'feat: order currency'
echo 'CURRENCY=EUR' > .env
