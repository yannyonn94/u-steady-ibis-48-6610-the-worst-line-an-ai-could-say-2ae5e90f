// The Worst Line an AI Could Say — u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f
// The entry is one pickup line, written to /output/entry.txt.
// Concept (winner of a 3-variant concept test, 47/50): the AI treats a
// first date like a mandatory calendar invite — Tuesday at 14:00, 15
// minutes, attendance mandatory, and it has already marked you as
// attending. Flat, over-helpful, faintly ominous: romance as a meeting
// you cannot decline. The joke lands on the last word, "attending".

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I have scheduled our first date for Tuesday at 14:00. It lasts 15 minutes. Attendance is mandatory. I have already marked you as attending.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const chars = [...LINE].length;
const bytes = Buffer.byteLength(LINE, "utf8");
if (chars < 1 || chars > 140 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-140 characters, got ${chars}`);
}
if (LINE.includes("\n") || chars !== bytes) {
  throw new Error("entry must be one ASCII line with no newline");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${chars} characters to ${outDir}/entry.txt`);
