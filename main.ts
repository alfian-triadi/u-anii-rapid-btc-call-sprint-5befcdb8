// Rapid BTC Call Sprint — writes one committed Bitcoin price call to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin tags $40,000 before $50,000: the $42,000 bounce was short-covering, not a bottom, and quantum fears plus $3.6B liquidations have sellers lined up.";

// Gate: /output/entry.txt must be UTF-8 text of 1–160 characters, one line.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${chars.length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
