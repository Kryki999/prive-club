import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo";

/* Na prive-club.pl Google może czytać wszystko poza API formularza.
   Podgląd na Vercelu i localhost są dodatkowo ukryte nagłówkiem X-Robots-Tag (proxy.ts). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}
