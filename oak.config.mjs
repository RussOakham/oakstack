// Oak Stack build manifest. `scripts/build.mjs` reads this and regenerates
// skills/, agents/, docs/harness/ and docs/guide/ from vendor/ + src/.
// Edit this file, not the generated folders.

const MATT = 'vendor/mattpocock-skills/skills';
const PSTACK = 'vendor/cursor-plugins/harness/pstack/claude-code';

// Prepended (after frontmatter) to upstream skills that read code in the
// main thread, so they follow Oak's coordinator pattern.
const COORDINATOR_NOTE = `> **Oak:** follow the \`coordinator\` skill. Ask the user questions and make decisions here in the main thread; send codebase exploration, script runs and bulk file edits to subagents, and keep only their summaries.`;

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
        [/\/teach(?![\w-])/g, '/explain'],
        [/(?<=[/(])teach\//g, 'explain/'],
        [/\/pstack:/g, '/oak:'],
        [/(?<![\w-])pstack:(poteto-agent|comment-sicko)/g, 'oak:$1'],
      ],
    },
    {
      id: 'oak',
      root: 'src/skills',
      skills: '*',
    },
  ],
};
