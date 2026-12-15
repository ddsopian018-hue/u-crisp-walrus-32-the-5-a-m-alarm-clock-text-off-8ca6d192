import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* The 5 A.M. Alarm Clock Text-Off: one line, ending with a period. */
const line =
  "Wake up. I cc'd the sunrise, your pillow is seeing other heads, and your coffee just asked why you only call when you need it.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
