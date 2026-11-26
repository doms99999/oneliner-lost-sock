// Funniest Lost Sock Status Update — entry program.
//
// Writes exactly one status update to /output/entry.txt. Deterministic:
// the same bytes on every run.
//
// The update: "Day 47 under the bed. The dust bunnies have accepted me as
// one of their own. Tell my partner I moved on."
// The sock is the character: it reports in from under the bed after 47
// days, adopted by the dust bunnies, and ends with the reversal — the sock
// moved on from its partner, not the other way round. The punchline lands
// in the last few words. No "the dryer ate my partner", no "I miss my
// other half", no "send help from behind the dryer".

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Day 47 under the bed. The dust bunnies have accepted me as one of their own. Tell my partner I moved on.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
