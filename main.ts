import * as fs from "node:fs";
import * as path from "node:path";

// The "fixed" half of the patch note.
const FIX_PART = "Fixed: Mondays no longer spawn before coffee finishes loading;";

// The "known issue" half of the patch note.
const KNOWN_ISSUE_PART =
  "known issue: the 3 a.m. brain reboot still ships with no changelog, no progress bar, and no opt-out.";

// Joined with a single space into the one-line entry.
const ENTRY: string = `${FIX_PART} ${KNOWN_ISSUE_PART}`;

const MIN_CHARS = 1;
const MAX_CHARS = 180;

function validate(text: string): void {
  const length = [...text].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`Entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}.`);
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be whitespace-only.");
  }
  if (/[\r\n\u2028\u2029]/.test(text)) {
    throw new Error("Entry must not contain a newline or line separator.");
  }
}

function main(): void {
  validate(ENTRY);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outputDir, { recursive: true });

  const outFile = path.join(outputDir, "entry.txt");
  fs.writeFileSync(outFile, ENTRY, "utf8");
}

try {
  main();
} catch (err) {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
}
