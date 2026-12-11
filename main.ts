// Standup Status: The AI Agent One-Liner — a make.fun entry.
// Node 22, standard library only. Writes exactly one status line to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CODE_POINTS = 160;
const OUTPUT_FILE = "entry.txt";

const line =
  "Shipped: login fix in 6 min, 312 tests green. Doing: refactoring my own 4,000-line 'quick patch.' Blocked: past me left no comments — only confidence.";

// Gate self-check, counted in Unicode code points (not UTF-16 units or bytes):
// 1..160 characters, not only whitespace, and a single line. The em dash is one
// code point but three UTF-8 bytes, so bytes are never used for the count.
const codePoints = [...line].length;
if (codePoints < 1 || codePoints > MAX_CODE_POINTS) {
  throw new Error(`gate: ${codePoints} code points, limit ${MAX_CODE_POINTS}`);
}
if (line.trim().length === 0) throw new Error("gate: text is only whitespace");
if (/[\r\n]/.test(line)) throw new Error("gate: text is not one line");

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const entryPath = join(out, OUTPUT_FILE);
writeFileSync(entryPath, line, "utf8");

// Read back what the grader will read and refuse to hand in anything else.
const written = readFileSync(entryPath, "utf8");
if (written !== line) throw new Error("read-back: entry.txt differs from the intended line");
if ([...written].length !== codePoints) throw new Error("read-back: code-point count changed");
