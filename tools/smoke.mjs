// Browser checks on the built site (public/): accessibility (axe, WCAG 2.1 AA), no horizontal
// overflow, a one-row header, the stored theme applied, no cookies, no requests to other hosts, no console or script errors, in light and dark.
// Usage: npm run build && npm run smoke
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { serve, pages } from "./serve.mjs";
import { launch } from "./browser.mjs";

const require = createRequire(import.meta.url);
const axeSource = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");

const widths = [320, 390, 768, 1280];
const themes = ["light", "dark"];
const { server, base } = serve();
const browser = await launch();
const errors = [];

for (const path of pages) {
  for (const theme of themes) {
    for (const width of widths) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce", colorScheme: theme });
      await context.addInitScript((t) => localStorage.setItem("ui-theme", t), theme);
      const page = await context.newPage();
      const where = `${path} ${theme} @${width}px`;
      page.on("request", (r) => {
        const u = r.url();
        if (!u.startsWith(base) && !u.startsWith("data:") && !u.startsWith("blob:")) errors.push(`${where}: request to another host: ${u}`);
      });
      page.on("console", (m) => {
        // The 404 probe page is served with status 404 on purpose.
        // Failed resources are reported with their URL by the response handler below.
        if (m.type() === "error" && !/Failed to load resource/.test(m.text())) errors.push(`${where}: console error: ${m.text()}`);
      });
      page.on("response", (r) => {
        const probe = r.url().includes("this-page-does-not-exist");
        if (r.status() >= 400 && !probe) errors.push(`${where}: HTTP ${r.status()} for ${r.url()}`);
      });
      page.on("pageerror", (e) => errors.push(`${where}: script error: ${e.message}`));

      page.on("requestfailed", (r) => errors.push(`${where}: request failed: ${r.url()} (${r.failure()?.errorText})`));

      await page.goto(base + path, { waitUntil: "networkidle" });
      // Load lazy images too, then make sure every image actually decoded.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); }
        window.scrollTo(0, 0);
      });
      await page.waitForLoadState("networkidle");
      const broken = await page.evaluate(() =>
        [...document.images].filter((i) => i.loading !== "lazy" || i.getBoundingClientRect().height > 0).filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.currentSrc || i.src)
      );
      for (const b of broken) errors.push(`${where}: image did not load: ${b}`);

      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (overflow > 0) errors.push(`${where}: page is ${overflow}px wider than the screen`);

      // The stored theme is applied once React has hydrated (catches a page that stops hydrating).
      const dark = await page.evaluate(() => document.documentElement.classList.contains("dark"));
      if (dark !== (theme === "dark")) errors.push(`${where}: stored theme "${theme}" was not applied`);

      // The header stays on one row: mark, nav and theme button share a vertical centre.
      const rows = await page.evaluate(() =>
        [...(document.querySelector("header")?.children ?? [])]
          .map((el) => el.getBoundingClientRect())
          .filter((r) => r.width > 0 && r.height > 0)
          .map((r) => Math.round(r.top + r.height / 2))
      );
      if (rows.length && Math.max(...rows) - Math.min(...rows) > 6) errors.push(`${where}: header wraps onto more than one row`);

      if (width === 390 || width === 1280) {
        await page.addScriptTag({ content: axeSource });
        const violations = await page.evaluate(async () =>
          (await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"] })).violations.map(
            (v) => `${v.id} (${v.nodes.length}): ${v.help} [${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}]`
          )
        );
        for (const v of violations) errors.push(`${where}: a11y ${v}`);
      }

      const cookies = await context.cookies();
      if (cookies.length) errors.push(`${where}: sets cookies: ${cookies.map((c) => c.name).join(", ")}`);
      await context.close();
    }
  }
}

await browser.close();
server.close();

const unique = [...new Set(errors)];
if (unique.length) {
  console.error(`✗ ${unique.length} problem(s):\n` + unique.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}
console.log(`✓ ${pages.length} pages, ${themes.length} themes, ${widths.join("/")}px: no a11y violations, overflow, header wrap, cookies, outside requests or errors; theme applied`);
