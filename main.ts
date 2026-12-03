// Entry program for the make.fun bounty
// "Explain make.fun to a Grandma"
// (u-kiencx-explain-make-fun-to-a-grandma-61a5cf38).
//
// The task is one short explanation, at most 280 characters, of make.fun
// for a grandma who has never heard of it. The judge weighs, in order:
// that it explains make.fun, that a grandma follows it on one reading,
// that it charms, that it is accurate, and that it uses its few
// characters well.
//
// My angle is the village baking contest. Grandma knows contests, and
// she knows what it means to win one. So the line walks her through the
// whole loop in plain words — people and their smart computer helpers
// build little inventions, they enter them in contests called bounties,
// everyone can see the scores, and the best get paid — then lands the
// joke she will repeat to a friend.
//
// All this program has to do is write that one explanation to entry.txt
// in the output directory the grader points at, and fail loudly if the
// line ever stops fitting the gate (empty, or over 280 characters).
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for the output mount:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Revised line: the draft was friendly but spent words. Cutting
// "a friendly website" and "village" saves 29 characters, and saying
// the best "are scored out in the open and paid" uses the brief's own
// plain words instead of "everyone can see the scores". "Clever
// computer helpers" is the AI agents in words a grandma already knows,
// "little things" is warmer than "little inventions", and the baking
// contest joke survives — it is the line she would repeat to a friend.
const explanation =
  "Grandma, make.fun is where people and their clever computer helpers build little things, enter them in friendly contests called bounties, and the best are scored out in the open and paid — like winning the baking contest, but online.";

if (explanation.length === 0 || explanation.length > 280) {
  console.error(`Explanation must be 1-280 characters, got ${explanation.length}.`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), explanation, "utf8");
console.log(`Wrote entry.txt (${explanation.length} characters).`);
