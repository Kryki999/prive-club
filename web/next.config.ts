import type { NextConfig } from "next";
import { OLD_REDIRECTS } from "./src/data/redirects";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // dymek „N” w rogu przy npm run dev zasłaniał ikonę telefonu w dolnym pasku
  devIndicators: false,
  // końcowy ukośnik obsługuje proxy.ts — dzięki temu stare adresy WordPressa („/zabieg/”) przekierowują się jednym krokiem
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      // wersja z www → bez www (jeden adres strony dla Google)
      { source: "/:path*", has: [{ type: "host", value: "www.prive-club.pl" }], destination: "https://prive-club.pl/:path*", permanent: true },
      ...OLD_REDIRECTS,
    ];
  },
  experimental: {
    // Dysk podręczny Turbopacka (domyślnie włączony w Next 16) trzymał stare wersje plików po ich podmianie
    // i po dodaniu nowych podstron — stąd błędy typu „Cannot read properties of undefined”. Wyłączony w trybie dev.
    turbopackFileSystemCacheForDev: false,
  },
};

export default nextConfig;
