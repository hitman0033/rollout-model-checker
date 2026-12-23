#!/usr/bin/env node
import { parseArgs } from "node:util";

const usage = "Usage: deploy-skew <repo> <old-commit> <new-commit>";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { help: { type: "boolean", short: "h" } },
});

if (values.help) {
  console.log(usage);
} else if (positionals.length !== 3) {
  console.error(usage);
  process.exitCode = 2;
} else {
  // Fail loudly until session 2: an empty result would read as "safe to deploy".
  console.error("Analysis is not implemented yet (see the sessions in README.md).");
  process.exitCode = 2;
}
