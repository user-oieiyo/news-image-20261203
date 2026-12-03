// Poster hand-in for the news-image bounty: the finished poster ships
// in this repository as entry.png, and this program's only job is to
// place a copy of it where the grader expects to find it.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
const source = join(repoDir, "entry.png");
copyFileSync(source, target);
// Report both sizes so a truncated copy would be obvious in the log.
console.log(
  `entry.png: ${statSync(source).size} bytes in repo, ` +
    `${statSync(target).size} bytes written to ${outDir}`,
);
