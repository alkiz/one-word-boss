import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One word for the boss, built from two beats:
// the scope of the control ("Micro" — every detail) and the role ("manager").
const SCOPE = "Micro";
const ROLE = "manager";

// Join the beats with no separator: a single word, not a phrase.
function buildWord(parts: string[]): string {
  return parts.join("");
}

const WORD = buildWord([SCOPE, ROLE]);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
