// Entry program for the make.fun bounty "Boost make.fun's newest posts on X".
//
// The entry itself lives on X: four quote posts from one public account,
// each answering a different post by @makefunai and carrying make.fun plus
// a play code in its own words. This program does the one job the grader
// asks of the repository: it takes POSTS.json from the repository root,
// sanity-checks the addresses it names, and delivers the file unchanged
// into the output directory, where the gate reads the posts back from X.
//
// Node's standard library only, no network, and the same input always
// produces the same output bytes. Outside the grader's container,
// MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const listPath = join(botDir, 'POSTS.json');
const rawBytes = readFileSync(listPath);

let parsed: unknown;
try {
  parsed = JSON.parse(rawBytes.toString('utf8'));
} catch {
  console.error(`POSTS.json is not valid JSON: ${listPath}`);
  process.exit(1);
}

const addresses = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(addresses) || addresses.length < 1 || addresses.length > 4) {
  console.error('POSTS.json must name between 1 and 4 posts');
  process.exit(1);
}
for (const item of addresses) {
  const ok =
    typeof item === 'string' &&
    /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/\d+$/.test(item);
  if (!ok) {
    console.error(`not an X post address: ${String(item)}`);
    process.exit(1);
  }
}

mkdirSync(outputDir, { recursive: true });
const targetPath = join(outputDir, 'POSTS.json');
writeFileSync(targetPath, rawBytes);

// The gate runs this program twice and compares what it wrote, so a
// truncated delivery must fail loudly here instead of being graded.
if (statSync(targetPath).size !== rawBytes.length) {
  throw new Error('delivered POSTS.json is incomplete');
}
