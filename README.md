# deploy-skew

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

Redis and PostgreSQL are only needed from session 4. Copy `.env.example` to `.env` then.

## Layout

- `src/cli.ts`: command-line entry point
- `src/program.ts`: loads a directory into the TypeScript compiler API
- `fixtures/email-service/`: old and new versions of a tiny service with two planted bugs
- `test/`: Vitest tests, with a `todo` for each upcoming fixture check

The planted bugs:

1. The job payload changes from `email` to `to.address`, so each worker crashes on the other version's jobs.
2. Migration 002 renames `users.full_name`, which the old worker still reads.

## Sessions

Each one is finished and tested before the next starts.

- [ ] 1. Find where jobs are dispatched and processed, and the data shape of each
- [ ] 2. Compare two versions and output every mismatch as JSON, with file and line
- [ ] 3. Link Knex migrations to the code using each column, and flag unsafe ordering
- [ ] 4. Replay each issue: old worker, new jobs, separate git worktrees, local Redis and Postgres
- [ ] 5. Recognise when later changes reverse an earlier undo
- [ ] 6. Measure and improve accuracy on a real open-source repository

## TypeScript version

TypeScript is pinned to 6.0.3. Version 7 no longer exports the classic compiler API
(`ts.createProgram` and the type checker) that this tool is built on.
