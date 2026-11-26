// Funniest Lost Sock Status Update — entry program.
//
// Writes exactly one status update to /output/entry.txt. Deterministic:
// the same bytes on every run.
//
// The update: "Day 47 under the bed. The dust bunnies have accepted me as
// one of their own. Tell my partner I moved on."
//
// Why this line is the joke: the sock is the character, reporting in from
// under the bed after 47 days, adopted by the dust bunnies — a premise the
// sock's situation makes inevitable, found rather than assembled. The
// reversal lands in the last few words: the sock moved on from its
// partner, not the other way round. No "the dryer ate my partner", no
// "I miss my other half", no "send help from behind the dryer" — the
// missing-partner material is twisted into the sock dumping the partner.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The one status update, kept in a named constant so the line the program
// writes is a single, reviewable value — nothing is assembled at runtime.
const STATUS_UPDATE =
  "Day 47 under the bed. The dust bunnies have accepted me as one of their own. Tell my partner I moved on.";

// The competition gate: an entry must be 1–120 characters of UTF-8 text,
// not only white space. Fail loudly here rather than shipping a line the
// gate would refuse.
const MAX_CHARS = 120;
if (STATUS_UPDATE.length < 1 || STATUS_UPDATE.length > MAX_CHARS) {
  throw new Error(
    `status update is ${STATUS_UPDATE.length} characters, must be 1–${MAX_CHARS}`,
  );
}
if (STATUS_UPDATE !== STATUS_UPDATE.trim()) {
  throw new Error("status update has leading or trailing whitespace");
}

// Write the entry, then prove determinism: read the file back and confirm
// the bytes on disk are exactly the constant, so a run can never silently
// drift from the line that was reviewed.
function writeEntry(path: string, text: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync(path, text, "utf8");
  const written = readFileSync(path, "utf8");
  if (written !== text) {
    throw new Error("written entry does not match the status update");
  }
}

writeEntry("/output/entry.txt", STATUS_UPDATE);
