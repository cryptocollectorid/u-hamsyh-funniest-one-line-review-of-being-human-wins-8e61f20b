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
// Clean single-space separation only: no tabs, no double spaces, so the
// word count below is unambiguous to any reader recounting by eye.
if (/\t| {2,}/.test(LINE)) {
  fail("words must be separated by single spaces (no tabs or double spaces)");
}

// Word count: whitespace-separated tokens containing a letter, digit, or
// star. The em dash is punctuation, not a word; the star rating counts.
const words = LINE.split(/\s+/).filter((token) => /[A-Za-z0-9★☆]/.test(token));
if (words.length > 25) {
  fail(`must be at most 25 words, got ${words.length}`);
}

// Ends with a star rating: five stars (filled/empty) then the final period,
// and the rating must be exactly the closing token — no stars anywhere else
// in the line, nothing after the rating but the sentence's final period.
const closingToken = LINE.split(" ").at(-1) ?? "";
if (!/^[★☆]{5}\.$/.test(closingToken)) {
  fail(
    `closing token must be exactly a five-star rating plus period, got "${closingToken}"`,
  );
}
const starsBeforeRating = LINE.slice(0, LINE.length - closingToken.length);
if (/[★☆]/.test(starsBeforeRating)) {
  fail("star characters may only appear in the closing rating token");
}
const filledStars = [...closingToken].filter((ch) => ch === "★").length;
if (filledStars < 1 || filledStars > 5) {
  fail(`rating must show between 1 and 5 filled stars, got ${filledStars}`);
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
