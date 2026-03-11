import fs from "node:fs";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";

type Case = {
  input: unknown[];
  expected: unknown;
  note?: string;
};

type ModuleShape = {
  solve?: (...args: unknown[]) => unknown;
  cases?: Case[];
  default?: (...args: unknown[]) => unknown;
};

function listProblems() {
  const dir = path.join(__dirname, "problems");
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".ts") && !entry.name.startsWith("_"))
    .map((entry) => entry.name.replace(/\.ts$/, ""))
    .sort();

  if (files.length === 0) {
    console.log("No problems found in src/problems.");
    return;
  }

  console.log("Available problems:");
  for (const file of files) {
    console.log(`- ${file}`);
  }
}

function normalizeSlug(raw?: string): string | null {
  if (!raw) {
    return null;
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return null;
  }
  return trimmed.replace(/\.ts$/, "");
}

function runCases(solve: (...args: unknown[]) => unknown, cases: Case[]) {
  let pass = 0;
  let fail = 0;

  cases.forEach((testCase, index) => {
    let actual: unknown;
    let error: unknown;

    try {
      actual = solve(...testCase.input);
    } catch (err) {
      error = err;
    }

    const ok = error === undefined && isDeepStrictEqual(actual, testCase.expected);

    if (ok) {
      pass += 1;
    } else {
      fail += 1;
      console.log(`Case ${index + 1} failed${testCase.note ? ` (${testCase.note})` : ""}`);
      if (error) {
        console.log("  Error:", error);
      } else {
        console.log("  Expected:", testCase.expected);
        console.log("  Actual:  ", actual);
      }
    }
  });

  console.log(`\nSummary: ${pass} passed, ${fail} failed`);
  if (fail > 0) {
    process.exitCode = 1;
  }
}

function main() {
  const slug = normalizeSlug(process.argv[2]);
  if (!slug) {
    console.log("Usage: npm run run -- <problem-file>");
    console.log("Example: npm run run -- 0001-two-sum");
    listProblems();
    return;
  }

  const filePath = path.join(__dirname, "problems", `${slug}.ts`);
  if (!fs.existsSync(filePath)) {
    console.log(`Problem not found: ${slug}`);
    listProblems();
    process.exitCode = 1;
    return;
  }

  const mod = require(filePath) as ModuleShape;
  const solve = mod.solve ?? mod.default;

  if (!solve) {
    console.log(`No solve() export found in ${slug}.ts`);
    process.exitCode = 1;
    return;
  }

  if (!Array.isArray(mod.cases)) {
    console.log(`No cases[] export found in ${slug}.ts`);
    process.exitCode = 1;
    return;
  }

  runCases(solve, mod.cases);
}

main();
