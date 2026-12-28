// Builds the CV PDF from cv/index.html.
// Run from the repository root: node cv/build.mjs [output.pdf]
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import { copyFileSync } from "node:fs";

const { chromium } = createRequire(import.meta.url)("playwright");
const here = path.dirname(fileURLToPath(import.meta.url));
const out = process.argv[2] ?? path.join(here, "..", "Ehtisham_Rehman_Security_CV.pdf");

const browser = await chromium.launch({ args: ["--allow-file-access-from-files"] });
const page = await browser.newPage();
await page.goto(pathToFileURL(path.join(here, "index.html")).href);
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true, tagged: true });
await browser.close();

// Links shared earlier use the old file name, so keep it on the same CV.
if (!process.argv[2]) copyFileSync(out, path.join(here, "..", "Ehtisham_Ur_Rehman_Resume.pdf"));
