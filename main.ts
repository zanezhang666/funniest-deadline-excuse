// The Funniest Deadline Excuse — make.fun entry
// https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9
//
// The entry IS one line of text: the funniest excuse a human gives for
// missing a deadline. Nothing is built and nothing runs beyond this:
// the program writes the line, byte for byte, to entry.txt in the
// output directory the harness provides.
//
// The line (108 characters, under the 120-character gate):
//   "I finished it last night, then dreamed I sent it, woke up feeling
//    smug, and only just now realised I hadn't."
//
// Why this line: it is a real excuse a person would actually say out
// loud, with a concrete human detail (last night, a dream, waking up
// smug, checking just now) and a surprise twist at the end — the work
// was done, the sender only dreamed the sending. No setup, no cliché
// dog, no vague apology.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. Written here by hand, exactly as it is judged.
const EXCUSE =
  "I finished it last night, then dreamed I sent it, woke up feeling smug, and only just now realised I hadn't.";

function main(): void {
  // The gate requires 1 to 120 characters of UTF-8 text, not only
  // whitespace. Fail loudly instead of shipping an invalid entry.
  const chars = [...EXCUSE].length;
  if (chars < 1 || chars > 120) {
    throw new Error(`excuse is ${chars} characters, must be 1-120`);
  }
  if (EXCUSE.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
  // The entry is one line: a stray line break in the constant would
  // silently write a multi-line file and fail the gate, so reject it
  // here instead of shipping a bad entry.
  if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
    throw new Error("excuse must be a single line, no line breaks");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file holds exactly the line, nothing else.
  writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
}

main();
