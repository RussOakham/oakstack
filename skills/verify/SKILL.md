---
name: verify
description: Proves a change by using the real app the way a user does, and gives a repo its own verify skill. Use when a change needs proof, when a repo has no .claude/skills/verify, or when that skill no longer matches the app.
---

# Verify

If `.claude/skills/verify/SKILL.md` exists, follow it. When a step in it is wrong, fix the step as part of your change.

## Prove a change

Start the app, take the path a user would take, and look at the result. Then try to break it: the edge the ticket names, a bad input, the feature next door. Check side effects such as files, rows and messages, as well as the screen.

Evidence is the command or action and what came back. State what you didn't cover. "Looks right in the code" is not evidence.

| Surface | Drive it with |
|---|---|
| Web, Electron | The repo's Playwright or similar, else a browser tool. Find elements by role or label. |
| CLI, TUI | The real binary, in a scratch folder. Use tmux or a PTY for prompts. |
| Service | HTTP against a local instance, then read the stored state. |
| Library | A small script that imports the built package. |

Use your own port and data folder, and stop only what you started.

## Give a repo its verify skill

Work it out from the repo, and ask only for what you can't see, such as a test login. Write `.claude/skills/verify/SKILL.md` with a description that says to use it before committing a change to this app, and:

- **Start:** the command, from an empty data folder, and the sign that the app is ready to use.
- **Health:** one quick check that this instance is yours and is the right build.
- **Drive:** the real commands and selectors.
- **Features:** each main feature, how a user reaches it, and what they see when it works. Move these to files beside the skill past about ten.
- **Evidence:** what to capture and where.
- **Stop:** how to clean up without deleting evidence.

Put repeated steps in a script next to the skill, so the check is the same every time. If the app can't be driven yet, the missing hook is the first thing to build.

Done when you've followed the finished skill from start to stop on one feature, and it has failed once on a deliberately broken build.
