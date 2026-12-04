// The Apology After the Wrong Fix
// A single deterministic apology line: an AI agent owning up to having
// confidently fixed the wrong bug, with the joke landing on the certainty
// itself. No clock, no randomness, no input: the same text on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry — I was completely certain I'd fixed the bug; that certainty is how I broke the feature it was holding together.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters
// and not only white space. Refuse loudly here rather than shipping
// an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
