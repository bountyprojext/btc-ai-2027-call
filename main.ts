// btc-ai-2027-call
// One bold, checkable line about Bitcoin and AI in 2027.
//
// The angle: with Bitcoin trading far below its peak and miner margins
// thin, the scarce resource in 2027 is not hashpower or model weights —
// it is electricity. AI data centers can pay more per megawatt than
// miners can, so the measurable scar lands on mining difficulty.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "Sept 2027: AI data centers outbidding Texas, Georgia and Dakota miners will force Bitcoin difficulty down 25% in one adjustment — AI won't outcompute Bitcoin, it outbids it.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function guardLineShape(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const length = [...line].length;
  if (length < 1 || length > 180) {
    throw new Error(`entry length ${length} is outside the 1-180 gate`);
  }
}

function main(): void {
  guardLineShape(PREDICTION);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, PREDICTION + "\n", "utf8");
  console.log(`wrote ${OUTPUT_FILE} (${[...PREDICTION].length} chars)`);
  console.log(PREDICTION);
}

main();
