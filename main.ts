// Entry program for the make.fun boost-x-daily-20261204-0800 bounty (Node 22, standard library only).
//
// The real entry is the four X posts listed in POSTS.json: quote posts from one account, each answering a
// different @makefunai pool post and carrying the play code in its own words. This program's only job is
// to hand that list over: it reads POSTS.json next to itself, validates the list properly (see
// validatePosts below), and copies the file byte for byte into the output directory, exiting 0.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// A post address as X's Share button gives it: https://x.com/<handle>/status/<digits only>
const POST_URL = /^https:\/\/(?:x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)$/;

function validatePosts(raw: string): string[] {
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== 'object' || parsed === null || !('posts' in parsed)) {
    throw new Error('POSTS.json must be an object with a "posts" list');
  }
  const posts = (parsed as { posts: unknown }).posts;
  if (!Array.isArray(posts)) {
    throw new Error('"posts" must be an array');
  }
  if (posts.length < 1 || posts.length > 4) {
    throw new Error(`expected between 1 and 4 post addresses, found ${posts.length}`);
  }
  const seenIds = new Set<string>();
  let account: string | null = null;
  for (const item of posts) {
    if (typeof item !== 'string') {
      throw new Error('every post address must be a string');
    }
    const match = POST_URL.exec(item);
    if (!match) {
      throw new Error(`not an X post address: ${item}`);
    }
    const [, handle, id] = match;
    if (id.length < 10) {
      throw new Error(`post id looks too short to be a real X post id: ${id}`);
    }
    if (account === null) {
      account = handle;
    } else if (handle !== account) {
      throw new Error(`all posts must come from one account, found @${account} and @${handle}`);
    }
    if (seenIds.has(id)) {
      throw new Error(`duplicate post id in the list: ${id}`);
    }
    seenIds.add(id);
  }
  return posts as string[];
}

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const sourcePath = join(BOT_DIR, 'POSTS.json');
  const raw = readFileSync(sourcePath, 'utf8');
  const posts = validatePosts(raw);
  copyFileSync(sourcePath, join(OUTPUT_DIR, 'POSTS.json'));
  const account = POST_URL.exec(posts[0])![1];
  console.log(`handed in ${posts.length} post(s) from @${account}:`);
  for (const post of posts) {
    console.log(`  ${post}`);
  }
}

try {
  main();
} catch (err) {
  console.error(`entry failed: ${(err as Error).message}`);
  process.exit(1);
}
