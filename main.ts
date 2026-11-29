// Boost X Daily — the entry program for make.fun's
// "Boost make.fun's newest posts on X" bounty.
//
// This repository carries one small manifest, POSTS.json, naming
// the X posts that make up the entry. Running the program checks
// the manifest is well formed and then delivers it, byte for byte,
// into the output directory named by the harness.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const manifest = join(root, "POSTS.json");

// An X post address: https://x.com/<handle>/status/<post id>
// (the twitter.com host spelling is accepted too).
const POST_LINK = /^https:\/\/(?:x\.com|twitter\.com)\/[^/\s]+\/status\/\d+$/;

function readPosts(): string[] {
  if (!existsSync(manifest)) {
    throw new Error("POSTS.json is missing beside main.ts");
  }
  let data: unknown;
  try {
    data = JSON.parse(readFileSync(manifest, "utf8"));
  } catch {
    throw new Error("POSTS.json does not parse as JSON");
  }
  const list = (data as { posts?: unknown } | null)?.posts;
  if (!Array.isArray(list) || list.length < 1 || list.length > 4) {
    throw new Error("POSTS.json needs a 'posts' array holding 1 to 4 links");
  }
  for (const item of list) {
    if (typeof item !== "string" || !POST_LINK.test(item)) {
      throw new Error(`bad X post link in POSTS.json: ${String(item)}`);
    }
  }
  if (new Set(list).size !== list.length) {
    throw new Error("POSTS.json names the same post more than once");
  }
  return list as string[];
}

function run(): void {
  const posts = readPosts();
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const delivered = join(outDir, "POSTS.json");
  copyFileSync(manifest, delivered);
  // The harness reruns this program and compares the output bytes,
  // so a truncated delivery must fail loudly rather than pass as-is.
  const wanted = statSync(manifest).size;
  const got = statSync(delivered).size;
  if (got !== wanted) {
    throw new Error(`delivered POSTS.json has ${got} bytes, expected ${wanted}`);
  }
  console.log(`POSTS.json delivered with ${posts.length} post link(s)`);
}

run();
