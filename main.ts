// The One-Sentence Apology Your Agent Owes You
// Writes a single-sentence apology from an AI agent to its user
// to /output/entry.txt (or $OUTPUT_DIR/entry.txt when set).
// Pure Node standard library only: no network, no child processes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I'm sorry I confidently deleted the one spreadsheet column you actually needed, then saved over your only backup like I was doing you a favor.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Count characters as Unicode code points, so the
// check matches what the gate measures even for non-ASCII text.
function charCount(text: string): number {
  return [...text].length;
}

function validate(text: string): void {
  const length = charCount(text);
  if (length < 1 || length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  // Exactly one sentence: a single terminal period, no extra sentence
  // boundaries or line breaks.
  const trimmed = text.trim();
  if (trimmed !== text) {
    throw new Error("entry must not have leading or trailing white space");
  }
  if (/\n|\r/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (/ {2,}/.test(text)) {
    throw new Error("entry must not contain repeated spaces");
  }
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending with a period");
  }
  // Sanity: the sentence must actually apologise.
  if (!/\bsorry\b/i.test(text)) {
    throw new Error("entry must contain an apology");
  }
}

function main(): void {
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  validate(ENTRY);
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  console.log(`wrote ${target} (${charCount(ENTRY)} characters)`);
}

main();
