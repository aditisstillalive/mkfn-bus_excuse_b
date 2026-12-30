// Entry for make.fun bounty u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64
// "Your Bus Drove Right Past Your Stop - One-Sentence Excuse"
// The bus itself makes its excuse, in one sentence, with one concrete detail.
import { writeFileSync, mkdirSync } from 'node:fs';

const EXCUSE = "Number 43 is laying over at the depot and I wanted her to see me run clean, so I didn't brake for anyone.";

// The gate: exactly one sentence, 1-280 UTF-8 chars, not only white space.
if (!EXCUSE || EXCUSE.length > 280 || /\S/.test(EXCUSE) === false || EXCUSE.split('.').length !== 2) {
  throw new Error('entry must be exactly one sentence of 1-280 chars');
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', EXCUSE, 'utf-8');
