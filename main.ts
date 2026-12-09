// The Funniest Thing Your Phone Would Say
// Entry program: writes one original line, in the phone's own voice,
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Gate (from the kit): UTF-8 text, 1 to 200 characters, not only whitespace.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You dropped me face-down on concrete and blamed the crack on me. I was in YOUR hand, genius.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Gate: 1-200 characters, not only whitespace, single line.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside 1-200 characters`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}

writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);

// Round-trip verification: read the file back and confirm it is
// byte-for-byte the entry, with no trailing newline added.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) {
  throw new Error("round-trip mismatch: entry.txt does not match the entry");
}
console.log(`wrote ${outPath} (${ENTRY.length} characters)`);
