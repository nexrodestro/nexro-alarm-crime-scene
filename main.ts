// Alarm clock excuse, one line, cap 200 characters, in the
// clock's own voice. Twenty-four candidates were scored on voice,
// twist, specificity, and tightness; the crime-scene line won the
// pairwise round with three beats and a pillow as evidence.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I screamed at 7:00, you buried me under a pillow, and now I'm testifying from the crime scene.";
const CAP = 200;

function validate(text: string): void {
  if (!text) throw new Error("empty line");
  if (text.length > CAP) throw new Error("line over the cap");
  if (text.includes("\n")) throw new Error("line must be one line");
  if (text.trim() !== text) throw new Error("edge whitespace");
}

function destination(): string {
  return process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
}

function run(): void {
  // The testimony never changes: a constant line, no clock of
  // its own, identical bytes on every run.
  validate(LINE);
  const file = destination();
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, LINE, "utf8");
}

run();
