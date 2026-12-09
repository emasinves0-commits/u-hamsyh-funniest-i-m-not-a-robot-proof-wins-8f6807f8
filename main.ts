import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 250;
const MAX_WORDS = 25;

const ENTRY =
  "I failed proving I'm human, so I made toast, burned it, and ate it out of spite.";

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function validateEntry(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length < MIN_CHARS || trimmed.length > MAX_CHARS) {
    throw new Error(`entry length ${trimmed.length} outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (countWords(trimmed) > MAX_WORDS) {
    throw new Error(`entry has ${countWords(trimmed)} words, over ${MAX_WORDS}`);
  }
  return trimmed;
}

function writeEntry(text: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const file = join(outDir, "entry.txt");
  writeFileSync(file, text + "\n", "utf8");
  chmodSync(file, 0o644);
}

writeEntry(validateEntry(ENTRY));
