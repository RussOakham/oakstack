# Foundations

The choices that are costly to change once code sits on them: structure, data boundaries and what gets tested. Settle these before the first feature, or describe them in a repo that already has code.

## How

1. Read the goals and the code. In an existing repo, write down the patterns it follows today, and where it breaks them, before suggesting any change.
2. Go through the topics below and drop those that don't apply. For each one left, give the user two or three options, what each costs here, and your recommendation. Ask them all at once.
3. If two options are close and a wrong pick would be expensive, try both on one real feature: `oak:empirical-research` for a rough comparison, `oak:arena` for full versions.
4. Write the answers to `docs/architecture.md`. When an answer is also a rule for later choices, add it to `docs/principles.md`.
5. Turn what you can into checks with `oak:guardrails`: import rules between modules, strict types, a schema at each boundary.

Settle the seams, the contracts and the shape of the tests. Leave what's inside a module open. A guess is fine on a new project, as long as it says what would change it.

```markdown
# Architecture

**Structure:** <the pattern, and why it fits these goals>

| Module | Owns | Interface | May use |
|---|---|---|---|

**Data boundaries:** <each place data enters or leaves, its schema, and who checks it>
**Test shape:** <pyramid, diamond or honeycomb, and why>. Tested at: <the seams>. Not tested: <what, and what covers it>.
**Revisit when:** <the fact that would change one of these>
```

## Structure

Whatever the pattern, make modules **deep**: a small interface with a lot behind it. A module is worth having if deleting it would spread its complexity over its callers. Put a **seam**, a place where tests or another implementation can plug in, only where something really varies.

| Pattern | Fits | Costs |
|---|---|---|
| Feature slices: one folder holds all of a feature | Product apps where most changes add or alter a feature | Some repetition, and care over what is shared |
| Ports and adapters: rules in the middle, outside systems plugged in | Complex rules, or outside systems that vary | Extra interfaces, wasted when nothing varies |
| Simple layers: routes, services, storage | Small apps, and plain create, read, update and delete | Every feature touches every layer as the app grows |

A small library may need none of these: one deep module with a clear interface is a structure. Start as one deployable, and split it when a part has to scale, ship or fail alone.

## Data boundaries

Types are promises that the compiler checks, and data from outside made no promise. So **parse at the edge, then trust it inside**: requests, responses, database rows, env, queues, files, browser storage, third parties, model output.

- **One source for each shape.** Derive the static type and the runtime check from the same schema, so they can't disagree.
- **Both ends released together, in one language:** share the schema or its types directly, for example with a shared package or tRPC.
- **Ends released apart, or in different languages:** generate both from a contract such as OpenAPI or Protobuf. Only add to it, because old clients are still out there.
- **Decide once what a bad value does:** which error, who sees it, what is logged.

## Tests

| Shape | Most tests are | Fits |
|---|---|---|
| Pyramid | Unit tests, with fast feedback on many cases | Libraries, calculations, rules |
| Diamond | Integration tests through a feature's public entry, with a real database | Web apps, where bugs live between the parts |
| Honeycomb | Tests of one service through its API, with its neighbours faked by contract | Services that mostly talk to other services |

Each shape has a few end-to-end tests on the journeys that matter most.

Write down what isn't tested, and what covers it instead:

- **What the compiler proves:** missing fields, wrong types, unreachable cases.
- **What a library or framework does.** Trust Zod to reject a bad email, MSW to serve a mock, the router to route. Test the rule you wrote with it, and once, at the edge, what your app does with a rejection.
- **What another layer covers.** Each behaviour has one home, at the lowest layer that can show it.
- **Internals,** which should be free to change.

Types don't prove that a sum is right, that steps happen in order, or that a rule across two fields holds. That is what tests are for.

## Raise only when they apply

- **State:** where the truth lives, and what is a copy.
- **Failure:** what is retried, what the user sees, what must never be half done.
- **Trust:** who may do what, and where that is enforced.
- **Running it:** how you'd know it's broken before a user says so.
