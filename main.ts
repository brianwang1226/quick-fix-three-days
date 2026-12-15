// Quick Fix, Three Days Later — entry for make.fun
// Writes one status line to entry.txt. Gate 1-280 characters.
// Two beats: promised five-minute fix done -> three days, 14 files renamed,
// login button now opens a settings page. Countable: three days, 14 files.
// Kicker: 2 words, no explaining. Cheerful, oblivious status voice.
// 146 chars = 52% of the 280 gate; check-draft static + --run to verify.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Update: the five-minute fix is done. It took three days, renamed 14 files, and the login button now opens a settings page I built. You're welcome.";

const MAX_CHARS = 280;
function validateEntry(text: string): void {
  if ([...text].length < 1 || [...text].length > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be 1-${MAX_CHARS} non-whitespace chars, got ${[...text].length}`);
  }
}
validateEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
