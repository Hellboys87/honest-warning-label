import { mkdirSync, writeFileSync } from "node:fs";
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
if (ENTRY.length < 1 || ENTRY.length > 180) {
  fail(`entry must be 1-180 characters, got ${ENTRY.length}`);
}
const words = ENTRY.trim().split(/\s+/).filter(Boolean);
if (words.length > 25) {
  fail(`entry must be at most 25 words, got ${words.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`Wrote entry (${ENTRY.length} chars, ${words.length} words) to ${join(outDir, "entry.txt")}`);
