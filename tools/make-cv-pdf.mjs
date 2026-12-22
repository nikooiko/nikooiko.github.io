// Prints the built /cv/ page to public/CV.pdf, so the PDF is always the page (one CV, one source).
// Runs after `npm run build` (CI and deploy); uses the site's print styles (global.css @media print).
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { serve, publicDir } from "./serve.mjs";
import { launch } from "./browser.mjs";

const { server, base } = serve();
const browser = await launch();
try {
  const page = await browser.newPage();
  await page.emulateMedia({ media: "print", colorScheme: "light" });
  const res = await page.goto(`${base}/cv/`, { waitUntil: "networkidle" });
  if (!res || res.status() !== 200) throw new Error(`/cv/ answered ${res?.status()}`);
  // Lazy images and webfonts must be in before printing.
  await page.evaluate(async () => {
    document.querySelectorAll("img[loading=lazy]").forEach((i) => (i.loading = "eager"));
    await Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => (i.onload = i.onerror = r)))));
    await document.fonts.ready;
  });
  const pdf = await page.pdf({ format: "A4", preferCSSPageSize: true, printBackground: false, tagged: true, outline: true });
  const text = pdf.toString("latin1");
  const pages = (text.match(/\/Type\s*\/Page[^s]/g) || []).length;
  if (pages < 1) throw new Error("CV.pdf has no pages");
  writeFileSync(join(publicDir, "CV.pdf"), pdf);
  console.log(`CV.pdf: ${pages} pages, ${Math.round(pdf.length / 1024)} KB`);
} finally {
  await browser.close();
  server.close();
}
