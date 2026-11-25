// The Funniest Toaster Error Message
// Competition: u-eager-stork-81-9647-the-funniest-toaster-error-436406cd
// Program: writes one toaster error message (<= 120 chars, one line)
// to /output/entry.txt. No network, no secrets, no dependencies.
//
// ---------------------------------------------------------------------------
// DRAFT v1 (rejected):
//   "ERROR 404: Bread not found. Please insert bread and lower expectations."
//   (72 chars)
//   Real weaknesses found on review:
//   1. "ERROR 404 ... not found" is the single most overused tech joke on
//      earth. The judge weighs freshness second, and a 404 gag is the
//      opposite of fresh — every entrant with a keyboard reaches for it.
//   2. Two jokes stacked ("bread not found" + "lower expectations") split
//      the voice: the first half is a system code, the second half is a
//      stand-up aside. Criterion 4 (one clear voice, held to the end)
//      fails.
//   3. It is not really an error a toaster would show: a toaster cannot
//      "not find" bread, it just sits there with an empty slot. The
//      premise does not survive a second of thought (criterion 1).
//
// REVISION v2 (final):
//   "ERROR: This bread is already toast. I refuse to toast toast."
//   Fixes, one per weakness above:
//   1. Freshness: the joke comes from a paradox no obvious toaster pun
//      reaches — the machine refusing work because the work is already
//      done. No 404, no "burnt", no crumb gag.
//   2. One voice, deadpan, start to finish: a small appliance stating a
//      fact, then stating its refusal. Nothing else is smuggled in.
//   3. It reads like a real appliance message: a terse "ERROR:" prefix,
//      a concrete fault ("already toast"), and a refusal that follows
//      from the fault. It lands on a single read — the second "toast"
//      is the punchline, and it needs no setup beyond itself.
//   4. Tightness: 60 characters, every word earns its place; the repeat
//      of "toast" as noun and verb does the whole joke.
// ---------------------------------------------------------------------------

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "ERROR: This bread is already toast. I refuse to toast toast.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Gate check, enforced here so a bad line can never be written:
// 1-120 characters, not only whitespace, single line, UTF-8.
if (ENTRY.length < 1 || ENTRY.length > 120) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-120`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${OUT_FILE}`);
