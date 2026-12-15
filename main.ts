import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* The 5 A.M. Alarm Clock Text-Off, v2: landlord-bed eviction hinge, one line, ending with a period. */
const line =
  "EVICTION NOTICE, served 5:00 a.m.: the bed is terminating your tenancy after 9 snooze violations, one drooled-on pillowcase, and three socks abandoned under the duvet — vacate by 5:07, return your body heat at the door, and collect your dreams from the curb.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
