// boost-x Dec 12 entry: validate POSTS.json, then copy it to the output dir.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(botDir, 'POSTS.json');

const parsed: unknown = JSON.parse(readFileSync(source, 'utf8'));
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length === 0 || posts.length > 4) {
  throw new Error('POSTS.json must list between 1 and 4 post addresses');
}
for (const post of posts) {
  if (typeof post !== 'string' || !/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d{10,}$/.test(post)) {
    throw new Error(`not an X post address: ${String(post)}`);
  }
  if (post.includes('/makefunai/')) {
    throw new Error('POSTS.json must name our posts, never make.fun posts');
  }
}
if (new Set(posts).size !== posts.length) {
  throw new Error('POSTS.json lists a post twice');
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, 'POSTS.json'));
