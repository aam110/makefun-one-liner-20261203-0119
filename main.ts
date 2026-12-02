import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The last words of a phone battery at 1% to its owner.
// One line, no trailing newline: the file content IS the entry.
const LINE =
  "Brightness 100%, forty-seven apps open. This is not a death. This is a murder.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
