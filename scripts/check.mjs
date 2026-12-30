#!/usr/bin/env node
// Checks what the plugin ships: skill frontmatter, links, references between
// skills, size limits and the shape of the eval cases. Prints every problem.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.dirname(import.meta.dirname);
const LIMITS = { skill: 900, description: 60, allDescriptions: 800 };
const GRADERS = ['tool_used', 'tool_order', 'regex', 'command'];

const problems = [];
const words = (text) => text.split(/\s+/).filter(Boolean).length;
const read = (...parts) => fs.readFileSync(path.join(ROOT, ...parts), 'utf8');
const walk = (dir) => fs.readdirSync(path.join(ROOT, dir), { recursive: true }).map((f) => path.join(dir, f));

const skills = fs.readdirSync(path.join(ROOT, 'skills'));
let total = 0;
let loaded = 0;
for (const name of skills) {
  const file = `skills/${name}/SKILL.md`;
  const [, head, body] = read(file).match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  if (!head) { problems.push(`${file}: no frontmatter`); continue; }
  if (head.match(/^name: (.*)$/m)?.[1] !== name) problems.push(`${file}: name must be "${name}"`);
  const description = head.match(/^description: (.*)$/m)?.[1] ?? '';
  if (!description) problems.push(`${file}: no description`);
  if (words(description) > LIMITS.description) problems.push(`${file}: description is ${words(description)} words, over ${LIMITS.description}. It loads in every session.`);
  if (words(body) > LIMITS.skill) problems.push(`${file}: ${words(body)} words, over ${LIMITS.skill}. Cut it, or move what only some uses need into a file beside it.`);
  total += words(body);
  if (!/^disable-model-invocation: true$/m.test(head)) loaded += words(description);
}
if (loaded > LIMITS.allDescriptions) problems.push(`skills: descriptions are ${loaded} words in all, over ${LIMITS.allDescriptions}. They load in every session, so cut or merge a skill before adding one.`);

const docs = [...walk('skills'), ...walk('docs'), 'README.md', 'CHANGELOG.md', 'AGENTS.md', 'evals/README.md'].filter((f) => f.endsWith('.md'));
for (const file of docs) {
  const text = read(file);
  for (const [, target] of text.matchAll(/\]\(([^)\s#]+)[^)]*\)/g)) {
    if (/^[a-z]+:/.test(target)) continue;
    if (!fs.existsSync(path.resolve(ROOT, path.dirname(file), target))) problems.push(`${file}: broken link ${target}`);
  }
  for (const [, name] of text.matchAll(/\boak:([a-z][a-z-]*)/g)) {
    if (!skills.includes(name)) problems.push(`${file}: no skill called oak:${name}`);
  }
}

for (const file of walk('evals').filter((f) => /graders\/[^/]+\.md$/.test(f))) {
  if (/^\s*!/m.test(read(file))) problems.push(`${file}: a line that starts with "!" never fails a bash script. Use "refute <command>".`);
  const type = read(file).match(/^type: (.*)$/m)?.[1];
  if (!GRADERS.includes(type)) problems.push(`${file}: grader type "${type}" is not one that evals/run.mjs can score`);
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`${skills.length} skills, ${total} words, descriptions ${loaded} of ${LIMITS.allDescriptions} words`);
