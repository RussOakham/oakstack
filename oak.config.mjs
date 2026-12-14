// Oak Stack build manifest. `scripts/build.mjs` reads this and regenerates
// skills/, agents/, docs/harness/ and docs/guide/ from vendor/ + src/.
// Edit this file, not the generated folders.

const MATT = 'vendor/mattpocock-skills/skills';
const PSTACK = 'vendor/cursor-plugins/harness/pstack/claude-code';
const TEAM_KIT = 'vendor/cursor-plugins/cursor-team-kit';

// What poteto-mode says to do when /deslop is missing.
const SIMPLIFY = "if it isn't available, run the harness's built-in simplify pass, `/simplify` in Claude Code";

// Prepended (after frontmatter) to upstream skills that read code in the
// main thread, so they follow Oak's coordinator pattern.
const COORDINATOR_NOTE = `> **Oak:** follow the \`coordinator\` skill. Ask the user questions and make decisions here in the main thread; send codebase exploration, script runs and bulk file edits to subagents, and keep only their summaries.`;

// Oak cost policy: no Fable anywhere; subagents run at medium; high only
// after a medium run of the same brief failed. Injected into pstack's
// model-picking skills and enforced by the rewrites below.
const COST_NOTE = `> **Oak cost policy:** subagents run at \`medium\` reasoning, on Opus or Sonnet in every role and panel seat; Fable stays out. Go to \`high\`, the ceiling, only after a \`medium\` run of the same brief failed its check, and say so.`;
const KEEP_LADDER = { except: ['skills/setup-pstack/', 'docs/harness/claude-code.md'] };

export default {
  // Relative links in upstream text that are examples, not real files.
  allowDangling: [
    'skills/domain-modeling/GLOSSARY-FORMAT.md -> ./src/ordering/GLOSSARY.md',
    'skills/domain-modeling/GLOSSARY-FORMAT.md -> ./src/billing/GLOSSARY.md',
    'skills/domain-modeling/GLOSSARY-FORMAT.md -> ./src/fulfillment/GLOSSARY.md',
    'skills/wayfinder/SKILL.md -> link',
  ],
  sources: [
    {
      id: 'matt',
      license: 'vendor/mattpocock-skills/LICENSE',
      // Flattened: <category>/<skill> -> skills/<skill>
      skills: [
        // engineering
        'engineering/ask-matt',
        'engineering/codebase-design',
        { from: 'engineering/code-review', as: 'spec-review' },
        'engineering/diagnosing-bugs',
        'engineering/domain-modeling',
        'engineering/grill-with-docs',
        'engineering/improve-codebase-architecture',
        'engineering/prototype',
        'engineering/research',
        'engineering/retro',
        'engineering/setup-matt-pocock-skills',
        'engineering/tdd',
        'engineering/to-spec',
        'engineering/to-tickets',
        'engineering/triage',
        'engineering/wayfinder',
        'engineering/wizard',
        // productivity
        'productivity/grill-me',
        'productivity/grilling',
        'productivity/handoff',
        'productivity/teach',
        'productivity/to-questionnaire',
        'productivity/wait-what',
        'productivity/writing-for-agents',
        // Left out on purpose: implement, implement-spec (replaced by /oak:build),
        // pr (pstack's opening-a-pr playbook owns PRs).
      ],
      root: MATT,
      rewrites: [
        // Matt's code-review ships as spec-review (avoids Claude Code's built-in /code-review).
        [/(?<![\w-])code-review(?![\w-])/g, 'spec-review'],
        [/\/implement(-spec)?(?![\w-])/g, '/oak:build'],
      ],
      // Oak phases 2–3: /oak:oak runs these through the Skill tool.
      modelInvocable: ['grill-with-docs', 'to-spec', 'to-tickets'],
      // Their upstream descriptions were human-facing; as model-invoked skills they need triggers.
      descriptions: {
        'grill-with-docs': 'Oak phase 2. Grills the user on a plan or idea until the decisions are shared, writing glossary terms and ADRs as they land. Use for any change worth more than a few lines, or when the user says grill.',
        'to-spec': 'Oak phase 3. Turns the decisions agreed in this thread into a spec in the issue tracker, with no new interview. Use after grilling.',
        'to-tickets': 'Oak phase 3. Breaks an agreed spec into tracer-bullet tickets with blocking edges in the issue tracker. Use after the spec.',
      },
      inject: {
        note: COORDINATOR_NOTE,
        skills: [
          'grill-with-docs', 'to-spec', 'to-tickets', 'triage', 'wayfinder',
          'improve-codebase-architecture', 'domain-modeling', 'diagnosing-bugs',
        ],
      },
    },
    {
      id: 'pstack',
      license: `${PSTACK}/LICENSE`,
      root: `${PSTACK}/skills`,
      skills: '*',
      exclude: ['tdd'], // Matt's tdd wins; pstack's ../tdd/SKILL.md links resolve to it.
      rename: { teach: 'explain' }, // Matt keeps `teach`.
      agents: `${PSTACK}/agents`,
      docs: { [`${PSTACK}/docs/harness`]: 'docs/harness', [`${PSTACK}/docs/guide`]: 'docs/guide' },
      rewrites: [
        // cursor-team-kit's deslop, control-ui and control-cli ship with oak (source below).
        [/`\/deslop` from the `cursor-team-kit` plugin\./, `\`/deslop\` (${SIMPLIFY}).`, { required: true }],
        [/(`control-ui` or `control-cli`) from `cursor-team-kit`/g, '$1', { required: true }],
        [/Run `\/deslop` from `cursor-team-kit` over the diff before commit\./, `Run \`/deslop\` over the diff before commit (${SIMPLIFY}).`, { required: true }],
        [/\(the `deslop` skill from the `cursor-team-kit` plugin \(`\/deslop`\)\)/, `(\`/deslop\`; ${SIMPLIFY})`, { required: true }],
        [/ship in the `cursor-team-kit` plugin\./, 'ship with oak. If `/deslop` is missing, use the built-in `/simplify`.', { required: true }],
        [/`\/deslop` ships in the `cursor-team-kit` plugin, not in pstack\. If you don't have it, ask for the same outcome in plain words:/,
          "If `/deslop` isn't available, run the built-in `/simplify` pass, or ask for the same outcome in plain words:", { required: true }],
        [/\/teach(?![\w-])/g, '/explain'],
        [/(?<=[/(])teach\//g, 'explain/'],
        [/\/pstack:/g, '/oak:'],
        [/(?<![\w-])pstack:(poteto-agent|comment-sicko)/g, 'oak:$1'],
        // Cost policy (see COST_NOTE). Frontmatter first, before the slug rewrite.
        [/^model: claude-opus-5-5-xhigh-fast$/m, 'model: opus\neffort: medium', { required: true }],
        [/^(description: A deranged comment-hater.*)$/m, '$1\neffort: medium', { required: true }],
        [/claude-opus-5-5-x?high-fast/g, 'claude-opus-5-5-medium-fast', { ...KEEP_LADDER, required: true }],
        [/claude-fable-5-2-high/g, 'claude-sonnet-5-5-medium', { ...KEEP_LADDER, required: true }],
        [/\*\*Fable 5\.2 is an exception\.\*\*[^\n]*/,
          '**Oak: never run Fable 5.2.** When two `medium` runs of the same brief fail their check, run it once more at `high` and say so.',
          { required: true }],
        [/Raise any other role one step, up to xhigh, for the hardest or subtlest work, lower it one step for judgment, and two or more steps for routine work\. No role runs above xhigh\./,
          'Every other role runs at `medium`, and routine work may go lower. Raise a role to `high` only after a `medium` run of the same brief failed its check. No role runs above `high`.',
          { required: true }],
      ],
      inject: {
        note: COST_NOTE,
        // poteto-mode gets the policy through the rewritten sentences above instead.
        skills: ['arena', 'interrogate', 'swarm', 'setup-pstack'],
      },
    },
    {
      id: 'cursor-team-kit',
      license: `${TEAM_KIT}/LICENSE`,
      root: `${TEAM_KIT}/skills`,
      skills: ['deslop', 'control-ui', 'control-cli'],
      rewrites: [
        // No verify-this skill ships; verifiers are poteto-mode's.
        [/for `verify-this`/, 'for the verifier', { required: true }],
      ],
      descriptions: {
        deslop: "Strips AI slop from the branch's code diff: stray comments, abnormal guards and try/catch, `any` casts, deep nesting. Use before each commit, or when the user says deslop.",
      },
    },
    {
      id: 'oak',
      root: 'src/skills',
      skills: '*',
    },
  ],
};
