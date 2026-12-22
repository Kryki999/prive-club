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
  // Zdjęcia: Vercel liczy każde przerobienie (plik × szerokość × odnowienie po wygaśnięciu; w darmowym planie 5000 miesięcznie).
  // Domyślnie wygasały co 4 godziny i miały 16 szerokości, a prawie wszystkie nasze pliki mają najwyżej 1080 px.
  // Po podmianie zdjęcia daj plikowi nową nazwę, inaczej stara wersja może się pokazywać do 31 dni.
  images: {
    // 22.12.2026: limit darmowego planu przekroczony (5,7 tys. z 5 tys.), zdjęcia przestały się ładować. Pliki idą wprost z /public.
    // Po przejściu na Vercel Pro można usunąć tę linię.
    unoptimized: true,
    minimumCacheTTL: 2678400, // 31 dni
    deviceSizes: [640, 1080],
    imageSizes: [96, 384],
  },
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
