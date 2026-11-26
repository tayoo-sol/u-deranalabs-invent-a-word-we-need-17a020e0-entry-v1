// Invent a Word We Need — entry: "Tabnesia (n.): opening a new browser
// tab and instantly forgetting why you opened it."
// A fresh coinage for a real gap: everyone has opened a tab and blanked on
// why. Sayable, spellable, memorable — tab + amnesia — and the definition
// lands in one reading with no second sentence and no example.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD =
  "Tabnesia (n.): opening a new browser tab and instantly forgetting why you opened it.";

// The gate allows 1-140 characters; this entry is 84, well inside the
// gate. Refuse to write anything longer, or anything with leading or
// trailing whitespace, so a future edit can never break the gate.
if (WORD.length < 1 || WORD.length > 140 || WORD.trim() !== WORD) {
  throw new Error("entry must be 1-140 characters, one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
