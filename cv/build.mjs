// Builds the designed CV PDF from content.mjs and template.mjs.
// Run from the repository root: node cv/build.mjs [output.pdf]
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import { copyFileSync, rmSync, writeFileSync } from "node:fs";
import { html } from "./template.mjs";

const { chromium } = createRequire(import.meta.url)("playwright");
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "..");
const out = process.argv[2] ?? path.join(root, "Ehtisham_ur_Rehman_CV.pdf");

const file = path.join(here, ".cv.html"); // beside the fonts and photo, so relative paths work
writeFileSync(file, html);
const browser = await chromium.launch({ args: ["--allow-file-access-from-files"] });
const page = await browser.newPage();
await page.goto(pathToFileURL(file).href);
await page.evaluate(() => document.fonts.ready);
const over = await page.evaluate(() => [...document.querySelectorAll("main,aside")].map((el) => {
  const end = Math.max(...[...el.children].map((c) => c.getBoundingClientRect().bottom));
  return Math.round((el.getBoundingClientRect().bottom - end) / 3.7795); // mm left at the bottom
}));
console.log("Space left at the bottom, mm (page 1 main, side; page 2 main, side):", over.join(", "));
await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true, tagged: true });
await browser.close();
rmSync(file);
if (over.some((mm) => mm < 0)) throw new Error("The CV does not fit on its pages");

// Links shared earlier use the old file names, so keep them on the same CV.
if (!process.argv[2]) for (const old of ["Ehtisham_Rehman_CV.pdf", "Ehtisham_Rehman_Security_CV.pdf", "Ehtisham_Ur_Rehman_Resume.pdf"]) copyFileSync(out, path.join(root, old));
