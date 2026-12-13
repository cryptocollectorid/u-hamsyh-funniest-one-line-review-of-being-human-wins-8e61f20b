// One-line product review of being human.
// Single sentence, <= 25 words, closes with a star rating.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "Every year my body unlocks a new noise, and customer support just calls it aging — ★★☆☆☆.";

function fail(message: string): never {
  throw new Error(`Invalid entry: ${message}`);
}

// --- Validation ------------------------------------------------------------

// Exactly one line.
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("must be a single line");
}
if (LINE.trim() !== LINE || LINE.length === 0) {
  fail("must be non-empty with no leading/trailing whitespace");
}

// Word count: whitespace-separated tokens containing a letter, digit, or
// star. The em dash is punctuation, not a word; the star rating counts.
const words = LINE.split(/\s+/).filter((token) => /[A-Za-z0-9★☆]/.test(token));
if (words.length > 25) {
  fail(`must be at most 25 words, got ${words.length}`);
}

// Ends with a star rating: five stars (filled/empty) then the final period.
if (!/[★☆]{5}\.$/.test(LINE)) {
  fail("must close with a five-star rating followed by a period");
}

// Single sentence: exactly one sentence-terminating punctuation mark,
// and it is the final character.
const terminators = LINE.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !LINE.endsWith(".")) {
  fail("must be a single sentence ending in one period");
}

// --- Output ----------------------------------------------------------------

function writeEntry(): string {
  const candidates = ["/output/entry.txt", join(process.cwd(), "output", "entry.txt")];
  let lastError: unknown;
  for (const path of candidates) {
    try {
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, LINE + "\n", "utf8");
      return path;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

const writtenTo = writeEntry();
console.log(LINE);
console.error(`(${words.length} words, written to ${writtenTo})`);
