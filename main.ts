// The Or Else Is a Tuba
// (u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec)
// program/v1 — writes exactly one joke line to /output/entry.txt.
//
// Design (per makefun-winning-patterns §1): one engine — Santa
// is trapped by the child's own wording. The letter's threat
// ("a bike, or else") is taken literally by the elves, so the
// wrong gift is the "or else" itself, delivered as ordered.
// §1.3 object machine: the quoted phrase "or else" is the
// machine — remove it and there is no excuse, only a mix-up.
// §1.4: the last clause is a new fact (the or else is a tuba),
// not an echo of the missing bike. Santa first-person voice
// (§1.6) opening "Ho ho ho, sorry, lad"; no label mix-up, no
// GPS, no eggnog, no wrapping quotes, no explanation. Judge
// order: excuse first, laugh, speed, Santa voice, clean.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const APOLOGY = "Ho ho ho, sorry, lad";
const DEMAND = "your letter demanded 'a bike, or else,'";
const COMPLIANCE = "so the elves packed the or else";
const VERDICT = "It's a tuba";

const LINE = `${APOLOGY} — ${DEMAND} ${COMPLIANCE}. ${VERDICT}.`;

// Gate self-check (confirmed from the bounty detail API):
// /output/entry.txt is UTF-8 text of 1-200 characters, not only
// white space. Also: single line, no link, Santa's own voice,
// no wrapping quotes. Fail loudly instead of writing a
// refused line.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} chars, gate allows 1-200`);
}
if (LINE.trim() !== LINE || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line with no outer whitespace");
}
if (!LINE.startsWith("Ho ho ho")) {
  throw new Error("line must open in Santa's own voice");
}
if (LINE.startsWith('"') || LINE.endsWith('"')) {
  throw new Error("line must not be wrapped in quotes");
}
if (/https?:\/\//.test(LINE)) {
  throw new Error("line must not contain a link");
}
// Revision 1: engine guards — the excuse must stay trapped by
// the letter's own wording, so the quoted demand and the
// elves' literal compliance must both keep "or else"; refuse
// to ship if a future edit softens either into a generic
// wrong-label mix-up.
if (!DEMAND.includes("'a bike, or else,'")) {
  throw new Error("demand must keep the child's quoted wording");
}
if (!COMPLIANCE.includes("packed the or else")) {
  throw new Error("elves must literally pack the or else");
}
// Revision 2: verdict guard — the closing clause must stay a
// concrete new fact (the tuba), the artifact that delivers
// the verdict; a vague or apologetic close would echo the
// setup instead of landing the joke.
if (VERDICT !== "It's a tuba") {
  throw new Error("closing clause must keep its concrete verdict object");
}

// Revision 3: local fallback — if /output is not writable
// (local verification runs), fall back to ./output instead of
// crashing. MAKEFUN_OUTPUT_DIR overrides for local runs.
let outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  outDir = join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the validated line");
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);
