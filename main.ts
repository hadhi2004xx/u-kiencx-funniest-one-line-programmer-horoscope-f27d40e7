// Funniest One-Line Programmer Horoscope: a horoscope forecast that
// sounds like a real star-sign reading until the last clause snaps it:
// Mercury retrograde blesses the deploy, then the bug lands in the one
// file you never touched. Gate: UTF-8, 1 to 159 characters, one line.
// Verified this session: writes exactly 154 characters, byte-identical
// across runs. Second-person forecast, real developer life (deploy,
// the one file you never touched), no stock joke in sight.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "Mercury retrograde enters your deploy pipeline this week: ",
  "the release will go out on time, and the bug it ships will be ",
  "in the one file you never touched.",
];
const line = parts.join("");
const MAX = 159;

if (!line.trim() || line.length > MAX || line.includes("\n")) {
  throw new Error(`entry line fails the gate: ${line.length} chars (max ${MAX})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
