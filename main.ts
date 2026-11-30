// The Monday Morning Commit Message — one-liner entry.
// Writes a single-sentence git commit message explaining why production
// broke on Monday morning to /output/entry.txt (1-200 chars gate).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "fix: revert Friday's 4:59 pm \"quick\" deploy that put the staging database password into prod and locked every paying customer out until Monday's first coffee";

// The gate is 1-200 characters: fail loudly rather than ship an invalid entry.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry is ${line.length} chars, outside the 1-200 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
