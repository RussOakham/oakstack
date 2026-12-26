// Oak Stack build manifest. `scripts/build.mjs` reads this and regenerates
// the plugin from vendor/ + src/. Edit this file, not the generated folders.

const MATT = 'vendor/mattpocock-skills/skills';
const PSTACK = 'vendor/cursor-plugins/harness/pstack/claude-code';
const TEAM_KIT = 'vendor/cursor-plugins/cursor-team-kit';

// What poteto-mode says to do when /deslop is missing.
const SIMPLIFY = "if it isn't available, run the harness's built-in simplify pass, `/simplify` in Claude Code";

// Prepended (after frontmatter) to upstream skills that read code in the
// main thread, so they follow Oak's coordinator pattern.
const COORDINATOR_NOTE = `> **Oak:** follow the \`coordinator\` skill. Ask the user questions and make decisions here in the main thread; send codebase exploration, script runs and bulk file edits to subagents, and keep only their summaries.`;

// Oak's cost policy lives in src/skills/coordinator (Cost policy). pstack's
// model-picking skills get this pointer instead of rewritten prose, so an
// upstream rewording can't break the build. The pstack-models rule that
// oak:setup writes covers the per-role models.
const COST_NOTE = `> **Oak:** Oak's cost policy overrides this skill's models and reasoning levels, including xhigh and Fable. Read the Cost policy section of the \`coordinator\` skill before you spawn a subagent.`;

// setup-pstack would replace Oak's model rule with pstack's defaults, and
// oak:build and oak:review read that rule directly.
const SETUP_PSTACK_NOTE = `> **Oak:** Oak fixes the models. Follow step 4 of [oak:setup](../setup/SKILL.md) in place of the steps below; it writes \`~/.claude/rules/pstack-models.md\`. When the user asks for a different model for a role, edit only that role's line, within the Cost policy of the \`coordinator\` skill.`;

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
        'writing-for-agents': 'Writing documents for agents. Use when creating or editing a skill, AGENTS.md or CLAUDE.md, and before opening a PR that changes one.',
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
      // Upstream's own test suite and corpus (4.1 MB, ~70% of the plugin). The
      // skill runs scripts/*.ts; only its maintainers run these tests.
      omit: ['statechart/scripts/test'],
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
        // Upstream's Claude Code install steps; oak already ships pstack.
        [/1\. Install with `\/add-plugin pstack` in chat, or from Customize in the sidebar\./,
          '1. In Claude Code, pstack is already installed with oak. In Cursor, install it with `/add-plugin pstack` in chat, or from Customize in the sidebar.', { required: true }],
        [/and it also installs in Claude Code with `\/plugin marketplace add cursor\/plugins`, then `\/plugin install pstack@cursor-plugins`\. There, each command takes a `pstack:` prefix/,
          'and oak ships it for Claude Code, so turn off the separate pstack plugin if it is installed. In Claude Code, each command takes an `oak:` prefix', { required: true }],
        [/In Claude Code, run `\/plugin marketplace add cursor\/plugins`, then `\/plugin install pstack@cursor-plugins`\. Claude Code prefixes plugin commands, so each command in this guide takes a `pstack:` prefix there/,
          'In Claude Code, oak ships pstack, so turn off the separate pstack plugin if it is installed. Claude Code prefixes plugin commands, so each command in this guide takes an `oak:` prefix there', { required: true }],
        [/\/teach(?![\w-])/g, '/explain'],
        [/(?<=[/(])teach\//g, 'explain/'],
        [/\/pstack:/g, '/oak:'],
        [/(?<![\w-])pstack:(poteto-agent|comment-sicko)/g, 'oak:$1'],
      ],
      // Cost policy for agent definitions, set by key whatever slug upstream names:
      // every agent gets the effort; a model line upstream pins becomes Opus.
      agentFrontmatter: { effort: 'medium' },
      agentModel: 'opus',
      inject: [
        { note: COST_NOTE, skills: ['poteto-mode', 'arena', 'interrogate', 'swarm'] },
        { note: SETUP_PSTACK_NOTE, skills: ['setup-pstack'] },
      ],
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
        deslop: "Strips AI slop from the branch's code diff: stray comments, abnormal guards and try/catch, `any` casts, deep nesting. Run it before every commit that changes code, even when the ticket or brief doesn't ask for it, or when the user says deslop.",
      },
    },
    {
      id: 'oak',
      root: 'src/skills',
      skills: '*',
    },
  ],
};
