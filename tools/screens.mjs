// Full-page screenshots of every page (light/dark, desktop/mobile) for review and visual diffs.
// Usage: npm run build && node tools/screens.mjs <outDir> [scale]
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { serve, pages } from "./serve.mjs";
import { launch } from "./browser.mjs";

const out = process.argv[2] || "screens";
const scale = Number(process.argv[3] || 1);
mkdirSync(out, { recursive: true });
const { server, base } = serve();
const browser = await launch();
const views = [
  { name: "desktop", width: 1280, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];
for (const path of pages) {
  for (const theme of ["light", "dark"]) {
    for (const v of views) {
      const context = await browser.newContext({ viewport: { width: v.width, height: v.height }, deviceScaleFactor: scale, reducedMotion: "reduce", colorScheme: theme });
      await context.addInitScript((t) => localStorage.setItem("ui-theme", t), theme);
      const page = await context.newPage();
      await page.goto(base + path, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      const slug = path === "/" ? "home" : path.replace(/^\/|\/$/g, "").replace(/\//g, "_");
      await page.screenshot({ path: join(out, `${slug}-${theme}-${v.name}.png`), fullPage: true });
      await context.close();
    }
  }
}
await browser.close();
server.close();
console.log(`✓ screenshots in ${out}/`);
