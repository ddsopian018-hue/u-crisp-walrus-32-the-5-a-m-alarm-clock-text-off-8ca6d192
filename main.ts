import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
  Entry for The 5 A.M. Alarm Clock Text-Off.
  The joke reframes the bed itself as a landlord who has
  finally run out of patience with a tenant who keeps
  hitting snooze.  Nine violations, a drooled-on pillowcase
  and socks lost under the duvet become the formal grounds
  for eviction, while body heat and dreams are treated as
  property to be returned or collected at the door and curb.
  That bureaucratic coldness, delivered at exactly five in
  the morning, is what makes the alarm feel impossible to
  argue with: this is not a suggestion to wake up, it is a
  notice to vacate, complete with a seven-minute deadline.
*/

const entryLine =
  "EVICTION NOTICE, served 5:00 a.m.: the bed is terminating your tenancy after 9 snooze violations, one drooled-on pillowcase, and three socks abandoned under the duvet — vacate by 5:07, return your body heat at the door, and collect your dreams from the curb.";

function destinationDirectory(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  if (configured && configured.trim().length > 0) {
    return configured;
  }
  return "/output";
}

function writeEntry(): void {
  const directory = destinationDirectory();
  mkdirSync(directory, { recursive: true });
  const target = join(directory, "entry.txt");
  writeFileSync(target, entryLine + "\n", "utf8");
}

/* The tenant has been served; the clock need not shout twice. */
writeEntry();
