// Entry program for the make.fun bounty
// "post-x-nine-seconds-before-the-20261129-0600" (Node 22, stdlib only).
//
// All this program does is copy POST.json from the repository root into the
// output directory, where the house reads it. The entry itself is the post
// on X: a short video about the final seconds before a contest closes,
// ending with make.fun's referral end card carrying our referral code.
// The house reads the post's views and interactions from X itself, so
// nothing this program writes about the post is scored.
//
// POST.json still holds the placeholder address here: Phuong posts the
// video on X first, and a later run replaces PLACEHOLDER with the real
// post address before the entry is submitted.
//
// Local check, the way the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });

try {
  copyFileSync(join(botDir, 'POST.json'), join(outDir, 'POST.json'));
} catch (err) {
  console.error(`Could not copy POST.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
