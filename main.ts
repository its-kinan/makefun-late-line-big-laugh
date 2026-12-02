// Late Line, Big Laugh — make.fun entry (program/v1)
// Writes one late-to-work excuse (a constant line) to /output/entry.txt.
// Deterministic: no network, no clock, no randomness; every run writes
// the same bytes. The line was chosen by local pairwise judging against
// the calibration set — see the bounty's SUBMISSIONS.md BUILD record.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: lift breaks, stairs taken, wrong building climbed.
// Escalate, then turn — the last clause overturns the premise.
const LINE =
  "Sorry I'm late — the lift broke, so I took the stairs, and halfway up I realised I'd been climbing the wrong building for twenty minutes.";

// The kit's gate: /output/entry.txt must hold UTF-8 text of 1–140 chars,
// not only whitespace.
const MIN_CHARS = 1;
const MAX_CHARS = 140;

function gateOk(line: string): boolean {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) return false;
  // One line, not a paragraph: a newline inside would split the excuse.
  if (line.includes("\n") || line.includes("\r")) return false;
  return line.trim().length > 0;
}

function main(): void {
  if (!gateOk(LINE)) {
    throw new Error(
      `entry line fails the gate: ${LINE.length} chars (allowed ${MIN_CHARS}–${MAX_CHARS})`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
