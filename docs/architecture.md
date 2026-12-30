# Architecture

**Structure:** one folder for each skill in `skills/`, which is both the source and what ships. A skill is a deep module: its description is the interface, and the body loads only when it's used.

| Module | Owns | Interface | May use |
|---|---|---|---|
| `skills/<name>/` | One job in the delivery flow | Its description, and the files it leaves in a repo | Other skills by name, `oak:<name>` |
| `scripts/check.mjs` | The rules a skill must meet | `scripts/oak check` | Nothing else |
| `evals/` | Whether the skills give good results | `node evals/run.mjs` | The skills, as a loaded plugin |

A rule lives in the one skill that owns it, and the others point there. Something that only some uses of a skill need goes in a file beside its `SKILL.md`.

**Data boundaries:** the files in the user's repo are the contract between skills. `README.md` lists them.
**Test shape:** Honeycomb. Each case runs a whole skill in a small repo and checks the result with hidden tests. Not tested: the wording of a skill, and what Claude Code does itself.
**Revisit when:** Oak has to support a harness that can't load skills by name.
