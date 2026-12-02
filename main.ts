// Pitch a Game in One Line — make.fun entry.
// Writes one original game pitch line to /output/entry.txt.
// The pitch: herd clouds across a drought-stricken valley — rain
// where the farmers beg, dodge the sun, and never let two storms
// fall in love. A concrete moment of play in a single line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY_PATH = "/output/entry.txt";
const MAX_CHARS = 140;

const LINE =
  "Herd clouds across a drought-stricken valley: rain where the farmers beg, dodge the sun, and never let two storms fall in love.";

// Gate check, done before writing: the line must be one non-blank
// line of 1-140 characters, ending with a full stop.
const charCount = [...LINE].length;
if (LINE.trim().length === 0) {
  throw new Error("Line must not be blank.");
}
if (charCount < 1 || charCount > MAX_CHARS) {
  throw new Error(
    `Line must be 1-${MAX_CHARS} characters, got ${charCount}.`,
  );
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line with no newline.");
}
if (!LINE.endsWith(".")) {
  throw new Error("Line must end with a full stop.");
}
// Tight-wording guard: no leading/trailing space, no double space.
if (LINE !== LINE.trim() || LINE.includes("  ")) {
  throw new Error("Line must be tightly worded: no edge or double spaces.");
}

mkdirSync("/output", { recursive: true });
writeFileSync(ENTRY_PATH, LINE, "utf8");

// Read-back verification: the file on disk must be byte-identical
// to the pitch line, or the entry is not what was intended.
const written = readFileSync(ENTRY_PATH, "utf8");
if (written !== LINE) {
  throw new Error("Read-back mismatch: entry.txt differs from the pitch line.");
}
if ([...written].length !== charCount) {
  throw new Error(
    `Read-back length mismatch: expected ${charCount} characters.`,
  );
}
