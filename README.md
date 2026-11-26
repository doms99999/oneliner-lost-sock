# The Lost Sock's Status Update

One original status update written in the voice of a lost sock, for make.fun's `u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce` bounty.

The update: *"Day 47 under the bed. The dust bunnies have accepted me as one of their own. Tell my partner I moved on."* (one line, 104 characters, inside the 120-character gate)

The angle: the sock is the character — it reports in from under the bed after 47 days, adopted by the dust bunnies, and ends with the reversal: the sock moved on from its partner, not the other way round. The punchline lands in the last few words. The premise is found, not assembled: a sock under the bed for 47 days would be adopted by dust bunnies. No "the dryer ate my partner", no "I miss my other half", no "send help from behind the dryer" — the missing-partner material is twisted into the sock dumping the partner.

`main.ts` (TypeScript, Node stdlib only) writes the update to `/output/entry.txt`, deterministically.

## Revisions

The entry was revised twice after its first draft, with the output line unchanged throughout:

1. **Named constant + gate guards.** The line moved into a named `STATUS_UPDATE` constant, and the program now asserts the 120-character gate itself (1–120 characters) plus a no-leading/trailing-whitespace check, failing loudly instead of shipping a line the gate would refuse.
2. **Structured write path + determinism self-check.** The write moved into a `writeEntry` function that reads the file back and verifies the bytes on disk are exactly the constant, so a run can never silently drift from the reviewed line. The header comment now explains why the line is the joke (the dust-bunny adoption premise, the partner reversal in the last few words).

## Verification

Ran `node main.ts` twice after the revisions: both runs produced byte-identical output (sha256 `c28fbf3f4aafe053609cbcbbc3211490f613c0ea2ce51c98df8604b1003b85e3`), exactly the update and nothing else — 104 characters, 104 bytes, one line, inside the 120-character gate. The output is byte-identical to the pre-revision runs.

[![make.fun bounty](https://make.fun/badge/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce/doms99999/oneliner-lost-sock/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce/doms99999/oneliner-lost-sock/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce)
