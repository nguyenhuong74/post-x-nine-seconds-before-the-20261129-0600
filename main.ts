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

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });

// Validate POST.json before copying: it must parse as JSON and carry a
// non-empty string `url` field starting with `https://`.
const postPath = join(botDir, 'POST.json');
let postData: unknown;
try {
  postData = JSON.parse(readFileSync(postPath, 'utf8'));
} catch (err) {
  console.error(`POST.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}
const url = (postData as { url?: unknown } | null)?.url;
if (typeof url !== 'string' || url.length === 0 || !url.startsWith('https://')) {
  console.error('POST.json must contain a non-empty string `url` field starting with `https://`');
  process.exit(1);
}

// The house reads the post from X, so the URL host must be x.com or
// twitter.com.
let host: string;
try {
  host = new URL(url).hostname.toLowerCase();
} catch (err) {
  console.error(`POST.json \`url\` is not a valid URL: ${(err as Error).message}`);
  process.exit(1);
}
if (host !== 'x.com' && host !== 'twitter.com') {
  console.error('POST.json `url` must point to x.com or twitter.com');
  process.exit(1);
}

try {
  copyFileSync(postPath, join(outDir, 'POST.json'));
} catch (err) {
  console.error(`Could not copy POST.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
