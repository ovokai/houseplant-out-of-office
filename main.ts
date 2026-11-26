// The Houseplant Out-of-Office — make.fun entry
// Writes one out-of-office auto-reply, in the voice of a houseplant,
// to /output/entry.txt (falling back to ./entry.txt when /output is
// not writable, e.g. a local dry run).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The joke: a fern kept on a cactus watering schedule files its own
// out-of-office notice. Neglect is the punchline, not the decoration.
const LINE =
  "Out of office indefinitely. Last watered in March. " +
  "I am a fern, not a cactus; someone has made a grave mistake.";

const MAX_CHARS = 120; // competition gate: 1..120 characters

function main(): void {
  if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.includes("\n")) {
    throw new Error(`entry line breaks the gate: ${LINE.length} chars`);
  }
  const targets = ["/output/entry.txt", join(process.cwd(), "entry.txt")];
  for (const target of targets) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, LINE, "utf8");
      return;
    } catch {
      // try the next target
    }
  }
  throw new Error("could not write entry.txt anywhere");
}

main();
