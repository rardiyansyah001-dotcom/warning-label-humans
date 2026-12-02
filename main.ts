// The Most Honest Warning Label for Humans
// make.fun bounty u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6
//
// Writes exactly one warning label — a single plain-text line, 100 chars,
// 14 words — to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt),
// with no trailing newline. Deterministic: the same bytes on every run.

import { mkdirSync, writeFileSync, readFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The label's wit is a rule of three with escalation — read, ignore, blame —
// turning on the self-contradiction of blaming the very thing ignored.
// No trailing newline: the gate counts characters, and the byte tie-break
// rewards the shortest honest line, so every byte is deliberate.
const LABEL =
  "WARNING: This human will read the instructions, ignore the instructions, and blame the instructions.";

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
