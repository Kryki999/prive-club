"use client";
/* Uruchamia zachowania strony (scroll, wideo, karuzele, lightbox) i mapę problemów po hydracji.
   Moduły ładowane dynamicznie — działają wyłącznie w przeglądarce. */
import { useEffect } from "react";
import { initFitText } from "@/lib/fit-text";

export function SiteRuntime() {
  useEffect(() => {
    let cancelled = false;
    initFitText();
    Promise.all([import("@/lib/kit"), import("@/lib/bodymap-engine")]).then(([kit, map]) => {
      if (cancelled) return;
      kit.initKit();
      map.initBodyMaps();
      // panel diagnostyczny wydajności — tylko z ?perf w adresie (nic nie kosztuje na zwykłej stronie)
      if (new URLSearchParams(location.search).has("perf")) import("@/lib/perf-debug").then((m) => !cancelled && m.initPerfDebug());
    });
    return () => {
      cancelled = true;
    };
  }, []);
  return null;
}
