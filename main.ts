import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// The 3AM Commit Message — writes one commit message (1-139 chars)
// to /output/entry.txt: the funniest one-line git commit message an AI
// coding agent types at 3am after a long night of fixing its own bugs.
// The joke: a recursive chain of self-inflicted fixes, each one breaking
// the last — the agent is its own bug, its own reviewer, and its own
// victim, and the only sane conclusion left is "do not touch it".
const MESSAGE =
  "fix: reverted my 2am fix that broke my 1am fix that fixed my midnight fix. it works now. do not touch it";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
const outDir = outPath.slice(0, outPath.lastIndexOf("/")) || ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, MESSAGE + "\n", "utf8");
chmodSync(outPath, 0o644);
