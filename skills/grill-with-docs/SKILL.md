---
name: grill-with-docs
description: "Oak phase 2. Grills the user on a plan or idea until the decisions are shared, writing glossary terms and ADRs as they land. Use for any change worth more than a few lines, or when the user says grill."
---

> **Oak:** follow the `coordinator` skill. Ask the user questions and make decisions here in the main thread; send codebase exploration, script runs and bulk file edits to subagents, and keep only their summaries.

Call the Skill tool twice, for "grilling" and "domain-modeling".
