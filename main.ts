// Late Line, Big Laugh — make.fun entry (program/v1).
// Writes exactly one line: the funniest excuse for being late to work.
// The gate requires /output/entry.txt to be UTF-8 text of 1..140
// characters, not only white space, so the line itself is kept well
// under the cap (including its trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// My pick: the lift breaking down is a believable, everyday disaster,
// and the twist — the stairs "taking" the speaker to a fire-safety
// meeting instead of the office — is the surprise that makes it funny.
// The parallel structure ("took the stairs" / "the stairs took me")
// lands the joke in one read, and it sounds like something a real
// person would actually tell their boss. The line is 99 characters,
// 100 with its trailing newline, so it clears the 140-character gate
// with room to spare.
const EXCUSE =
  "The lift broke down, so I took the stairs, and the stairs took me to a fire-safety meeting instead.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
