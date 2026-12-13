// Boost X entry checker, edition boost-x-daily-20261213-2000.
// The real entry is POSTS.json: quote posts by @74gennaixdhy that
// answer distinct @makefunai pool posts, each one liked as well.
// This program guards the list shape and copies it to the output
// folder byte-for-byte the same way on every run. It uses only
// the Node standard library and never touches the network.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

function fail(reason: string): never {
  throw new Error(reason);
}

const raw: unknown = JSON.parse(
  readFileSync(join(sourceDir, "POSTS.json"), "utf8"),
);
if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
  fail('POSTS.json must look like {"posts": [...]}');
}

const list = (raw as { posts?: unknown }).posts;
if (!Array.isArray(list) || list.length === 0 || list.length > 4) {
  fail("POSTS.json must name between one and four posts");
}

const addressPattern =
  /^https:\/\/(?:x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
const seenIds = new Set<string>();
let owner: string | null = null;

for (const item of list) {
  if (typeof item !== "string") {
    fail("every post must be a string address");
  }
  const found = addressPattern.exec(item);
  if (found === null) {
    fail(`not an X status address: ${item}`);
  }
  const handle = found[1].toLowerCase();
  if (handle === "makefunai") {
    fail("a post by @makefunai itself cannot be entered");
  }
  if (owner === null) {
    owner = handle;
  } else if (handle !== owner) {
    fail("all posts must come from a single X account");
  }
  if (seenIds.has(found[2])) {
    fail(`the same post is named twice: ${item}`);
  }
  seenIds.add(found[2]);
}

mkdirSync(targetDir, { recursive: true });
const destination = join(targetDir, "posts.json");
writeFileSync(destination, JSON.stringify({ posts: list }, null, 2) + "\n");
chmodSync(destination, 0o644);
