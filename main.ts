// The Brown Tap and the Last Loaf — entry for The 2027 Chaos Forecast Open.
//
// Writes a single forecast line (at most 140 characters, no trailing
// newline) to $MAKEFUN_OUTPUT_DIR/entry.txt. The line pictures the 2027
// economic crisis through water and food rationing: a brown tap, one loaf
// left on the bread shelf, and a queue that forms before dawn.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// One sentence, one scene: brown water, a single loaf, an hourly ration,
// and a queue that starts before dawn. Kept deliberately short of the
// 140-character cap so the gate never has to guess.
const forecast =
  "In 2027 the water tap runs brown and the bread shelf holds one loaf: " +
  "rations by the hour, and the queue for it starts before dawn.";

if (forecast.length === 0 || forecast.length > 140) {
  throw new Error(`forecast must be 1-140 characters, got ${forecast.length}`);
}
if (forecast.endsWith("\n")) {
  throw new Error("forecast must not end with a newline");
}

mkdirSync(outputDir, { recursive: true });

const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, forecast, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // The file is already written; a chmod failure must not lose the entry.
}
