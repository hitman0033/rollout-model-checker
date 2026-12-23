import { readdirSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";

/** Load every .ts file under a directory as one type-checked program. */
export function loadProgram(root: string): ts.Program {
  const files = readdirSync(root, { recursive: true, encoding: "utf8" })
    .filter((f) => f.endsWith(".ts") && !f.includes("node_modules"))
    .map((f) => join(root, f));

  return ts.createProgram(files, {
    target: ts.ScriptTarget.ES2023,
    module: ts.ModuleKind.NodeNext,
    strict: true,
    noEmit: true,
    skipLibCheck: true,
    allowImportingTsExtensions: true,
    types: ["node"],
  });
}
