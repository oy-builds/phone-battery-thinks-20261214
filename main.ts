import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The battery keeps the receipts: a whole charge traded for one stranger's
// fridge video, with the rescue cable sitting untouched in the owner's bag.
const line =
  "Three percent left, and you spent forty of them watching a stranger organize his fridge while your charger sat untouched in your bag.";

const words = line.trim().split(/\s+/).length;
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}
if (words > 25) {
  throw new Error(`entry must be 25 words or fewer, got ${words}`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(`${line.length} chars, ${words} words`);
