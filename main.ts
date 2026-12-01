import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My code works and I don't know why. My code doesn't work and I don't know why. Either way, I got promoted.";

// Guard: never submit an empty or over-long entry silently.
// The bounty caps one-line entries at 140 chars (RULES.txt gate: 1 to 140
// characters, UTF-8 text, not only whitespace), so fail loudly instead of
// writing a bad file. The current entry is 106 chars, well inside the cap:
// the parallel "works / doesn't work" setup is kept intact and the punchline
// is tightened to "I got promoted" — same surprise, faster landing, no
// wasted words. The guard limit (140) is taken from RULES.txt, not assumed.
if (!entry || entry.trim().length === 0 || entry.length > 140) throw new Error("entry out of bounds");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);
