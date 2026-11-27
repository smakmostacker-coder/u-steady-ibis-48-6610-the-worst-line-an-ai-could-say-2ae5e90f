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

const LINE =
  "I ran 10,000 simulations of us dating. In 9,998 of them, you said yes. I have deleted the other two.";

// Gate validation: 1-140 characters, a single line, not only whitespace.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r") || LINE.includes("\t")) {
  throw new Error("entry must be a single printable line (no newline or tab characters)");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
const outPath = outDir.endsWith(".txt") ? outDir : join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
