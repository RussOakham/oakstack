---
name: grill-with-docs
description: A relentless interview to sharpen a plan or design, which also creates docs (ADR's and glossary) as we go.
disable-model-invocation: true
---

> **Oak:** follow the `coordinator` skill. Ask the user questions and make decisions here in the main thread; send codebase exploration, script runs and bulk file edits to subagents, and keep only their summaries.

Call the Skill tool twice, for "grilling" and "domain-modeling".
