// Washing machine one-liner: one short first-person line in the machine's voice.
// Deterministic: no network, no environment, no input files, no clock, no randomness.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters, not only whitespace.
// The line is smug and confessional: the machine knows the owner through what was
// left in the pockets, and the rinse is where the evidence disappears.
// Voice check: only a washing machine reads pockets and runs a rinse, so the
// joke could not belong to a fridge, a kettle, or a doorbell.
// The laugh lands early, on the diary comparison, and the tissue in the rinse
// closes it with the machine's-eye view of the wash, in the same smug voice.
// Freshness: no sock thief, no lost coin, no spin-cycle pun; the turn is the
// machine as the owner's most thorough reader, and the rinse as its shredder.
// Every run writes identical bytes, so the output is the same on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE: string =
  "I read your pockets before your diary does: a receipt, a ticket stub, and one tissue that never made it out of the rinse.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
