#!/usr/bin/env node
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright-core";

const SIZES = { wide: [1600, 900], square: [1080, 1080] };
const IMAGE_TYPES = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
};

function check(data) {
  const problems = [];
  for (const key of ["title", "valueLabel", "changeLabel", "source", "asOf"]) {
    if (typeof data[key] !== "string" || !data[key].trim()) problems.push(`"${key}" is missing`);
  }
  if (!Array.isArray(data.items) || data.items.length < 1 || data.items.length > 5) {
    problems.push('"items" needs 1 to 5 entries');
  } else {
    data.items.forEach((item, index) => {
      const row = `item ${index + 1}`;
      if (typeof item.name !== "string" || !item.name.trim()) problems.push(`${row} has no name`);
      if (typeof item.value !== "string" || !item.value.trim()) problems.push(`${row} has no value (use text, such as "0.015 BTC")`);
      if (!Number.isFinite(item.change)) problems.push(`${row} needs a number for change`);
    });
  }
  return problems;
}

function inlineImage(path, folder) {
  if (!path) return undefined;
  const type = IMAGE_TYPES[extname(path).toLowerCase()];
  if (!type) throw new Error(`Unsupported image type: ${path}`);
  return `data:${type};base64,${readFileSync(resolve(folder, path)).toString("base64")}`;
}

async function openBrowser() {
  for (const channel of ["msedge", "chrome"]) {
    try {
      return await chromium.launch({ channel });
    } catch {
      continue;
    }
  }
  throw new Error("Microsoft Edge or Google Chrome is required.");
}

async function main() {
  const [input, output = "out"] = process.argv.slice(2);
  if (!input) throw new Error("Usage: node scripts/render.mjs <data.json> [output folder]");
  const data = JSON.parse(readFileSync(input, "utf8"));
  const problems = check(data);
  if (problems.length) throw new Error(`Fix ${input}:\n- ${problems.join("\n- ")}`);

  const folder = dirname(resolve(input));
  data.logo = inlineImage(data.logo, folder);
  for (const item of data.items) item.image = inlineImage(item.image, folder);

  const template = join(dirname(fileURLToPath(import.meta.url)), "..", "template.html");
  const json = JSON.stringify(data).replaceAll("<", "\\u003c");
  const page = readFileSync(template, "utf8").replace("__DATA__", () => json);
  mkdirSync(output, { recursive: true });
  const html = resolve(output, "card.html");
  writeFileSync(html, page);
  console.log(html);

  const browser = await openBrowser();
  try {
    for (const [name, [width, height]] of Object.entries(SIZES)) {
      const view = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
      await view.goto(pathToFileURL(html).href);
      await view.evaluate(() => document.fonts.ready);
      const file = resolve(output, `${name}.png`);
      await view.screenshot({ path: file });
      console.log(file);
    }
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
