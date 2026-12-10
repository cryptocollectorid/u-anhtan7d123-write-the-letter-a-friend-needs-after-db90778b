// Write the Letter a Friend Needs After Their First Crypto Mistake
// Entry for make.fun bounty u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b
// Deterministic: writes the same single letter to /output/entry.txt on every run.
// No dependencies, no network, Node 22+ (type stripping).

import { mkdirSync, writeFileSync } from "node:fs";

// The letter: it names how the mistake feels (that hollow, sick feeling,
// the replaying of every click), passes on exactly one honest lesson earned
// the hard way (only risk what you can watch disappear and still sleep),
// and leaves the friend steadier and willing to keep going — smaller and
// slower. Plain-spoken, from someone who has been there, not a lecture and
// not a market explainer. 622 characters, safely under the 700-char cap,
// no trailing newline, so the gate sees exactly the letter.
const ENTRY =
  "Hey. I know that hollow, sick feeling — the one where your stomach drops and you replay every click, wishing you could undo it. I've felt it too. The money hurts, but the shame hurts worse, and it lies to you: it says you're not cut out for this. You are. Here's the one thing I learned the hard way: only ever risk money you can watch disappear and still sleep that night. That's it. That's the rule that would have saved me. You didn't lose because you're foolish — you lost because you're new, and new is fixable. Breathe. Keep the lesson, let the shame go, and go again, smaller and slower. I'm still here. So are you.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
