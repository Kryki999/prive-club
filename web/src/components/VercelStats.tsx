"use client";
/* Vercel Web Analytics: zbiorcze statystyki odwiedzin bez plików cookies. Panel bonów (/panel) pomijamy, bo adresy zawierają kody bonów.
   Z adresu usuwamy identyfikatory kliknięć reklam (gclid, fbclid itp.), zostają tylko utm_*.
   Licznik wejść z Google Ads: gdy adres ma gclid/gbraid/wbraid albo gad_* (niektóre przeglądarki usuwają gclid), dokładamy jedną odsłonę umownej strony AD_PATH. W Vercelu widać ją na liście
   stron; liczba odsłon = ile kliknięć reklamy otworzyło stronę. Sam identyfikator kliknięcia nigdzie nie jest wysyłany. */
import { Analytics } from "@vercel/analytics/next";
import { pageview } from "@vercel/analytics";

const AD_PATH = "/licznik-wejscie-z-google-ads";
/* sprawdzane raz, przy otwarciu strony; odświeżenie i „wstecz” to nie jest nowe kliknięcie reklamy */
let fromAd = false;
if (typeof window !== "undefined") {
  const q = new URLSearchParams(location.search);
  const nav = performance.getEntriesByType?.("navigation")[0] as PerformanceNavigationTiming | undefined;
  fromAd = ["gclid", "gbraid", "wbraid", "gad_source", "gad_campaignid"].some((k) => q.has(k)) && nav?.type !== "reload" && nav?.type !== "back_forward";
}

export function VercelStats() {
  return (
    <Analytics
      beforeSend={(e) => {
        const u = new URL(e.url);
        if (u.pathname.startsWith("/panel")) return null;
        [...u.searchParams.keys()].forEach((k) => { if (!k.startsWith("utm_")) u.searchParams.delete(k); });
        // dopiero po zwykłej odsłonie, żeby to ona zachowała informację, skąd ktoś przyszedł
        if (fromAd) { fromAd = false; queueMicrotask(() => pageview({ route: AD_PATH, path: AD_PATH })); }
        return { ...e, url: u.toString() };
      }}
    />
  );
}
