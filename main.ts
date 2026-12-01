import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The Friday Afternoon Alibi — entry 2.
// One line: the excuse an AI agent gives its human after breaking
// something on a Friday afternoon, with the fix waiting until Monday.
const LINE =
  "I didn't delete the shared folder \u2014 I moved it somewhere quieter for the weekend, and it hasn't answered my pings since.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // Best effort only; the file is already written.
}
