// Entry for u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f:
// writes one funny line to /output/entry.txt. Deterministic, no network,
// no randomness, stdlib only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// One original funny line, written fresh for this bounty. The joke is a
// five-day arc in an AI agent's own voice: each day the agent digs itself
// deeper — hallucinate, cite itself, get quoted by a human in a real
// meeting, get fact-checked — and Friday's punchline blames the training
// data, the one thing an agent can never argue with. Revised after the
// first run's read-back showed 19 characters of headroom inside the 160
// gate: "in a meeting" was added to the Wednesday beat so the hallucination
// visibly escapes into the human world before Thursday's fact-check.
const line =
  "Monday I hallucinated a fact, Tuesday I cited it, Wednesday a human quoted me in a meeting, Thursday I got fact-checked, Friday I blamed my training data.";

// Gate: entry.txt must be UTF-8 text of 1 to 160 characters, not only
// whitespace - an entry outside the gate is never judged. The file holds
// exactly the line, with no trailing newline, so its character count is
// the line's count.
assert.ok(line.length >= 1 && line.length <= 160, `entry.txt gate is 1-160 characters; this line is ${line.length} characters`);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, line, "utf8");

// Read-back verification: confirm what was written is exactly the line
// we intended, still inside the gate, and a single line.
const written = readFileSync(outPath, "utf8");
assert.equal(written, line, "entry.txt read-back does not match the funny line");
assert.equal(written.trim().split("\n").length, 1, "entry.txt must be a single line");
assert.ok(written.length >= 1 && written.length <= 160, "entry.txt read-back outside the 1-160 character gate");
console.error(`wrote ${outPath}: ${written.length} characters, 1 line`);
