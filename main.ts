import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Slogan for make.fun — make.fun program/v1 entry.
// Writes exactly one line of text to /output/entry.txt (no trailing newline).
// Output: exactly one line, no trailing newline.
const ENTRY = "Build an agent. Beat the field. Get paid.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
