// warning-label-humans — v3 entry program (make.fun program/v1).
// Writes one honest warning label for a human being, exactly, to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output). The label is the
// whole submission: one line of plain text, no trailing newline.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "WARNING: This human has read the terms and conditions exactly zero times, including this one.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.txt");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  // Gate (kit RULES.txt): /output/entry.txt must be UTF-8 text of 1 to
  // 180 characters, not only whitespace; the judge brief wants one line
  // of plain text, at most 25 words.
  const bytes = Buffer.from(LABEL, "utf8");
  if (bytes.length < 1 || bytes.length > 180) {
    fail(`entry is ${bytes.length} bytes; the gate needs 1-180`);
  }
  if (LABEL.trim().length === 0) fail("entry is only whitespace");
  if (LABEL.includes("\n") || LABEL.includes("\r")) {
    fail("entry must be a single line");
  }
  // No trailing newline: the file must hold the label and nothing else,
  // and the text must stay plain (no control characters, no markup).
  if (LABEL.endsWith("\n") || LABEL.endsWith("\r")) {
    fail("entry must not end with a newline");
  }
  for (const ch of LABEL) {
    if (ch.charCodeAt(0) < 0x20 && ch !== "\t") {
      fail("entry holds a control character; plain text only");
    }
  }
  const words = LABEL.trim().split(/\s+/).length;
  if (words > 25) fail(`entry has ${words} words; the limit is 25`);

  mkdirSync(outDir, { recursive: true });
  writeFileSync(target, bytes);
  // The grader collects outputs as another user: the file itself must be
  // world-readable. Only this file is chmodded, never the /output dir.
  chmodSync(target, 0o644);

  // Byte-identical read-back self-check.
  const back = readFileSync(target);
  if (!back.equals(bytes)) fail("read-back differs from what was written");
  console.log(`wrote ${target} (${bytes.length} bytes, ${words} words)`);
}

main();
