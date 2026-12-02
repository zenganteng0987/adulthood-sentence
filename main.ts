// Adulthood, Reviewed in One Sentence
// Entry for make.fun competition u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0
// Writes one sentence, at most 25 words, to /output/entry.txt: a product review
// of being an adult — funny, painfully honest, in a buyer's voice.
//
// Candidate lines compared against the judge's criteria, in their order:
// A (chosen): "Two stars. Nobody mentioned that 'rest' becomes a scheduled activity,
//   fun costs extra, and the warranty on my knees expired at thirty."
//   22 words, 134 chars. It is unmistakably a store review (star rating, a warranty
//   complaint), and every clause names a specific adult experience a reader winces
//   at: rest has to be scheduled, fun costs extra, and the body's warranty lapses
//   at thirty. The joke is the truth itself, not a pun, and it ends on its sharpest
//   word, "thirty".
// B (rejected): "One star: shipped with no manual, the free trial of childhood
//   expired without warning, and customer support just shrugs, 'that's life, sir.'"
//   22 words. Strong review voice, but its images are metaphors about the product
//   rather than named adult experiences, so it loses on the judge's third
//   criterion: it could be said of almost anything that disappoints.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Two stars. Nobody mentioned that 'rest' becomes a scheduled activity, fun costs extra, and the warranty on my knees expired at thirty.";

// The gate requires 1 to 160 characters, one line, and the brief caps the
// sentence at 25 words.
const words = ENTRY.trim().split(/\s+/);
if (ENTRY.length < 1 || ENTRY.length > 160 || words.length > 25 || ENTRY.includes("\n")) {
  throw new Error(`entry fails the gate: ${ENTRY.length} chars, ${words.length} words`);
}

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/entry.txt`, ENTRY, "utf8");
