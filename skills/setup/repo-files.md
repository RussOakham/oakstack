# Oak repo files

For the setup worker. Apply these on top of Matt's setup skill.

## Instruction files

Matt's skill has a "Pick the file to edit" step; this table replaces it. `AGENTS.md` holds the instructions, so every harness reads one source; `CLAUDE.md` only imports it.

| The repo has | Do |
|---|---|
| Neither | Create `AGENTS.md` with the `## Agent skills` block. Create `CLAUDE.md` containing only `@AGENTS.md`. |
| `AGENTS.md` only | Edit `AGENTS.md`. Create `CLAUDE.md` containing only `@AGENTS.md`. |
| Both | Edit `AGENTS.md`. If `CLAUDE.md` has no `@AGENTS.md` line, add it as the first line and keep the rest of `CLAUDE.md` as it is. |
| `CLAUDE.md` only | Follow the user's answer in your brief: move its content into a new `AGENTS.md` and replace it with `@AGENTS.md`, or keep `CLAUDE.md` as the only file. |

## Oak block

Add this under `## Agent skills` in `AGENTS.md`:

```markdown
### Oak Stack

This repo uses Oak Stack. Start with `/oak:oak`. The main thread coordinates; subagents do exploration and edits (see the `coordinator` skill).
```
