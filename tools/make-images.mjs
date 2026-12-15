// Regenerates the Open Graph share images and the larger icons, in the dtptech.studio visual language
// (paper and ink, Newsreader and Schibsted Grotesk). Needs Playwright + Chromium and ImageMagick.
// Run: node tools/make-images.mjs   (writes into static/)
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { createHash } from "node:crypto";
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
  home: { kicker: "About", title: "Nikos <em>Oikonomou</em>", line: "VP of Engineering and software engineer. Founder of DTP Tech, an independent game studio." },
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
// A content hash per share image, so a changed image gets a new URL and social sites fetch it again
// (src/components/Seo.tsx appends it as ?v=; tools/check.mjs verifies it).
const versions = Object.fromEntries(
  Object.keys(pages).map((name) => [`/og/${name}.jpg`, createHash("sha256").update(readFileSync(join(out, "og", `${name}.jpg`))).digest("hex").slice(0, 10)]),
);
writeFileSync(join(root, "src/data/og-versions.json"), JSON.stringify(versions, null, 2) + "\n");

// Icons: the mark ("Cut", docs/design.md), drawn by tools/make-logo.py. Chromium rasterises each
// size from the SVG, the same way a browser draws the favicon.
const icon = async (svgRel, size, file) => {
  await page.setViewportSize({ width: size, height: size });
  const svg = Buffer.from(readFileSync(join(root, svgRel))).toString("base64");
  await page.setContent(`<style>*{margin:0}img{display:block}</style><img width=${size} height=${size} src="data:image/svg+xml;base64,${svg}">`, { waitUntil: "load" });
  await page.screenshot({ path: file, omitBackground: true });
};
const tmp = join(out, ".ico");
mkdirSync(tmp, { recursive: true });
for (const size of [16, 32, 48]) await icon("static/favicon.svg", size, join(tmp, `${size}.png`));
await icon("docs/brand/mark.svg", 512, join(out, "icon-512.png"));
await icon("docs/brand/mark.svg", 192, join(out, "icon-192.png"));
await icon("docs/brand/mark.svg", 180, join(out, "apple-touch-icon.png"));
await icon("docs/brand/mark-maskable.svg", 512, join(out, "icon-maskable-512.png"));
// Avatars for GitHub and social profiles (in docs/brand, not deployed).
await icon("docs/brand/mark.svg", 1024, join(root, "docs/brand/avatar-dark.png"));
await icon("docs/brand/mark-light.svg", 1024, join(root, "docs/brand/avatar-light.png"));
await browser.close();
execFileSync("convert", [16, 32, 48].map((s) => join(tmp, `${s}.png`)).concat(join(out, "favicon.ico")));
rmSync(tmp, { recursive: true });
console.log("Wrote static/og/*.jpg, favicon.ico, icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png, docs/brand/avatar-*.png");
