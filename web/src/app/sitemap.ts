import type { MetadataRoute } from "next";
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { SITE } from "@/lib/seo";
import { PROMOS } from "@/data/promos";

/* Mapa strony dla Google: każda podstrona z folderu src/app (pliki page.tsx), budowana przy wdrożeniu.
   Nowa podstrona trafia tu sama, bez ręcznego dopisywania. Pomijamy panel bonów i niegotowe /vouchery. */
const HIDDEN = new Set(["api", "panel", "vouchery"]);
function routes(dir: string, base = ""): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name.startsWith("[") || name.startsWith("_") || (!base && HIDDEN.has(name))) continue;
      out.push(...routes(full, `${base}/${name}`));
    } else if (name === "page.tsx") {
      out.push(base || "/");
    }
  }
  return out;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...routes(join(process.cwd(), "src/app")), ...PROMOS.map((p) => `/promocje/${p.slug}`)];
  return paths.sort().map((p) => ({ url: SITE + (p === "/" ? "" : p) }));
}
