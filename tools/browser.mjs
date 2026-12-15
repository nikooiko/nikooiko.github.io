import { createRequire } from "node:module";
import { existsSync } from "node:fs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

// In CI the browser comes from `npx playwright install`. In Claude cloud sessions a matching
// Chromium is preinstalled at /opt/pw-browsers/chromium.
export function launch() {
  const opts = {};
  if (process.env.CHROMIUM_PATH) opts.executablePath = process.env.CHROMIUM_PATH;
  return chromium.launch(opts);
}
export { existsSync };
