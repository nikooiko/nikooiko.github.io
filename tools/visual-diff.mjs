// Compare two screenshot folders made by tools/screens.mjs. Writes diff images and prints the
// share of changed pixels per screenshot. Usage: node tools/visual-diff.mjs <before> <after> <diffOut> [maxPercent]
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import pngjs from "pngjs";
import pixelmatch from "pixelmatch";
const { PNG } = pngjs;

const [before, after, out = "screens-diff", max = "0.5"] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
let worst = 0;
for (const f of readdirSync(before).filter((f) => f.endsWith(".png"))) {
  let a = PNG.sync.read(readFileSync(join(before, f)));
  let b;
  try { b = PNG.sync.read(readFileSync(join(after, f))); } catch { console.log(`${f}: missing in after`); worst = 100; continue; }
  const width = Math.max(a.width, b.width), height = Math.max(a.height, b.height);
  const pad = (img) => { const p = new PNG({ width, height }); PNG.bitblt(img, p, 0, 0, img.width, img.height, 0, 0); return p; };
  a = pad(a); b = pad(b);
  const diff = new PNG({ width, height });
  const n = pixelmatch(a.data, b.data, diff.data, width, height, { threshold: 0.1 });
  const pct = (100 * n) / (width * height);
  worst = Math.max(worst, pct);
  if (n) writeFileSync(join(out, f), PNG.sync.write(diff));
  console.log(`${pct.toFixed(3).padStart(8)}%  ${f}`);
}
for (const f of readdirSync(after).filter((f) => f.endsWith(".png"))) {
  try { readFileSync(join(before, f)); } catch { console.log(`${f}: new in after`); }
}
console.log(`worst: ${worst.toFixed(3)}%`);
process.exit(worst > Number(max) ? 1 : 0);
