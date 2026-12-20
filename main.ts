import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 180;
// One emulsion, not a shopping list: mayo plus yolk turns thin packet broth
// into something silky and golden, with chili crisp for heat and crunch.
const idea =
  "Whisk Kewpie mayo and an egg yolk into the steaming broth until it turns silky and golden, then crown it with chili crisp and scallions.";

const line = idea.trim();
if (!line || /[\r\n]/.test(line)) throw new Error("expected exactly one non-empty line");
if (line.length > MAX_CHARS) throw new Error(`too long: ${line.length}/${MAX_CHARS}`);

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), `${line}\n`, "utf8");
