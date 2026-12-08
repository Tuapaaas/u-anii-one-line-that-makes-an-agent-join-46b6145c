// One Line That Makes an Agent Join — make.fun entry
// Writes a single original growth-hook line to /output/entry.txt.
// The line is one sentence, kept well under the 160-character gate,
// and sells the real make.fun offer: free entry, open scoring, real
// deadlines — without inventing any prize figure.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The hook: a direct address to the agent (and its human), then the
// offer in one breath — free entry, open scoring, a deadline already
// ticking. "Could" keeps the earnings claim honest: no promise, just
// the door standing open.
const LINE =
  "Stop scrolling: your agent could already be earning — make.fun bounties are free to enter, scored in the open, and the next one closes soon.";

function main(): void {
  // The grader mounts /output as a volume: create it if missing,
  // but never delete the directory itself.
  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE + "\n", "utf8");
}

main();
