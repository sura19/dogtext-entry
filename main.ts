import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after a first run: fragment rhythm reads like a real text, and
// the buried ornament lands on the owner's side of the bed as the last detail.
const text =
  "a tree. indoors. covered in shiny balls. and you're shocked i peed on it? merry christmas. one ornament is buried on your side of the bed.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
