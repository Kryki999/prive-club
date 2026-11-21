// Szuka plików w public/media, do których nie odwołuje się żaden plik w src/, i (z --delete) je usuwa.
// Użycie:  npm run media:prune            → tylko lista
//          npm run media:prune -- --delete → usunięcie
// Foldery ba/ i bodymap/ są pomijane — ich ścieżki składane są w kodzie dynamicznie.
import { readdirSync, readFileSync, statSync, unlinkSync } from "node:fs";
import { join, relative, sep } from "node:path";

const root = process.cwd();
const walk = (dir) => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

const src = walk(join(root, "src"))
  .filter((p) => /\.(tsx?|css|mjs|js)$/.test(p))
  .map((p) => readFileSync(p, "utf8"))
  .join("\n");

const skip = ["ba", "bodymap"];
const unused = walk(join(root, "public", "media")).filter((p) => {
  const rel = "/" + relative(join(root, "public"), p).split(sep).join("/");
  if (skip.some((d) => rel.startsWith(`/media/${d}/`))) return false;
  return !src.includes(rel);
});

const kb = unused.reduce((s, p) => s + statSync(p).size, 0) / 1024;
console.log(`Nieużywane pliki: ${unused.length} (${kb.toFixed(0)} KB)`);
unused.forEach((p) => console.log("  " + relative(root, p)));
if (process.argv.includes("--delete")) {
  unused.forEach((p) => unlinkSync(p));
  console.log("Usunięto.");
} else if (unused.length) {
  console.log("\nŻeby je usunąć: npm run media:prune -- --delete");
}
