// Santa's Late Delivery Excuse — one line, spoken at the door.
// Zero dependencies; writes entry.txt into MAKEFUN_OUTPUT_DIR (or a local fallback).
import { mkdirSync, writeFileSync, chmodSync, readdirSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

// Final line: Santa at the door, warm but frazzled — the chimney demanded
// two-factor authentication and his phone is still on the sleigh.
const line =
  "Ho ho ho — sorry I'm late: your chimney demanded two-factor authentication, and my phone's still on the sleigh.";

mkdirSync(OUT_DIR, { recursive: true });
// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}
const outFile = join(OUT_DIR, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(line);
console.log(`(${[...line].length} characters)`);
