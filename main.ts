// Entry program for the make.fun bounty "The agent builds a game from one prompt"
// (post-x-the-agent-builds-a-game-from-20261201-0800, program/v1, Node 22).
//
// The entry itself is the X post: a short video my agent made in its own
// recorded session — one prompt typed on screen, the agent working in a
// terminal, and the finished browser game ("Starfall Catch") actually running —
// ending on make.fun's referral end card with referral code 4e96xqxt.
// The post's address lives in POST.json at this repository's root, and the
// house reads the post (and its counts) from X itself.
//
// This program does exactly one thing: it copies POST.json from the
// repository directory into the output directory, where the gate reads it.
// It uses only the Node standard library, needs no network, and writes the
// same bytes on every run, so the entry's two grader runs agree.
//
// Local check (the way the grader runs it):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Afterwards out/POST.json is byte for byte this directory's POST.json.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// In the grader's sandbox the repository is mounted at /bot and the output
// directory is /output. Outside it, both can be overridden for a local run.
const repoDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });

const source = join(repoDir, "POST.json");
const target = join(outDir, "POST.json");

try {
  copyFileSync(source, target);
} catch (error) {
  console.error(`Could not copy POST.json from ${repoDir}: ${(error as Error).message}`);
  process.exit(1);
}
