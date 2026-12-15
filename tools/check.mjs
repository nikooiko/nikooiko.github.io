import { createHash } from "node:crypto";
// Static checks on the built site (public/). No browser needed: `npm run check`.
// Fails (exit 1) on anything that should never reach production.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pub = join(root, "public");
const errors = [];
const fail = (file, msg) => errors.push(`${file}: ${msg}`);

if (!existsSync(pub)) {
  console.error("public/ is missing: run `npm run build` first");
  process.exit(1);
}

const walk = (dir) => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(pub);
const htmlFiles = files.filter((f) => f.endsWith(".html") && !/^(dev-404-page|_gatsby)/.test(relative(pub, f)));

// Text an agent is responsible for: everything except non-JSON-LD scripts, styles and third-party
// content (Medium article text, marked data-external-content), which is shown verbatim.
const ownText = (html) =>
  html
    .replace(/<script(?![^>]*application\/ld\+json)[\s\S]*?<\/script>/g, "")
    .replace(/<style[\s\S]*?<\/style>/g, "")
    .replace(/<(article|section|div)\b[^>]*data-external-content[^>]*>[\s\S]*?<\/\1>/g, "");
const isFile = (f) => existsSync(f) && statSync(f).isFile();

const SITE = "https://nikooiko.com";
const seen = { title: new Map(), desc: new Map() };
const canonicals = new Set();
const metaContent = (head, key) =>
  (head.match(new RegExp(`<meta (?:name|property)="${key}" content="([^"]*)"`)) || [])[1];

for (const file of htmlFiles) {
  const rel = relative(pub, file);
  const html = readFileSync(file, "utf8");
  const head = (html.match(/<head>([\s\S]*?)<\/head>/) || [])[1] || "";

  // Metadata every page needs.
  if (!/<html[^>]*\slang="en"/.test(html)) fail(rel, "missing <html lang=\"en\">");
  if (!/<title[^>]*>[^<]{10,}<\/title>/.test(head)) fail(rel, "missing or too short <title>");
  const desc = (head.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  if (!rel.startsWith("404") && (!desc || desc.length < 50 || desc.length > 170)) fail(rel, `meta description should be 50 to 170 characters (is ${desc?.length ?? 0})`);

  // SEO: every indexable page has a canonical URL, share metadata and an image that exists.
  const is404 = /^404/.test(rel);
  const urlPath = "/" + rel.replace(/index\.html$/, "").replace(/\\/g, "/");
  if (is404) {
    if (!/<meta name="robots" content="noindex"/.test(head)) fail(rel, "404 page must be noindex");
  } else {
    const canonical = (head.match(/<link rel="canonical" href="([^"]*)"/) || [])[1];
    if (canonical !== SITE + urlPath) fail(rel, `canonical should be ${SITE + urlPath} (is ${canonical})`);
    for (const key of ["og:title", "og:description", "og:url", "og:image", "og:image:alt", "twitter:card", "twitter:image"]) {
      if (!metaContent(head, key)) fail(rel, `missing ${key}`);
    }
    const ogImage = metaContent(head, "og:image");
    const [ogPath, ogQuery] = (ogImage || "").split("?");
    if (ogImage && (!ogPath.startsWith(SITE + "/") || !isFile(join(pub, ogPath.slice(SITE.length))))) fail(rel, `og:image must be a file on ${SITE}: ${ogImage}`);
    // The ?v= hash must match the image, or social sites keep showing a stale one.
    else if (ogImage) {
      const hash = createHash("sha256").update(readFileSync(join(pub, ogPath.slice(SITE.length)))).digest("hex").slice(0, 10);
      if (ogQuery !== `v=${hash}`) fail(rel, `og:image must end in ?v=${hash} (run node tools/make-images.mjs): ${ogImage}`);
    }
    if (metaContent(head, "og:url") !== SITE + urlPath) fail(rel, "og:url does not match the canonical URL");
    const title = (head.match(/<title[^>]*>([^<]*)<\/title>/) || [])[1];
    for (const [kind, value] of [["title", title], ["desc", desc]]) {
      if (value && seen[kind].has(value)) fail(rel, `same ${kind} as ${seen[kind].get(value)}`);
      seen[kind].set(value, rel);
    }
  }

  // Writing rules (AGENTS.md): no em dashes in anything a visitor reads, metadata included.
  if (/—|&mdash;|&#8212;|&#x2014;/i.test(ownText(html))) fail(rel, "contains an em dash (—)");

  // Dates and numbers: "N+ years" is computed from the first role's start date (src/lib/career.ts)
  // and must still be right today, so a stale build fails here.
  for (const m of html.matchAll(
    /data-career-start="(\d{4}-\d{2}-\d{2})"[^>]*>(\d+)\+ years/g,
  )) {
    const start = new Date(m[1] + "T00:00:00Z"),
      now = new Date();
    let years = now.getUTCFullYear() - start.getUTCFullYear();
    const anniversary = new Date(start);
    anniversary.setUTCFullYear(now.getUTCFullYear());
    if (now < anniversary) years -= 1;
    if (Number(m[2]) !== years)
      fail(rel, `says ${m[2]}+ years, but ${m[1]} is ${years} years ago`);
  }
  if (
    /\d+\+ years/.test(
      ownText(html).replace(/data-career-start="[^"]*"[^>]*>\d+\+ years/g, ""),
    )
  )
    fail(
      rel,
      '"N+ years" typed by hand: compute it from the experience dates (src/lib/career.ts)',
    );

  // Privacy: no trackers, analytics or third-party embeds.
  if (/googletagmanager|google-analytics|gtag\(|fbq\(|hotjar|plausible|clarity\.ms|segment\.com/i.test(html)) fail(rel, "contains tracking code");

  // Images need alt text.
  for (const tag of html.match(/<img\b[^>]*>/g) || []) {
    if (!/\salt="/.test(tag)) fail(rel, `image without alt: ${tag.slice(0, 80)}`);
    const src = (tag.match(/\ssrc="(\/[^"]+)"/) || [])[1];
    if (src && !src.startsWith("//") && !isFile(join(pub, decodeURIComponent(src.split("?")[0])))) fail(rel, `image file missing: ${src}`);
  }

  // External links opened in a new tab must not leak window.opener.
  for (const tag of html.match(/<a\b[^>]*target="_blank"[^>]*>/g) || []) if (!/rel="[^"]*noopener/.test(tag)) fail(rel, `target=_blank without rel=noopener: ${tag.slice(0, 100)}`);

  // Internal links must resolve to a built file.
  for (const m of html.matchAll(/\shref="(\/[^"#?]*)/g)) {
    const p = m[1];
    if (p.startsWith("//")) continue;
    let f = join(pub, decodeURIComponent(p));
    if (p.endsWith("/")) f = join(f, "index.html");
    if (!isFile(f) && !isFile(f + ".html") && !isFile(join(f, "index.html"))) fail(rel, `broken internal link: ${p}`);
  }

  // Structured data must parse.
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    let data;
    try { data = JSON.parse(m[1]); } catch (e) { fail(rel, `invalid JSON-LD: ${e.message}`); continue; }
    // Every link in structured data is an absolute https URL (no inlined data: URIs, no relative paths),
    // and every {"@id": ...} reference points to a node defined in the same graph.
    const defined = new Set(), refs = [];
    const walk = (node, key) => {
      if (Array.isArray(node)) return node.forEach((n) => walk(n, key));
      if (typeof node === "string") {
        if (["url", "image", "logo", "sameAs"].includes(key) && !node.startsWith("https://")) fail(rel, `JSON-LD ${key} is not an https URL: ${node.slice(0, 60)}`);
        return;
      }
      if (!node || typeof node !== "object") return;
      const keys = Object.keys(node);
      if (node["@id"] && keys.length === 1) refs.push(node["@id"]);
      else if (node["@id"]) defined.add(node["@id"]);
      for (const k of keys) if (k !== "@id") walk(node[k], k);
    };
    walk(data);
    for (const id of refs) if (!defined.has(id)) fail(rel, `JSON-LD references ${id} but does not define it`);
  }
  if (!is404) canonicals.add(SITE + urlPath);
}

if (!existsSync(join(pub, "sitemap-index.xml"))) fail("public", "missing sitemap-index.xml");
else {
  const sitemap = readFileSync(join(pub, "sitemap-0.xml"), "utf8");
  // The sitemap lists exactly the indexable pages, with the same URLs as their canonicals.
  const locs = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
  for (const u of locs) if (!canonicals.has(u)) fail("sitemap-0.xml", `lists ${u}, which is not an indexable page`);
  for (const u of canonicals) if (!locs.has(u)) fail("sitemap-0.xml", `missing ${u}`);
}
if (!isFile(join(pub, "robots.txt")) || !/Sitemap: https:\/\/nikooiko\.com\/sitemap-index\.xml/.test(readFileSync(join(pub, "robots.txt"), "utf8"))) fail("public", "robots.txt missing or without the sitemap");
for (const f of ["favicon.ico", "favicon.svg", "icon-maskable-512.png", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "site.webmanifest"]) if (!isFile(join(pub, f))) fail("public", `missing ${f}`);
if (!existsSync(join(pub, "CNAME")) || readFileSync(join(pub, "CNAME"), "utf8").trim() !== "nikooiko.com") fail("public", "CNAME must be nikooiko.com");

// Keep the shipped bundle honest: flag any single asset over 600 KB (CV.pdf excluded).
for (const f of files) {
  const rel = relative(pub, f);
  if (rel === "CV.pdf" || rel.endsWith(".map")) continue;
  if (statSync(f).size > 600 * 1024) fail(rel, `asset is ${(statSync(f).size / 1024).toFixed(0)} KB (budget 600 KB)`);
}

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s):\n` + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}
console.log(`✓ ${htmlFiles.length} HTML files: metadata, writing rules, privacy, links, images, structured data`);
