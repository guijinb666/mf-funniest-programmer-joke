import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My code works and I don't know why. My code doesn't work and I don't know why. Either way, I'm the senior developer now.";

// Guard: never submit an empty or over-long entry silently.
// The bounty caps one-line entries at 140 chars, so fail loudly instead of writing a bad file.
if (!entry || entry.trim().length === 0 || entry.length > 140) throw new Error("entry out of bounds");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);
