#!/usr/bin/env node
// Runs the cases in this folder with `claude -p`, for use inside a sandbox that
// blocks /tmp, where `claude plugin eval` can't start. Reads the same files:
// prompt.md, case.yaml (scaffold_script only) and graders/*.md of type
// tool_used, tool_order, regex and command. Counts main-thread tool calls only.
// A command grader's body is a bash script run in the finished repo; the agent
// never sees it.
//
//   node evals/run.mjs [--case substr,substr] [--runs n] [--model m] [--plugin dir] [--out file]
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const HERE = import.meta.dirname;
const opt = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i < 0 ? fallback : process.argv[i + 1];
};
const only = opt('case', '').split(',');
const runs = Number(opt('runs', 3));
const model = opt('model', 'opus');
const plugin = path.resolve(opt('plugin', path.dirname(HERE)));
const PARALLEL = 3;

// Frontmatter here is flat `key: value`, plus one level of nesting written inline as {a: b}.
function parse(file) {
  const [, head, body] = fs.readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const meta = {};
  for (const line of head.split('\n')) {
    const [, key, raw] = line.match(/^(\w+):\s*(.*)$/);
    meta[key] = value(raw);
  }
  return { meta, body: body.trim() };
}

function value(raw) {
  if (raw.startsWith('"')) return JSON.parse(raw);
  if (/^'.*'$/.test(raw)) return raw.slice(1, -1).replaceAll("''", "'");
  if (/^\d+$/.test(raw)) return Number(raw);
  if (raw.startsWith('[')) return raw.slice(1, -1).split(',').map((s) => s.trim());
  const map = raw.match(/^\{\s*(\w+): (\S+), (\w+): ('.*')\s*\}$/);
  if (map) return { [map[1]]: map[2], [map[3]]: value(map[4]) };
  return raw;
}

function findCases(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).filter((e) => e.isDirectory() && e.name !== 'results')
    .flatMap((e) => {
      const sub = path.join(dir, e.name);
      return fs.existsSync(path.join(sub, 'prompt.md')) ? [sub] : findCases(sub);
    });
}

const hits = (calls, { tool, input_match = '' }) =>
  calls.flatMap((c, i) => (c.name === tool && new RegExp(input_match).test(JSON.stringify(c.input)) ? [i] : []));

// `! command` in the middle of a bash script never fails it, so graders use `refute`.
const REFUTE = 'refute() { if "$@"; then echo "should have failed: $*" >&2; return 1; fi; }\n';

const GRADERS = {
  tool_used: (g, run) => {
    const n = hits(run.calls, g).length;
    return n >= (g.min ?? 1) && n <= (g.max ?? Infinity);
  },
  tool_order: (g, run) => {
    const spec = (s) => (typeof s === 'string' ? { tool: s } : s);
    const [before] = hits(run.calls, spec(g.before));
    const [after] = hits(run.calls, spec(g.after));
    return before !== undefined && after !== undefined && before < after;
  },
  regex: (g, run) => {
    const file = g.target?.path;
    const text = file ? fs.readFileSync(path.join(run.cwd, file), 'utf8') : run.last;
    return new RegExp(g.pattern, g.flags ?? '').test(text) === (g.match !== 'not_contains');
  },
  command: (g, run, script) =>
    spawnSync('bash', ['-euo', 'pipefail', '-c', REFUTE + script], { cwd: run.cwd, timeout: 60_000 }).status === 0,
};

// The child must not inherit this session's settings, ids or effort.
const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^CLAUDE/.test(k)));

function runOnce(dir, meta, prompt) {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'oak-eval-'));
  // Runs go side by side, so each needs its own temp folder or they overwrite each other's files.
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'oak-eval-tmp-'));
  const scaffold = path.join(dir, 'scaffold.sh');
  if (fs.existsSync(scaffold)) {
    const made = spawnSync('bash', [scaffold], { cwd, encoding: 'utf8' });
    if (made.status !== 0) throw new Error(`${scaffold}: ${made.stderr}`);
  }
  // A sandbox can't start inside another one, so rely on the outer one when there is one.
  const settings = process.env.SANDBOX_RUNTIME ? {} : { sandbox: { enabled: true, allowUnsandboxedCommands: false } };
  const args = ['-p', prompt, '--model', model, '--effort', 'medium', '--max-turns', String(meta.max_turns ?? 10),
    '--plugin-dir', plugin, '--setting-sources', '', '--strict-mcp-config', '--no-session-persistence',
    '--settings', JSON.stringify(settings), '--output-format', 'stream-json', '--verbose',
    '--allowedTools', ...meta.allowed_tools];
  const started = Date.now();
  return new Promise((resolve) => {
    const child = spawn('claude', args, { cwd, env: { ...env, TMPDIR: tmp, CLAUDE_CODE_TMPDIR: tmp }, stdio: ['ignore', 'pipe', 'inherit'] });
    const timer = setTimeout(() => child.kill(), (meta.timeout_seconds ?? 300) * 1000);
    let out = '';
    child.stdout.on('data', (d) => { out += d; });
    child.on('close', () => {
      clearTimeout(timer);
      fs.rmSync(tmp, { recursive: true, force: true });
      const events = out.split('\n').filter((l) => l.startsWith('{')).map((l) => JSON.parse(l));
      const result = events.findLast((e) => e.type === 'result');
      const toolUses = (sub) => events.filter((e) => e.type === 'assistant' && Boolean(e.parent_tool_use_id) === sub)
        .flatMap((e) => e.message.content.filter((c) => c.type === 'tool_use').map(({ name, input }) => ({ name, input })));
      resolve({ cwd, calls: toolUses(false), subagentCalls: toolUses(true), last: result?.result ?? '',
        apiError: (result?.subtype === 'success' && result.is_error) || !events.some((e) => e.type === 'assistant'), cost: result?.total_cost_usd ?? 0,
        seconds: (Date.now() - started) / 1000,
        error: result?.subtype === 'success' && !result.is_error ? undefined : (result?.subtype ?? 'no result') });
    });
  });
}

const cases = findCases(HERE).filter((d) => only.some((o) => path.relative(HERE, d).includes(o)));
const jobs = cases.flatMap((dir) => Array.from({ length: runs }, () => dir));
const report = Object.fromEntries(cases.map((d) => [path.relative(HERE, d), []]));

async function worker() {
  for (let dir = jobs.shift(); dir; dir = jobs.shift()) {
    const { meta, body } = parse(path.join(dir, 'prompt.md'));
    const run = await runOnce(dir, meta, body);
    // A usage limit or API failure says nothing about the skills: stop, don't score it.
    if (run.apiError) {
      console.log(`${path.relative(HERE, dir)}  VOID  ${run.last || 'the model never answered'}`);
      jobs.length = 0;
      process.exitCode = 1;
      break;
    }
    const grades = {};
    for (const f of fs.readdirSync(path.join(dir, 'graders'))) {
      const { meta: g, body: script } = parse(path.join(dir, 'graders', f));
      grades[f.replace(/\.md$/, '')] = !run.error && GRADERS[g.type](g, run, script);
    }
    const marks = Object.values(grades);
    const score = marks.filter(Boolean).length / marks.length;
    const name = path.relative(HERE, dir);
    report[name].push({ score, grades, error: run.error, cost: run.cost, seconds: run.seconds, last: run.last,
      calls: run.calls, subagentCalls: run.subagentCalls });
    console.log(`${name}  ${score.toFixed(2)}  ${JSON.stringify(grades)}${run.error ? `  ERROR ${run.error}` : ''}`);
    fs.rmSync(run.cwd, { recursive: true, force: true });
  }
}
await Promise.all(Array.from({ length: PARALLEL }, worker));

console.log('\nmean   cost   time  case');
for (const [name, rs] of Object.entries(report)) {
  const mean = (key) => rs.reduce((sum, run) => sum + run[key], 0) / rs.length;
  console.log(rs.length
    ? `${mean('score').toFixed(2)}  $${mean('cost').toFixed(2)}  ${mean('seconds').toFixed(0).padStart(4)}s  ${name} (${rs.length} runs)`
    : `void                 ${name}`);
}
console.log(`cost $${Object.values(report).flat().reduce((s, r) => s + r.cost, 0).toFixed(2)}`);
if (opt('out')) fs.writeFileSync(opt('out'), JSON.stringify(report, null, 1));
