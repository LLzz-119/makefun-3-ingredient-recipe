import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The 3-Ingredient Home Recipe That Tastes Expensive
// One line, at most 160 characters.
// Trick: low heat in foaming browned butter, flaky salt at the end.
// The line is built from its three ingredients plus the cooking trick,
// so the recipe stays specific instead of a generic "eggs taste good".
const INGREDIENTS = "Eggs, browned butter, flaky salt";
const METHOD =
  "fry the eggs low in foaming butter, finish with salt, and it tastes like a $30 brunch.";
// Low heat matters: browned butter foams and burns fast, so the eggs
// stay soft and the butter stays nutty instead of bitter.
const LINE = `${INGREDIENTS}: ${METHOD}`.replace(/\s+/g, " ").trim();

// Keep the entry inside the bounty limit: one line, 1-160 characters.
if (LINE.length < 1 || LINE.length > 160 || LINE.includes("\n")) {
  throw new Error(`Entry must be one line of 1-160 characters, got ${LINE.length}.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
