// Builds the site into dist/. No dependencies.
import { createHash } from "node:crypto";
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import * as pages from "./src/pages.mjs";
import { drawings } from "./src/drawings.mjs";

const here = new URL("./", import.meta.url);
const read = (path) => readFileSync(new URL(path, here), "utf8");
const out = (path) => new URL(`dist/${path}`, here);

rmSync(out(""), { recursive: true, force: true });
mkdirSync(out("img"), { recursive: true });
cpSync(new URL("public/", here), out(""), { recursive: true });

// Images get a hash in their name, so browsers can keep them forever.
const images = {};
for (const file of readdirSync(new URL("src/img/", here))) {
  if (file.startsWith(".")) continue;
  const data = readFileSync(new URL(`src/img/${file}`, here));
  const hash = createHash("sha256").update(data).digest("hex").slice(0, 8);
  images[file] = `/img/${file.replace(/\.(\w+)$/, `.${hash}.$1`)}`;
  writeFileSync(out(images[file].slice(1)), data);
}

const css = read("src/style.css")
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\s+/g, " ")
  .replace(/ ?([{};,]) ?/g, "$1")
  .replace(/;}/g, "}")
  .trim();
const js = read("src/script.js").replace(/^\s*\/\/.*$/gm, "").replace(/\n\s*/g, "\n").trim();

// Drawings go straight into the CSS, but only on pages that use them.
const inlineDrawings = (text, page) =>
  text.replace(/url\("([\w-]+)\.svg"\)/g, (_, name) =>
    name.startsWith("scene") && page !== "garage"
      ? "none"
      : `url("data:image/svg+xml,${drawings[name].replace(/"/g, "'").replace(/#/g, "%23").replace(/</g, "%3c").replace(/>/g, "%3e")}")`,
  );

const updated = new Date().toLocaleDateString("en-CA", { dateStyle: "long", timeZone: "America/Toronto" });

for (const [name, page] of Object.entries(pages.all)) {
  const html = pages.layout(name, page, { css: inlineDrawings(css, name), js, updated })
    .replace(/\{\{img:([\w.-]+)\}\}/g, (_, file) => {
      if (!images[file]) throw new Error(`Missing image: ${file}`);
      return images[file];
    })
    .replace(/\n\s+/g, "\n");
  writeFileSync(out(`${name}.html`), html);
  console.log(`${name}.html  ${(html.length / 1024).toFixed(1)} KB`);
}
