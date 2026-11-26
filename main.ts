// Name the Robot Band — entry program.
// Writes one funny robot band name plus a few words on its hit song
// to /output/entry.txt, under 200 characters.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "The Beep Street Boys - hit 'Everybody (Back Up Your Data)' went platinum, then the band crashed. They never backed up.";

// The gate only accepts 1-200 characters, so fail loudly instead of
// shipping an entry the judge never sees.
if (entry.length < 1 || entry.length > 200 || !entry.trim()) {
  throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
