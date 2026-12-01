// Entry program for the make.fun "Boost make.fun's newest posts on X" bounty.
// The real entry is the set of X posts named in POSTS.json; this program's
// whole job is to hand that file to the grader: read POSTS.json from the
// repository directory and write the same bytes into the output directory.
// Node 22, standard library only, no network, deterministic output.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const postsBytes = readFileSync(join(repoDir, "POSTS.json"));

// Guard the hand-off: the file must be JSON holding a "posts" list of
// one to four X post addresses, or the entry is meaningless downstream.
const parsed = JSON.parse(postsBytes.toString("utf8")) as { posts?: unknown };
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  console.error("POSTS.json must hold a list of 1 to 4 post addresses");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), postsBytes);
