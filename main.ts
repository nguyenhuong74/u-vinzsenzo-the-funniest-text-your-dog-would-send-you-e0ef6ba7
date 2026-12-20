// The Funniest Text Your Dog Would Send You
//
// Five original candidate lines, self-reviewed:
//
// 1. "u up? heard a leaf outside. also i have eaten the corner of your tax folder. those are separate emergencies."
//    Review: Two-emergency structure is funny and very dog (leaf = threat),
//    but the tax folder feels like a human joke wearing a dog costume.
//
// 2. "good news: i protected the house from the mailman again. bad news: your left shoe now legally belongs to my stomach."
//    Review: Clean setup/payoff and believable priorities, but mailman +
//    chewed shoe is the most familiar pairing in dog comedy. Safe, not fresh.
//
// 3. "the vacuum is awake. i am under your bed writing my will. please leave chicken by the door and tell the squirrel i loved her."
//    Review: Absurd specificity lands, especially the will. Downside: three
//    jokes compete in one line and the squirrel romance muddies the voice.
//
// 4. "u left. i howled. the neighbor howled back. we are in a band now. practice is at 3am. bring treats or we tour the hallway."
//    Review: Freshest premise and a real escalation. Risk: it reads more
//    like a clever human bit than something a dog would actually text.
//
// 5. "about your left shoe: it started it, it smelled like outside and abandonment, so i ate the evidence — walk me now and i'll plead guilty to the right one too."
//    Review: Guilt, concrete dog logic (smell = motive), and a bribe the
//    owner can actually pay (a walk). The confession-for-walk deal gives it
//    a twist beyond "dog chewed shoe". Slightly long and comma-heavy.
//
// Winner: candidate 5. It is the only one where every clause is a dog
// concern (smell, guilt, evidence disposal, walk), the premise twists a
// familiar behavior instead of repeating it, and the ending turns the
// apology into a negotiation — which is exactly how dogs operate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision after the first test run (157 chars, valid but breathless):
// split the comma chain into short text-message sentences, cut "so" and
// "now", and swapped the legalistic "plead guilty to" for the blunter
// "confess to". Same joke, faster beats, more believable as a text a dog
// would actually send, and comfortably inside the 160-char limit.
const line =
  "about your left shoe: it started it. smelled like outside and abandonment. i ate the evidence. walk me and i'll confess to the right one.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.length < 1 || line.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
console.log(`${line.length} characters`);
