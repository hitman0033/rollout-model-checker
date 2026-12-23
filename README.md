# Rollout Model Checker

Compares two commits of a TypeScript service and reports changes that are correct
in the new version but break while old and new run side by side during a deploy.

**Status: scaffold.** The CLI parses its arguments and exits with an error; no analysis exists yet.

## Setup

Needs Node 22.18 or later, which runs the `.ts` files directly, so there is no build step.

```sh
npm ci
npm test
npm run typecheck
npm start -- <repo> <old-commit> <new-commit>
```

Redis and PostgreSQL are only needed from milestone 4. Copy `.env.example` to `.env` then.

## Layout

- `src/cli.ts`: command-line entry point
- `src/program.ts`: loads a directory into the TypeScript compiler API
- `fixtures/email-service/`: old and new versions of a tiny service with two planted bugs
- `test/`: Vitest tests, with a `todo` for each upcoming fixture check

The planted bugs:

1. The job payload changes from `email` to `to.address`, so each worker crashes on the other version's jobs.
2. Migration 002 renames `users.full_name`, which the old worker still reads.

## Milestones

Each one is finished and tested before the next starts.

- [ ] 1. Contract extraction using the TypeScript Compiler API
- [ ] 2. Contract graph and compatibility analysis engine
- [ ] 3. Rollout state machine and exhaustive bounded search
- [ ] 4. Counterexample replay engine
- [ ] 5. Database column and cache contracts
- [ ] 6. Real-world repository integration and validation

## TypeScript version

TypeScript is pinned to 6.0.3. Version 7 no longer exports the classic compiler API
(`ts.createProgram` and the type checker) that this tool is built on.

## License

[MIT](LICENSE)
