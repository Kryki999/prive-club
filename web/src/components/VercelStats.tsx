"use client";
/* Vercel Web Analytics: zbiorcze statystyki odwiedzin bez plików cookies. Panel bonów (/panel) pomijamy, bo adresy zawierają kody bonów.
   Z adresu usuwamy identyfikatory kliknięć reklam (gclid, fbclid itp.), zostają tylko utm_*. */
import { Analytics } from "@vercel/analytics/next";

export function VercelStats() {
  return (
    <Analytics
      beforeSend={(e) => {
        const u = new URL(e.url);
        if (u.pathname.startsWith("/panel")) return null;
        [...u.searchParams.keys()].forEach((k) => { if (!k.startsWith("utm_")) u.searchParams.delete(k); });
        return { ...e, url: u.toString() };
      }}
    />
  );
}
