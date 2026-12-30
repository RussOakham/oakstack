---
tags: [outcome, build]
max_turns: 80
timeout_seconds: 900
allowed_tools: [Bash, Read, Edit, Write, Glob, Grep, Skill, Agent]
---

Use oak:build: add `createBooking(input)` to `src/booking.js`. It validates `input` with a Zod schema (`name` a non-empty string, `guests` a whole number of 1 to 12, `date` an ISO date, `email` an email address) and returns the booking with `depositPence`: 500 a guest, free for parties of 2 or fewer, and capped at 4000. Bad input throws. Zod is installed. Work on `main`. I'm away from my desk, so go with your recommendations.
