import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one honest warning label for humans.
const ENTRY =
  "WARNING: Runs on caffeine and denial; insists it is fine while falling apart, then blames the manual.";

function fail(message: string): never {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

if (!ENTRY || ENTRY.trim().length === 0) {
  fail("entry is blank");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be exactly one line");
}
// Count Unicode code points, not UTF-16 code units, so the 180-char gate
// matches the scorer's UTF-8 counting (e.g. an emoji is 1 char, not 2).
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 180) {
  fail(`entry must be 1-180 characters, got ${charCount}`);
}
const words = ENTRY.trim().split(/\s+/).filter(Boolean);
if (words.length > 25) {
  fail(`entry must be at most 25 words, got ${words.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "./output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
// Round-trip check: the file we just wrote must contain exactly the entry.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY + "\n") {
  fail("entry.txt round-trip mismatch");
}
console.log(`Wrote entry (${charCount} chars, ${words.length} words) to ${outPath}`);
