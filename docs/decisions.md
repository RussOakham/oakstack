# Decisions

Choices Russell made, newest last. `oak:design-principles` says how these are used. Leave rows marked "not recorded" out of a replay test.

| Date | Question | Options | Choice | Why | Principle |
|---|---|---|---|---|---|
| 2026-12-13 | How should Oak reach each device? | not recorded | Plugin, with the repo as its own marketplace | One push updates every device | goal: one push |
| 2026-12-13 | Which harness first? | not recorded | Claude Code only for v1 | not recorded | |
| 2026-12-14 | What reasoning level do subagents use? | Per role up to xhigh, medium everywhere | Medium, and high only after a medium run fails | Cost | 5 |
| 2026-12-14 | Use Fable in review panels? | Yes, no | No | Not worth its cost | 5 |
| 2026-12-14 | How often does review run? | Until clean, once | One pass and one fix round | The first full run used about 35M tokens | 5 |
| 2026-12-14 | Where does the build run? | Planning thread, new thread | New thread | Long threads cost more every turn | 6 |
| 2026-12-29 | How to use the upstream plugins? | Keep vendoring, trim the vendored set, write our own | Write our own, with upstream as inspiration | Claude models need less instruction, and principles carry further | 3, 4 |
| 2026-12-29 | What guides agents in each phase? | Process steps, goals and principles | Goals, principles and empirical research | Lets agents manage themselves | 3 |
| 2026-12-29 | Are the drafted goals and principles right? | Correct, reorder, accept | Accept | not recorded | |
| 2026-12-29 | Bring back arena? | Leave it out, bring it back for some cases | Bring it back when the best design isn't obvious | Comparing real versions helps there | 1 |
| 2026-12-29 | Who sits on a review council? | Any other provider, none | Grok, once 4.8 is out | not recorded | |
| 2026-12-29 | Ship the new skills with 0.5.0? | One PR, two PRs | Two, as 0.5.0 and 0.6.0 | not recorded | |
| 2026-12-30 | When are architecture, data boundaries and testing strategy settled? | As they come up, at principle creation | At principle creation, from two or three common options | They should be thought about very early, without being tied to one pattern | 6 |
| 2026-12-30 | Do tests cover what a library does? | Yes, no | No, trust the library | Tests that only show Zod works are a waste | 5 |
| 2026-12-30 | May docs and comments mention old versions of the code? | Yes, only in logs | Only in logs, such as changelogs and status files | Docs should tell the truth of the code as it stands | new |
| 2026-12-30 | What should Oak keep from Theo's codebase prompts? | A skill for each, one audit skill, nothing | One audit skill with a focus, and retros that read past sessions | not recorded | 4 |
| 2027-01-01 | What is Oak Stack? | Software factory, AI-native development lifecycle (ADLC) | AI-native ADLC | People and agents drive it. A software factory is driven by events | |
