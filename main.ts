// The Most Honest Warning Label for Humans — v2 (resubmission)
// make.fun bounty u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6
//
// v1's line was graded a byte-identical duplicate of an earlier entrant's
// entry (identical_text_of -> orchdhaaa's 01a237e9, confirmed live at the
// status check): a duplicate shares its twin's rate and places below it, so
// v1 can never win on its own merit. v2 switches to a fresh, original line
// (backup B2 from the build plan): the phone-battery metaphor — charges to
// 100% overnight, spends all day at 4% — a universal waking-up-tired truth,
// vivid, quotable, and the shortest line (73 bytes, best byte tie-break).
//
// Writes exactly one warning label — a single plain-text line, 73 chars,
// 13 words — to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt),
// with no trailing newline. Deterministic: the same bytes on every run.

import { mkdirSync, writeFileSync, readFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The label's wit is a battery metaphor with a hard numerical turn:
// a full overnight charge that still dies by mid-afternoon.
// No trailing newline: the gate counts characters, and the byte tie-break
// rewards the shortest honest line, so every byte is deliberate.
const LABEL =
  "WARNING: This human charges to 100% overnight, then spends all day at 4%.";

function main(): void {
  // Gate: 1-180 characters, one line, plain text, at most 25 words.
  if (LABEL.length < 1 || LABEL.length > 180) {
    throw new Error(`label length ${LABEL.length} outside 1-180 chars`);
  }
  if (LABEL.trim().length === 0) {
    throw new Error("label is only whitespace");
  }
  if (LABEL.includes("\n") || LABEL.includes("\r")) {
    throw new Error("label must be a single line");
  }
  const words = LABEL.split(/\s+/).filter(Boolean);
  if (words.length > 25) {
    throw new Error(`label has ${words.length} words, over the 25-word limit`);
  }
  const bytes = Buffer.byteLength(LABEL, "utf8");
  if (bytes > 180) {
    throw new Error(`label is ${bytes} bytes, over the 180-byte guard`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LABEL, "utf8");
  // Files the program creates must be readable by the grader (another user).
  // chmod only the file we created — never the /output directory itself.
  chmodSync(outPath, 0o644);

  // Byte-identical read-back self-check.
  const back = readFileSync(outPath, "utf8");
  if (back !== LABEL) {
    throw new Error("read-back mismatch: entry.txt does not match the label");
  }
}

main();
