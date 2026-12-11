import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The 3-Ingredient Home Recipe That Tastes Expensive
// One line, at most 160 characters.
const LINE =
  "Eggs, browned butter, flaky salt: fry the eggs low in foaming butter, finish with salt, and it tastes like a $30 brunch.";

// Keep the entry inside the bounty limit: one line, 1-160 characters.
if (LINE.length < 1 || LINE.length > 160 || LINE.includes("\n")) {
  throw new Error(`Entry must be one line of 1-160 characters, got ${LINE.length}.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
