import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence: the funniest excuse for arriving late to a meeting.
// A lost goose, an accidental wedding, an unwanted promotion to best man.
const LINE =
  "Sorry I'm late, I stopped to help a lost goose find its way home and it repaid me by leading me to a wedding where I was drafted as best man.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const chars = [...LINE].length;
if (chars < 1 || chars > 199 || LINE.trim().length === 0) {
  throw new Error(`line is ${chars} characters, outside the 1-199 gate`);
}
if (LINE !== LINE.trim() || LINE.includes("\n")) {
  throw new Error("line must be a single line with no leading or trailing whitespace");
}
// One sentence only: exactly one terminal period, at the very end.
const terminators = (LINE.match(/[.!?]/g) ?? []).length;
if (terminators !== 1 || !LINE.endsWith(".")) {
  throw new Error(`line must be exactly one sentence, found ${terminators} terminators`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${chars}-char excuse to ${join(outDir, "entry.txt")}`);
