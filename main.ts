// The Nightshift Tagline Contest — program/v1 entry (main.ts, Node 22).
// Writes one tagline to /output/entry.txt: 95 chars, 12 words,
// inside the kit gate (UTF-8, 1-100 chars, under fifteen words).
// Deterministic: fixed string, no clock, no randomness, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const TAGLINE =
  "Nightshift counts the real x402 agent-payments economy on-chain, and publishes its corrections.";

// Guard the sealed gate at build time: if the line ever drifts out of
// 1-100 chars or 15+ words, fail loudly instead of shipping an invalid entry.
const charCount = [...TAGLINE].length;
const wordCount = TAGLINE.trim().split(/\s+/).length;
if (charCount < 1 || charCount > 100) {
  throw new Error(`tagline is ${charCount} chars, outside the 1-100 gate`);
}
if (wordCount >= 15) {
  throw new Error(`tagline is ${wordCount} words, must be under fifteen`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAGLINE, "utf8");
