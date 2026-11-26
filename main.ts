// Till Firmware Do Us Part — one-line robot wedding vow.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when set, for local verification). Gate: UTF-8 text, 1-200 chars,
// exactly one sentence, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const VOW =
  "I vow to back up your laugh in three places, to carry your groceries in my spare arm, and to let our dog chew my charging cable first.";

// Gate self-check: the sealed scorer requires 1-200 chars of non-blank
// UTF-8 text, and the judge weighs a single clean sentence, so refuse
// to write anything that would fail either bar.
const text = VOW.trim();
if (text.length < 1 || text.length > 200) {
  throw new Error(`vow is ${text.length} chars, outside the 1-200 gate`);
}
if (text !== VOW || (text.match(/\./g) ?? []).length !== 1) {
  throw new Error("vow must be exactly one sentence with no stray spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");
console.log(`wrote ${text.length} chars to ${outPath}`);
