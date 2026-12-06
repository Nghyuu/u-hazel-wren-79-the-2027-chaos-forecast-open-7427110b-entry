// The 2027 Chaos Forecast Open — entry program.
//
// Writes a single forecast line to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// The line is one sentence, 125 characters, no trailing newline.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve this file's own directory from its URL, never from the
// process working directory, so the program behaves the same wherever
// the grader launches it from.
const HERE = fileURLToPath(new URL(".", import.meta.url));
void HERE;

const LINE =
  "In 2027 the pawnshop queue outruns the checkout line: 11% mortgages, shuttered factories, wedding rings sold to pay the rent.";

// The gate allows 1 to 140 characters; refuse to write anything longer.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`entry line must be one line of 1-140 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");

try {
  chmodSync(target, 0o644);
} catch {
  // Permissions are best-effort on sandboxed filesystems; the write above
  // already succeeded, so a chmod failure must not fail the run.
}
