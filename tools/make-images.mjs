// Regenerates the Open Graph share images and the larger icons, in the dtptech.studio visual language
// (paper and ink, Newsreader and Schibsted Grotesk). Needs Playwright + Chromium and ImageMagick.
// Run: node tools/make-images.mjs   (writes into static/)
import { execFileSync } from "node:child_process";
import { readFileSync, mkdirSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { launch } from "./browser.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "static");
const data = (rel, type) => `data:${type};base64,${readFileSync(join(root, rel)).toString("base64")}`;
const fonts = `
@font-face{font-family:S;src:url(${data("src/fonts/newsreader.woff2", "font/woff2")})}
@font-face{font-family:S;font-style:italic;src:url(${data("src/fonts/newsreader-italic.woff2", "font/woff2")})}
@font-face{font-family:I;src:url(${data("src/fonts/schibsted-grotesk.woff2", "font/woff2")});font-weight:100 900}
@font-face{font-family:M;src:url(${data("src/fonts/ibm-plex-mono-400.woff2", "font/woff2")})}`;

// One share image per page. Keep titles short: they are read at thumbnail size.
const pages = {
  home: { kicker: "About", title: "Nikos <em>Oikonomou</em>", line: "VP of Engineering and software engineer. Running DTP Tech, an independent game studio." },
  articles: { kicker: "Writing", title: "Articles by <em>Nikos Oikonomou</em>", line: "Backend engineering with Node.js and NestJS." },
  projects: { kicker: "Projects", title: "Things I <em>build.</em>", line: "The DTP Tech game studio and side projects." },
};

const og = ({ kicker, title, line }) => `<html><head><style>${fonts}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#f2eee6;color:#1b1a17;display:grid;grid-template-columns:1fr 400px;font-family:I}
.l{padding:64px 56px 60px 72px;display:flex;flex-direction:column;justify-content:space-between}
.k{font:400 22px M;color:#5c5851;letter-spacing:.02em}
h1{font:400 88px/.98 S;letter-spacing:-2px}
h1 em{color:#5c5851}
p{font-size:26px;line-height:1.35;color:#1b1a17;max-width:640px}
.f{display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid rgb(27 26 23 / .14);padding-top:20px;font:400 20px M;color:#5c5851}
.r{background:url(${data("src/images/me.jpeg", "image/jpeg")}) 50% 35%/cover;filter:saturate(.85)}
</style></head><body>
<div class="l"><div class="k">${kicker}</div><div><h1>${title}</h1><p style="margin-top:28px">${line}</p></div>
<div class="f"><span>nikooiko.com</span><span>Greece</span></div></div>
<div class="r"></div></body></html>`;

mkdirSync(join(out, "og"), { recursive: true });
const browser = await launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
await page.setViewportSize({ width: 1200, height: 630 });
for (const [name, p] of Object.entries(pages)) {
  await page.setContent(og(p), { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const png = join(out, "og", `${name}.png`);
  await page.screenshot({ path: png });
  execFileSync("convert", [png, "-strip", "-quality", "86", join(out, "og", `${name}.jpg`)]);
  rmSync(png);
}
await browser.close();

// Icons: Nikos's original 16x16 pixel "N" (static/favicon.ico, kept as is), scaled up with
// nearest-neighbour so the larger sizes keep the same pixels. The Apple touch icon gets a white
// background because iOS fills transparency with black.
const im = (...a) => execFileSync("convert", a);
const ico = `${join(out, "favicon.ico")}[0]`;
im(ico, "-filter", "point", "-resize", "512x512", join(out, "icon-512.png"));
im(ico, "-filter", "point", "-resize", "192x192", join(out, "icon-192.png"));
im(ico, "-filter", "point", "-resize", "176x176", "-background", "white", "-gravity", "center", "-extent", "180x180", "-flatten", join(out, "apple-touch-icon.png"));
console.log("Wrote static/og/*.jpg, icon-192.png, icon-512.png, apple-touch-icon.png (from static/favicon.ico)");
