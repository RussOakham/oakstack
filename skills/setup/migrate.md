# From Oak 0.4 and earlier

- **`AGENTS.md`:** replace the old `## Agent skills` section, with its Oak Stack, triage label and domain doc parts, with the new block. Keep anything the user added.
- **`docs/agents/`:** keep `issue-tracker.md`, and drop the parts about triage and wayfinding. Delete `triage-labels.md` and `domain.md` unless the user changed them, or something else in the repo still uses them: search for both names first, including in `.agents/skills/`. Another person may work here without Oak.
- **`GLOSSARY.md` and `docs/adr/`:** keep both. ADRs are a good source for principles and `docs/architecture.md`. New decisions go in `docs/decisions.md`.
- **Verification skills** named `verify-<app>`: move the main one to `.claude/skills/verify/`.
- **`~/.claude/rules/pstack-models.md`:** nothing reads it now, because the `coordinator` skill holds the model rules. Tell the user they can delete it.

Old commands and their replacements:

| Old | New |
|---|---|
| `grill-with-docs`, `grill-me`, `grilling`, `domain-modeling`, `wayfinder` | `oak:grill` |
| `codebase-design`, `improve-codebase-architecture` | `oak:design-principles` |
| `to-spec`, `to-tickets` | `oak:scope` |
| `research`, `prototype` | `oak:empirical-research` |
| `tdd`, `deslop`, `poteto-mode` | `oak:build` |
| `create-verification-skill`, `control-ui`, `control-cli` | `oak:verify` |
| `spec-review`, `interrogate`, `no-comments` | `oak:review` |
| `diagnosing-bugs` | `oak:diagnose` |
| `retro`, `reflect`, `correct` | `oak:guardrails` |
