// Local preview at http://localhost:4321. Rebuilds when something in src/ or public/ changes.
// The visitor counter runs from memory here, so nothing touches the real one.
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { watch } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("./", import.meta.url));
const types = { ".html": "text/html; charset=utf-8", ".svg": "image/svg+xml", ".avif": "image/avif", ".webp": "image/webp", ".png": "image/png", ".json": "application/speculationrules+json", ".txt": "text/plain" };
const build = () => {
  try { execFileSync("node", ["build.mjs"], { cwd: root, stdio: "inherit" }); } catch {}
};
build();
let timer;
for (const dir of ["src", "public"]) watch(join(root, dir), { recursive: true }, () => { clearTimeout(timer); timer = setTimeout(build, 100); });

let count = 41;
createServer(async (request, response) => {
  const path = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  if (path === "/api/visitors") {
    if (request.method === "POST") count++;
    return response.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify({ count }));
  }
  const name = path === "/" ? "/index.html" : extname(path) ? path : `${path}.html`;
  try {
    const data = await readFile(join(root, "dist", normalize(name)));
    response.writeHead(200, { "Content-Type": types[extname(name)] ?? "application/octet-stream", "Speculation-Rules": '"/speculation.json"' }).end(data);
  } catch {
    response.writeHead(404, { "Content-Type": types[".html"] }).end(await readFile(join(root, "dist/404.html")));
  }
}).listen(4321, "127.0.0.1", () => console.log("http://localhost:4321"));
