import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const entries = [
  "index.html", "home-3d.html", "about.html", "documentation.html", "research.html", "contact.html", "lumos-lab.html", "unified.html", "heat.html", "air.html", "soil.html", "water.html", "workspace-shell.html",
  "404.html", "manifest.webmanifest", "service-worker.js", "robots.txt", ".nojekyll",
  "release.json", "LICENSE", "CITATION.cff", "README.md", "MODEL_SPECIFICATION.md",
  "assets", "css", "js", "docs", "data"
];
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
for (const entry of entries) {
  const source = path.join(root, entry);
  if (!existsSync(source)) throw new Error(`Missing deployment entry: ${entry}`);
  // Keep full creator details on About, without repeating them in every footer.
  if (entry.endsWith(".html")) {
    const html = await readFile(source, "utf8");
    const page = html.replace(/<footer\b[^>]*>[\s\S]*?<\/footer>/g, footer =>
      footer.replace(/<span>Full creation including ideation, website, code, and interface by Hudson Dong,[^<]*<\/span>/g, "")
    );
    await writeFile(path.join(dist, entry), page);
    continue;
  }
  await cp(source, path.join(dist, entry), { recursive: true });
}
console.log(`Built static GitHub Pages artifact at ${dist}`);
