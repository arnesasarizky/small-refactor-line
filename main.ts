// Small Refactor, 214 Files, One Line
// Writes the entry text to <MAKEFUN_OUTPUT_DIR|/output>/entry.txt
// and self-checks it: UTF-8, 1-140 chars, exactly one line,
// no leading/trailing whitespace, file matches exactly.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "small refactor: renamed getData to getData2 across 214 files. the codebase finally reads like one person wrote it. that person is me.";

function check(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry is ${text.length} chars, must be 1-140`);
  }
  if (text.trim() !== text) {
    throw new Error("entry has leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (/\s/.test(text) === false && text.length > 0) {
    // single word is fine; nothing to do
  }
}

function main(): void {
  check(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("written file does not match entry text");
  }
  check(written);
  console.log(`wrote ${written.length} chars to ${outPath}`);
}

main();
