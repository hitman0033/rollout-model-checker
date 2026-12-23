import { join } from "node:path";
import ts from "typescript";
import { describe, expect, test } from "vitest";
import { loadProgram } from "../src/program.ts";

const fixture = join(import.meta.dirname, "../fixtures/email-service");

// The premise: each version is fine alone, so CI passes on both.
describe("email-service fixture", () => {
  test.each(["old", "new"])("%s version type-checks on its own", (version) => {
    const program = loadProgram(join(fixture, version));
    const errors = ts
      .getPreEmitDiagnostics(program)
      .map((d) => ts.flattenDiagnosticMessageText(d.messageText, "\n"));
    expect(program.getRootFileNames().length).toBeGreaterThan(0);
    expect(errors).toEqual([]);
  }, 30_000);
});

test.todo("milestone 1: finds the welcome-email producer and worker, with payload shapes");
test.todo("milestone 2: reports email -> to.address in both directions, with file and line");
test.todo("milestone 5: reports that old/worker.ts reads full_name after migration 002");
