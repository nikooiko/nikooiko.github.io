// Tiny static server for the built site (public/). Used by smoke and screenshot tools.
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync } from "node:fs";
import { join, extname, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const publicDir = join(dirname(fileURLToPath(import.meta.url)), "..", "public");

const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript",
  ".json": "application/json", ".webp": "image/webp", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".png": "image/png", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".avif": "image/avif",
  ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain", ".pdf": "application/pdf",
  ".webmanifest": "application/manifest+json",
};

export function serve() {
  if (!existsSync(publicDir)) throw new Error("public/ is missing: run `npm run build` first");
  const server = createServer((req, res) => {
    let p = join(publicDir, decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
    let status = 200;
    if (!existsSync(p)) { p = join(publicDir, "404.html"); status = 404; }
    res.writeHead(status, { "content-type": types[extname(p)] || "application/octet-stream" });
    res.end(readFileSync(p));
  }).listen(0);
  return { server, base: `http://localhost:${server.address().port}` };
}

// Pages every tool covers: everything in the sitemap, plus a missing page to exercise the 404.
export function pagesFromSitemap() {
  const xml = readFileSync(join(publicDir, "sitemap-0.xml"), "utf8");
  const paths = [...xml.matchAll(/<loc>https?:\/\/[^/<]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
  return [...new Set(paths)].sort();
}
export const pages = existsSync(publicDir) ? [...pagesFromSitemap(), "/this-page-does-not-exist/"] : [];
