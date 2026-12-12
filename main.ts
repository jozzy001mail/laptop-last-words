// The Funniest One-Line Thing Your Laptop Said Before Dying
// Writes ONE line (1-120 characters): the last words of a laptop at
// 1% battery, to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Draft: "Please plug me in, I am dying and I never saved your work."
// Stock charger/save-work line, exactly what the judge penalises.
// Revised to a resigned laptop voice with a specific twist: it dies
// taking the secret of the 3 a.m. searches with it. The "1% left"
// opener puts it unmistakably on its deathbed.
const LINE =
  "1% left, 47 tabs open, and I die knowing exactly what you searched at 3 a.m.";

const MAX_CHARS = 120;

function fail(message: string): never {
  throw new Error(message);
}

function main(): void {
  const line = LINE.trim();
  if (line.length < 1 || line.length > MAX_CHARS) {
    fail(`line must be 1-${MAX_CHARS} chars, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) fail("line must be a single line");
  // Guard: the dying-laptop setup must stay in the line itself.
  const lower = line.toLowerCase();
  if (!lower.startsWith("1% left")) fail("line must open at 1% battery");
  if (!lower.includes("tabs open")) fail("line must keep the open tabs");
  // Guard: the punchline is the secret it takes to the grave.
  if (!lower.includes("searched at 3 a.m.")) {
    fail("line must keep the 3 a.m. search punchline");
  }
  // Second pass after running it: the exact tab count is the specific
  // detail that sells the voice, so guard it against vague edits.
  if (!lower.includes("47 tabs")) fail("line must keep the exact 47 tabs");
  if (!line.endsWith(".")) fail("line must end with a period");

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line + "\n", "utf8");
  chmodSync(outPath, 0o644);
  console.log(`wrote ${line.length} chars to ${outPath}`);
}

main();
