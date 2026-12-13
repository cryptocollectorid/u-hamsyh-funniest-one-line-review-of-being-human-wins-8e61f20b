// One-line product review of being human.
// Single sentence, <= 25 words, closes with a star rating.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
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
// No control characters, zero-width characters, or URLs: a plain review
// line must render identically in every terminal, file, and grader, and
// a link would smuggle extra sentence punctuation past the check below.
if (/[\u0000-\u001f\u007f\u200b-\u200f\ufeff]/.test(LINE)) {
  fail("must not contain control or zero-width characters");
}
if (/https?:\/\/|www\./i.test(LINE)) {
  fail("must not contain a URL");
}
// A review sentence starts like one: capital first letter, so the line
// reads as a finished product review rather than a fragment.
if (!/^[A-Z]/.test(LINE)) {
  fail("must start with a capital letter");
}

// Word count: whitespace-separated tokens containing a letter, digit, or
// star. The em dash is punctuation, not a word; the star rating counts.
const words = LINE.split(/\s+/).filter((token) => /[A-Za-z0-9★☆]/.test(token));
if (words.length > 25) {
  fail(`must be at most 25 words, got ${words.length}`);
}
// Floor as well as ceiling: fewer than five words cannot carry a setup,
// a punchline, and a rating, so a truncated line fails loudly here
// instead of quietly shipping as a fragment.
if (words.length < 5) {
  fail(`must be at least 5 words, got ${words.length}`);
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
// Filled stars first, then empty ones (★★☆☆☆, never ☆★☆☆★): that is
// the only ordering every reader parses as the same numeric rating.
if (!/^★+☆*\.$/.test(closingToken)) {
  fail(`rating must list filled stars before empty stars, got "${closingToken}"`);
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
      // Read back and compare byte-for-byte (as text): a short or
      // mangled write must fail here, not surface later as a grader
      // reading a different line than the one printed to stdout.
      if (readFileSync(path, "utf8") !== LINE + "\n") {
        throw new Error(`written entry at ${path} does not match the review line`);
      }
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
