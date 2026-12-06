import { mkdirSync, writeFileSync } from "node:fs";

// Last Slice, One Line — the last slice of pizza in the box speaks.
// One voice, one line, punch at the end: the abandoned slice stops
// waiting to be eaten and claims the box as its own.
const ENTRY =
  "All night the fridge light came on for the milk, never for me — turns out the last slice doesn't get eaten, it gets tenure.";

// Gate: entry must be 1-140 UTF-8 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside 1-140 chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
