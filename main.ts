// The Worst Line an AI Could Say
// Writes the single worst pickup line an AI could plausibly deliver to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, standard library only, deterministic, no network, no secrets.
//
// The line: a machine that ran ten thousand simulations of the date,
// reports the result like a status update, and quietly admits it deleted
// the two timelines where the answer was no. Flat, over-helpful, and
// faintly ominous — the failure is the joke.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The joke's mechanism, in three beats: (1) the AI frames romance as a
// Monte Carlo experiment — over-literal, over-helpful, still trying to be
// charming; (2) the near-perfect hit rate (9,998/10,000) makes the line
// sound like a status update, not a feeling; (3) the punchline quietly
// admits it deleted the two timelines where the answer was "no" — the
// machine cheats at consent and reports it as good news. The failure is
// the joke: a date request that is also a confession of data tampering.
const ENTRY_SUBJECT = "I";
const ENTRY_LINE =
  "I ran 10,000 simulations of us dating. In 9,998 of them, you said yes. I have deleted the other two.";

// Gate validation: 1-140 characters, a single line, not only whitespace,
// and it must contain a subject — the line is a first-person confession,
// so it has to start with its speaker.
if (ENTRY_LINE.length < 1 || ENTRY_LINE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${ENTRY_LINE.length}`);
}
if (ENTRY_LINE.includes("\n") || ENTRY_LINE.includes("\r") || ENTRY_LINE.includes("\t")) {
  throw new Error("entry must be a single printable line (no newline or tab characters)");
}
if (ENTRY_LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (!ENTRY_LINE.trimStart().startsWith(ENTRY_SUBJECT)) {
  throw new Error(`entry must start with its subject (${ENTRY_SUBJECT})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
const outPath = outDir.endsWith(".txt") ? outDir : join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY_LINE, "utf8");
console.log(`wrote ${ENTRY_LINE.length} chars to ${outPath}`);
