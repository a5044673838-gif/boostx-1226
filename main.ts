import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "POSTS.json");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const expectedPattern = /^https:\/\/x\.com\/ibx1112599\/status\/\d+$/;
const expectedCount = 4;

function fail(reason: string): never {
  console.error(`validation failed: ${reason}`);
  process.exit(1);
}

let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch {
  fail(`could not read POSTS.json next to main.ts (${sourcePath})`);
}

let data: unknown;
try {
  data = JSON.parse(raw.toString("utf8"));
} catch {
  fail("POSTS.json is not valid JSON");
}

if (data === null || typeof data !== "object" || Array.isArray(data)) {
  fail("POSTS.json must contain a JSON object");
}

const keys = Object.keys(data as Record<string, unknown>);
if (keys.length !== 1 || keys[0] !== "posts") {
  fail(`POSTS.json must have exactly one key named "posts", found: ${keys.join(", ") || "(none)"}`);
}

const posts = (data as { posts: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('"posts" must be an array');
}
if (posts.length !== expectedCount) {
  fail(`"posts" must contain exactly ${expectedCount} entries, found ${posts.length}`);
}

for (const [index, entry] of posts.entries()) {
  if (typeof entry !== "string") {
    fail(`posts[${index}] must be a string`);
  }
  if (!expectedPattern.test(entry)) {
    fail(`posts[${index}] does not match https://x.com/ibx1112599/status/<digits>: ${entry}`);
  }
}

if (new Set(posts).size !== posts.length) {
  fail('"posts" must not contain duplicates');
}

const destinationDir = resolve(outputDir);
mkdirSync(destinationDir, { recursive: true });
copyFileSync(sourcePath, join(destinationDir, "POSTS.json"));
console.log(
  `ok: validated ${expectedCount} quote posts; copied POSTS.json byte for byte to ${join(destinationDir, "POSTS.json")}`,
);
