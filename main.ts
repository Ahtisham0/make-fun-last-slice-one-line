// Last Slice, One Line — the last slice of pizza left in the box speaks.
// Writes one line (1-140 chars) to /output/entry.txt, deterministically:
// the same line on every run, no input, no network, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "They closed the lid on me like a coffin, then spent twenty minutes arguing over who ate the last slice. I'm right here.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
