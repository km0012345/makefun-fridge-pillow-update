// Entrypoint: write the smart fridge's group-chat line to
// /output/entry.txt.
//
// The premise needs the fourth 2 a.m. door opening, and the
// judge brief wants the laugh in the final few words. Draft:
// the leftovers have seen his face more than his pillow has.
// That is specific to the 2 a.m. ritual (he keeps coming back
// to stare, not to eat), it sounds like a fridge reporting to
// the family chat, and "pillow" lands last as the punchline.
// Revised to second person ("your face ... your pillow"): the
// fridge is calling him out in front of the family, which is
// sharper than reporting on him, and the line gets shorter.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Family update: fourth 2 a.m. opening—the leftovers have " +
  "seen your face more tonight than your pillow has.";

if (line.length < 1 || line.length > 180 || line.includes("\n")) {
  throw new Error(
    `entry must be one line of 1-180 characters, got ${line.length}`,
  );
}
for (const needed of ["fourth", "2 a.m.", "leftovers", "pillow"]) {
  if (!line.includes(needed)) {
    throw new Error(`entry is missing the premise detail: ${needed}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${line}\n`);
