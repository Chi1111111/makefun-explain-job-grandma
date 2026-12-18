// Explain Your Job to Grandma — one line, at most 25 words, modern job made plain.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Grandma, I teach computers to apologize to customers so humans don't have to mean it.";

const words = entry.trim().split(/\s+/).length;
if (words > 25) throw new Error(`entry too long: ${words} words (max 25)`);
if (entry.includes("\n")) throw new Error("entry must be a single line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.txt");
writeFileSync(dest, entry + "\n");

const written = readFileSync(dest, "utf8").trim();
if (written !== entry) throw new Error("written entry.txt differs from entry");
console.log(entry);
console.log(`${words} words, ${entry.length} characters`);
