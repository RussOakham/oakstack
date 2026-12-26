#!/usr/bin/env node
// Regenerates the plugin's skills/, agents/, docs/harness/, docs/guide/ and
// licenses/ from vendor/ + src/ per oak.config.mjs. Fails on name collisions,
// leftover upstream references, or broken relative links.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const r = (...p) => path.join(ROOT, ...p);
const config = (await import(pathToFileURL(r('oak.config.mjs')).href)).default;

const GENERATED = ['skills', 'agents', 'docs/harness', 'docs/guide', 'licenses'];
const TEXT = new Set(['.md', '.mdc', '.txt', '.json', '.yaml', '.yml', '.sh', '.mjs', '.js', '.ts', '.py']);
// References that must not survive the rewrites.
const FORBIDDEN = [
  [/\/pstack:/, 'pstack slash command'],
  [/(?<![\w-])pstack:(poteto-agent|comment-sicko)/, 'pstack agent id'],
  [/\/implement(-spec)?(?![\w-])/, 'Matt /implement (use /oak:build)'],
  [/cursor-team-kit/, 'cursor-team-kit reference (deslop, control-ui and control-cli ship with oak)'],
];

const errors = [];
const fail = (msg) => errors.push(msg);

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}

// `omit` lists paths (relative to ROOT) that stay out of the output: upstream
// test suites and fixtures every device would otherwise download and agents grep.
function copyTree(src, dest, omit = []) {
  if (!fs.existsSync(src)) return fail(`missing source: ${path.relative(ROOT, src)}`);
  if (fs.existsSync(dest)) return fail(`name collision: ${path.relative(ROOT, dest)}`);
  const filter = (p) => !omit.some((o) => p === r(o) || p.startsWith(r(o) + path.sep));
  // dereference: Grok skips skill files that symlink outside the plugin.
  fs.cpSync(src, dest, { recursive: true, dereference: true, filter });
}

// A rewrite is [regex, replacement, { except: [path prefixes], required }].
// `required` fails the build when upstream text drifts and nothing matches.
const isExcepted = (f, except = []) => except.some((p) => path.relative(ROOT, f).startsWith(p));

function rewriteFiles(files, rewrites = []) {
  const hits = new Array(rewrites.length).fill(0);
  for (const f of files) {
    if (!TEXT.has(path.extname(f))) continue;
    let s = fs.readFileSync(f, 'utf8');
    const before = s;
    rewrites.forEach(([re, to, opts = {}], i) => {
      if (isExcepted(f, opts.except)) return;
      const next = s.replace(re, to);
      if (next !== s) hits[i]++;
      s = next;
    });
    if (s !== before) fs.writeFileSync(f, s);
  }
  rewrites.forEach(([re, , opts = {}], i) => { if (opts.required && !hits[i]) fail(`rewrite matched nothing: ${re}`); });
}

function setFrontmatterName(skillMd, name) {
  const s = fs.readFileSync(skillMd, 'utf8');
  fs.writeFileSync(skillMd, s.replace(/^(---\n[\s\S]*?^name:\s*).*$/m, `$1${name}`));
}

function injectNote(skillMd, note) {
  const s = fs.readFileSync(skillMd, 'utf8');
  const m = s.match(/^---\n[\s\S]*?\n---\n/);
  const head = m ? m[0] : '';
  fs.writeFileSync(skillMd, `${head}\n${note}\n${s.slice(head.length)}`);
}

// Sets each key in `fields` in an agent's frontmatter (replacing or adding the
// line), and replaces an existing `model:` line with `model`.
function setFrontmatter(agentMd, fields = {}, model) {
  const s = fs.readFileSync(agentMd, 'utf8');
  const m = s.match(/^---\n([\s\S]*?\n)---\n/);
  if (!m) return fail(`agentFrontmatter: ${path.relative(ROOT, agentMd)} has no frontmatter`);
  let head = m[1];
  if (model) head = head.replace(/^model:.*$/m, `model: ${model}`);
  for (const [key, value] of Object.entries(fields)) {
    const line = `${key}: ${value}`;
    const re = new RegExp(`^${key}:.*$`, 'm');
    head = re.test(head) ? head.replace(re, line) : `${head}${line}\n`;
  }
  fs.writeFileSync(agentMd, `---\n${head}---\n${s.slice(m[0].length)}`);
}

function listSkills(source) {
  if (source.skills !== '*') return source.skills.map((s) => (typeof s === 'string' ? { from: s } : s));
  const root = r(source.root);
  if (!fs.existsSync(root)) return [];
  return fs.readdirSync(root, { withFileTypes: true })
    .filter((e) => e.isDirectory() && fs.existsSync(path.join(root, e.name, 'SKILL.md')))
    .filter((e) => !(source.exclude ?? []).includes(e.name))
    .map((e) => ({ from: e.name }));
}

function gitSha(dir) {
  try { return execFileSync('git', ['-C', dir, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(); }
  catch { return 'unknown'; }
}

// 1. Clean generated output.
for (const g of GENERATED) fs.rmSync(r(g), { recursive: true, force: true });
fs.mkdirSync(r('skills'), { recursive: true });

// 2. Copy, rename, rewrite.
const provenance = [];
for (const source of config.sources) {
  const copied = [];
  for (const { from, as } of listSkills(source)) {
    const base = path.basename(from);
    const name = as ?? source.rename?.[base] ?? base;
    const dest = r('skills', name);
    const omit = (source.omit ?? []).map((o) => path.join(source.root, o));
    copyTree(r(source.root, from), dest, omit);
    if (!fs.existsSync(dest)) continue;
    if (name !== base) setFrontmatterName(path.join(dest, 'SKILL.md'), name);
    copied.push(dest);
    provenance.push({ skill: name, source: source.id, from: base });
  }
  if (source.agents) {
    fs.mkdirSync(r('agents'), { recursive: true });
    for (const f of fs.readdirSync(r(source.agents))) {
      copyTree(r(source.agents, f), r('agents', f));
      copied.push(r('agents', f));
      if (f.endsWith('.md') && (source.agentFrontmatter || source.agentModel)) {
        setFrontmatter(r('agents', f), source.agentFrontmatter, source.agentModel);
      }
    }
  }
  for (const [from, to] of Object.entries(source.docs ?? {})) {
    copyTree(r(from), r(to));
    copied.push(r(to));
  }
  for (const o of source.omit ?? []) if (!fs.existsSync(r(source.root, o))) fail(`omit path missing upstream: ${o}`);
  const files = copied.flatMap((p) => (fs.statSync(p).isDirectory() ? walk(p) : [p]));
  rewriteFiles(files, source.rewrites);
  // Oak-facing descriptions for upstream skills whose own are human-facing summaries.
  for (const [name, text] of Object.entries(source.descriptions ?? {})) {
    const md = r('skills', name, 'SKILL.md');
    if (!fs.existsSync(md)) { fail(`descriptions target missing: ${name}`); continue; }
    const before = fs.readFileSync(md, 'utf8');
    const after = before.replace(/^description:.*$/m, `description: ${JSON.stringify(text)}`);
    if (after === before) fail(`descriptions: ${name} has no single-line description`);
    fs.writeFileSync(md, after);
  }
  // Phase skills /oak:oak runs through the Skill tool must be model-invocable.
  for (const name of source.modelInvocable ?? []) {
    const md = r('skills', name, 'SKILL.md');
    if (!fs.existsSync(md)) { fail(`modelInvocable target missing: ${name}`); continue; }
    const before = fs.readFileSync(md, 'utf8');
    const after = before.replace(/^disable-model-invocation:\s*true\n/m, '');
    if (after === before) fail(`modelInvocable: ${name} has no disable-model-invocation line`);
    fs.writeFileSync(md, after);
  }
  for (const { note, skills } of [source.inject ?? []].flat()) {
    for (const name of skills) {
      const md = r('skills', name, 'SKILL.md');
      if (fs.existsSync(md)) injectNote(md, note); else fail(`inject target missing: ${name}`);
    }
  }
  if (source.license) {
    fs.mkdirSync(r('licenses'), { recursive: true });
    fs.copyFileSync(r(source.license), r('licenses', `${source.id}-LICENSE`));
  }
}

// 3. Checks.
const generatedFiles = GENERATED.filter((g) => fs.existsSync(r(g))).flatMap((g) => walk(r(g)));

for (const dir of fs.readdirSync(r('skills'))) {
  const md = r('skills', dir, 'SKILL.md');
  const name = fs.readFileSync(md, 'utf8').match(/^name:\s*(.+)$/m)?.[1]?.trim().replace(/^["']|["']$/g, '');
  if (name !== dir) fail(`skills/${dir}: frontmatter name is "${name}"`);
}

const dangling = [];
for (const f of generatedFiles.filter((f) => f.endsWith('.md'))) {
  const s = fs.readFileSync(f, 'utf8');
  for (const [re, what, except] of FORBIDDEN) if (!isExcepted(f, except) && re.test(s)) fail(`${path.relative(ROOT, f)}: leftover ${what}`);
  for (const m of s.matchAll(/\]\(([^)\s]+)\)/g)) {
    const target = m[1].split('#')[0];
    if (!target || /^[a-z]+:/i.test(target) || target.startsWith('/')) continue;
    if (!fs.existsSync(path.resolve(path.dirname(f), decodeURI(target)))) {
      dangling.push(`${path.relative(ROOT, f)} -> ${m[1]}`);
    }
  }
}
const allowed = new Set(config.allowDangling ?? []);
for (const d of dangling) if (!allowed.has(d)) fail(`broken link: ${d}`);

// 4. Provenance.
const upstream = {
  'mattpocock-skills': gitSha(r('vendor/mattpocock-skills')),
  'cursor-plugins (pstack)': gitSha(r('vendor/cursor-plugins')),
};
fs.writeFileSync(r('skills', '.provenance.json'), `${JSON.stringify({ upstream, skills: provenance }, null, 2)}\n`);

if (errors.length) {
  console.error(`build failed (${errors.length}):\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
console.log(`built ${provenance.length} skills from ${config.sources.length} sources`);
