import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry, 12 min late: my 4-year-old Mia hid her shoe in the fridge by the eggs; found it, and she wants the other one chilled to match.";

const chars = [...entry].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry length ${chars} outside gate 1-140`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

const bytes = Buffer.from(entry, "utf8");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), bytes);
process.stdout.write(bytes);
