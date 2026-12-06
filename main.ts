// Vibe Check — entry generator.
// Writes one line naming the vibe this codebase gives off, to entry.txt
// inside the output directory make.fun provides.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The vibe and its limits live in one config object, so the sentence,
// its character cap and the output name are easy to audit together.
const vibeEntry = {
  // A 24-hour diner at 3 a.m.: every function is a regular, the tests
  // are the cook who quit in 2023, and the README still promises
  // breakfast all day.
  sentence:
    "My codebase smells like a 24-hour diner at 3 a.m.: every function is a regular, the tests are the cook who walked out mid-shift in 2023, and the README still promises breakfast all day.",
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 199,
};

// Counts code points rather than UTF-16 units, matching how the sealed
// gate measures length for any non-ASCII characters.
function countChars(text: string): number {
  return [...text].length;
}

// A valid vibe line is non-blank, within the character cap, and exactly
// one line: no newline characters anywhere in the text.
function validate(text: string): boolean {
  if (countChars(text) < vibeEntry.minChars) return false;
  if (countChars(text) > vibeEntry.maxChars) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  // Guard: a vibe split across two lines would read as two vibes.
  return true;
}

async function buildEntry(): Promise<string> {
  const sentence = vibeEntry.sentence;
  if (!validate(sentence)) {
    throw new Error("Entry failed validation: check length and line count");
  }
  return sentence;
}

async function main(): Promise<void> {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output";
  const text = await buildEntry();
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, vibeEntry.fileName), text, "utf8");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
