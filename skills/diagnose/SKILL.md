---
name: diagnose
description: Finds the cause of a bug, flaky test or slowdown with a check that fails on demand, then fixes it. Use when something is broken, throwing, flaky or slow and the cause isn't obvious.
---

# Diagnose

1. **Get it to fail on demand.** One command that fails with the user's exact symptom, in seconds, every time. This comes before any theory. Try, in order: a test, a request or CLI call, a browser script, a replayed trace, random inputs, `git bisect`, old against new on the same input. For a flaky bug, loop it and add load until it fails often. For a slowdown, the check is a measurement with a threshold.
2. **Shrink it** until every remaining part is needed for the failure.
3. **Find the cause.** List the few explanations that fit, and what each predicts. Run the test that separates them, changing one thing at a time. Tag temporary logs with one unique prefix.
4. **Fix the cause.** Turn the small case into a regression test where the bug really happens, see it fail, then fix the first place that went wrong, not the place where it showed. If two fixes based on the same idea fail, test the idea.
5. **Confirm.** The original command passes, the test passes, and a search for your log prefix finds nothing.

If you can't get it to fail, stop there. Say what you tried, and ask for access, a captured trace, or leave to add logging.

Keep secrets out of what you show. Put the cause in the commit message, and use `oak:guardrails` if a check could rule out the whole class.
