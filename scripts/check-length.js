#!/usr/bin/env node
/**
 * check-length.js — report tweet lengths and what sits above the fold.
 *
 *   node scripts/check-length.js projects/acag/2026-W49/pack.md
 *
 * He has X Premium, so there is no 280 limit. But X collapses a long post
 * behind "Show more" at roughly 280 characters, so the visible part still has
 * to earn the click. This prints each tweet's length and the text above that
 * fold, and warns when a post is long enough to be truncated.
 *
 * Links count as 23 characters, the way X counts them.
 */
const fs = require("fs");

const FOLD = 280;
const LONG = 900; // past this, a theme post is probably sprawling
const URL_WEIGHT = 23;

const file = process.argv[2];
const showFold = process.argv.includes("--fold");
if (!file) {
  console.error("usage: node scripts/check-length.js <pack.md> [--fold]");
  process.exit(1);
}

const src = fs.readFileSync(file, "utf8");
const blocks = [...src.matchAll(/```text\n([\s\S]*?)\n```/g)].map((m) => m[1]);
if (!blocks.length) {
  console.error("No ```text blocks found. Each post must sit in its own fenced block.");
  process.exit(1);
}

const weigh = (t) => t.replace(/https?:\/\/\S+/g, "x".repeat(URL_WEIGHT)).length;

let long = 0;
blocks.forEach((b, i) => {
  const n = weigh(b);
  const num = String(i + 1).padStart(2);
  const first = b.split("\n")[0].slice(0, 46);
  const tag = n > FOLD ? (n > LONG ? "  LONG — trim" : "  folds") : "";
  if (n > LONG) long++;
  console.log(`${num}. ${String(n).padStart(4)}${tag}  "${first}..."`);
  if (showFold && n > FOLD) {
    const visible = b.slice(0, FOLD).split("\n").slice(0, -1).join("\n");
    console.log(`      above the fold: ${JSON.stringify(visible.slice(-120))}`);
  }
});

const folds = blocks.filter((b) => weigh(b) > FOLD).length;
console.log(
  `\n${blocks.length} posts. ${folds} show a "Show more" fold` +
    (long ? `, ${long} over ${LONG} chars and probably need trimming.` : "."),
);
