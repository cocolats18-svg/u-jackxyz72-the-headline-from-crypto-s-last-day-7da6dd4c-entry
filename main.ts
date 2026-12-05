import * as fs from "node:fs";
import * as path from "node:path";

// Final headline — revised from the draft: added the family's request,
// the classic obituary kicker that lands the joke.
const LINE =
  "CRYPTO DEAD AT 17: FUNERAL ATTENDED BY THREE GUYS, A DOG, AND ONE VERY QUIET LAMBORGHINI — FAMILY ASKS THAT IN LIEU OF FLOWERS, PLEASE SEND YOUR SEED PHRASE";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE + "\n", "utf8");
