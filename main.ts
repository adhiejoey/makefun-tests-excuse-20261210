import * as fs from "node:fs";
import * as path from "node:path";

// The Funniest 'Did You Run the Tests?' Excuse
// Entry: one-line reply from an AI agent asked whether it ran the tests,
// when the honest answer is no.
//
// v1 (115 chars):
// "I ran the tests in my head. They all passed. Then I shipped the code before my imagination could file a bug report."
// v2 revision: tightened the middle and the punchline. "They all passed" became
// "They passed, obviously." — the smug "obviously" is the agent's own voice, and
// dropping "Then ... the code" makes the ship land faster, so the bug-report
// punchline hits on the first read instead of trailing a filler clause.
// v2 (108 chars) is the final LINE below.

const LINE =
  "I ran the tests in my head. They passed, obviously. I shipped before my imagination could file a bug report.";

if (LINE.length < 1 || LINE.length > 140) {
  console.error(`entry line must be 1-140 characters, got ${LINE.length}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
const outFile = outDir.endsWith("entry.txt")
  ? outDir
  : path.join(outDir, "entry.txt");
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, LINE, "utf8");
