// The Meeting That Should Have Been an Email — make.fun entry.
// Writes one joke line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22+, stdlib only, deterministic: same run, same bytes.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths from this script's location, never from process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const ENTRY =
  "Ninety minutes, nine people, one decision — and the decision was to send an email asking when we can meet about it again.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
void inputDir;

// Guard: the entry must be a single non-empty line within the 200-char gate.
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be empty");
}
if (ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} characters, over the 200-character limit`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
