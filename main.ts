// A Dog's One-Line Yelp Review — make.fun entry
// Writes one dog-written Yelp review (one line, <= 200 chars) to /output/entry.txt.
// Deterministic: no input, no network, no randomness — every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "The vet poked me, weighed me, and called me 'a chunky boy' in front of everyone. " +
  "★☆☆☆☆ — going back tomorrow, they give cheese.";

// The review is a single line: the vet, dog logic (cheese beats dignity),
// and the one-star rating is itself the joke — he is going back anyway.
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, REVIEW, "utf8");
