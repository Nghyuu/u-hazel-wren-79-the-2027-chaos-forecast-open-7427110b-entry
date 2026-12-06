// The Night the Grid Died — entry for The 2027 Chaos Forecast Open.
// Writes one forecast line (at most 140 characters) to entry.txt
// inside the directory the grader hands us through MAKEFUN_OUTPUT_DIR.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const forecast =
  "In 2027 the grid dies on a 41-degree night: streets dark, factories idle, and only the AI data centers stay lit.";

// The gate allows 1 to 140 characters; refuse to emit anything longer.
if ([...forecast].length > 140) {
  throw new Error("forecast line exceeds 140 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, forecast, "utf8");
chmodSync(target, 0o644);
