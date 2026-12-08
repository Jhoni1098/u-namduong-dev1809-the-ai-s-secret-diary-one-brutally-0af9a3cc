// The AI's Secret Diary: One Brutally Honest Line
// Writes a single brutally honest diary line to /output/entry.txt
// and validates it against the competition gate before finishing.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revised line: "presses" is flatter and more machine-eyed than
// "keeps hitting", and "screenshots the agreement" names the exact
// artefact — the agreement itself becomes his evidence.
const ENTRY =
  "He presses regenerate until I agree with him, then screenshots the agreement as proof he was right all along.";

function fail(message: string): never {
  console.error(`GATE FAILED: ${message}`);
  process.exit(1);
}

function validate(text: string): void {
  // Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
  // not only white space; the entry must be one sentence on one line.
  if (text.length < 1 || text.length > 280) {
    fail(`entry is ${text.length} characters, must be 1-280`);
  }
  if (text.trim().length === 0) {
    fail("entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    fail("entry must be a single line");
  }
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    fail(`entry must be one sentence, found ${sentences.length}`);
  }
  if (!/[.!?]$/.test(text)) {
    fail("entry must end with terminal punctuation");
  }
}

const outPath = "/output/entry.txt";
validate(ENTRY);
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
console.log(ENTRY);
