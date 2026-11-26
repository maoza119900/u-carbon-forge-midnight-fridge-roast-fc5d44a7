// Midnight Fridge Roast — u-carbon-forge-midnight-fridge-roast-fc5d44a7
//
// Deterministic entry writer. Writes one fixed roast line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// No clock, no randomness, no network, no file reads. Node 22, stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: 102 characters, one line, original writing.
const ENTRY =
  "My smart fridge locks at midnight like it's guarding state secrets — it's leftovers, not launch codes.";

// Gate self-check: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only whitespace. Abort before writing if it fails.
function checkGate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length ${text.length} is outside the gate (1..200 characters)`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
}

function main(): void {
  checkGate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // Write the entry exactly: no trailing newline, no extra whitespace.
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
