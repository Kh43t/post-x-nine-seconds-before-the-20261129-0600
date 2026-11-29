// Entry program for the make.fun bounty "Nine seconds before the deadline"
// (post-x-nine-seconds-before-the-20261129-0600).
//
// The entry itself is a post on X: a 21.5 s vertical video about the final
// seconds before a contest closes -- entries landing, the leaderboard
// locking, the stakes stated plainly -- ending on make.fun's referral end
// card with our referral code. The post is made from a public X account
// with make.fun / @makefunai and our play code in its text, and its
// address is handed in through POST.json at this repository's root.
//
// This program does exactly one thing: it carries POST.json from the
// repository into the grader's output directory, byte for byte, so the
// gate can read the post's address. It reads nothing else, reaches no
// network, and writes the same bytes on every run.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(botDir, 'POST.json');
const target = join(outputDir, 'POST.json');

// An X post address, as X's Share button gives it. The gate only accepts
// this shape; anything else is a placeholder that has not been replaced yet.
const POST_URL = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;

async function main(): Promise<void> {
  let raw: string;
  try {
    raw = await readFile(source, 'utf8');
  } catch (err) {
    console.error(`POST.json could not be read from ${botDir}: ${(err as Error).message}`);
    process.exit(1);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    console.error(`POST.json is not valid JSON: ${(err as Error).message}`);
    process.exit(1);
  }

  if (
    typeof parsed !== 'object' ||
    parsed === null ||
    typeof (parsed as { url?: unknown }).url !== 'string'
  ) {
    console.error('POST.json must be a JSON object with a string "url" field.');
    process.exit(1);
  }

  const url = (parsed as { url: string }).url;
  if (!POST_URL.test(url)) {
    console.error(
      `warning: POST.json url does not look like an X post address yet: ${url}`,
    );
  }

  await mkdir(outputDir, { recursive: true });
  // Write the exact bytes we read, so repeated runs are identical.
  await writeFile(target, raw);
}

await main();
