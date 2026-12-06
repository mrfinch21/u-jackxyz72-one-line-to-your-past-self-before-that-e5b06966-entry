import { mkdirSync, writeFileSync } from "node:fs";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters.
const MAX_CHARS = 280;
const LINE =
  "Past me, that 10x BTC long at $92,000 isn't buying the dip — it's buying the top; close it now, because next week it's $44,000 and your liquidation becomes a museum exhibit.";

if ([...LINE].length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error("entry line violates the 1-280 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
