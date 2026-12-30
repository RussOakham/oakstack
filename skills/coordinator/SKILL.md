---
name: coordinator
description: When to delegate, which models and effort to use, and what agents may decide alone. Use in every Oak flow and before spawning a subagent.
---

# Coordinator

The main thread owns the goal, the decisions and the conversation. It does the work itself unless a subagent does it better.

## Delegate when

- **The reading is bulky and the answer is short:** wide searches, long logs, many pages.
- **Fresh eyes matter:** review, or testing the principles.
- **Pieces are independent** and can run at the same time.
- **This thread is long** and the next piece stands alone, such as the next ticket.

Otherwise do it here. A handover costs a second reading of the same code.

Brief a worker with the goal and why it matters, where to look (absolute paths), what done looks like and how to prove it, and the limits. Leave the method to it. Ask for a short report with evidence, and check that evidence before relying on it. If the session has a git MCP server, name its commit tool, because it can sign where a sandboxed shell can't.

## Decide or ask

Decide when it can be undone and a principle settles it, or `docs/principles.md` lists it under **Agents may decide**. Say what you chose and why.

Ask when it can't be undone, spends money, reaches people outside the project, changes a goal, or no principle covers it. While you wait, carry on with whatever doesn't depend on the answer.

## Cost

- Subagents run at `effort: "medium"`. Use `low` for routine work, and `high` only to retry something that failed its check at `medium`.
- `opus` for design, building, debugging and review. `sonnet` for small, local edits and searches.
- Fable and efforts above `high` stay out unless the user asks for them by name.
- Keep output small: `git diff --stat` before a diff, line ranges rather than whole files, long logs to a file.

## Writing to the user

Open with the outcome. Use plain words, short sentences and real numbers. Say what is proven and what isn't.
