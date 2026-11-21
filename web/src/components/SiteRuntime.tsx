"use client";
/* Uruchamia zachowania strony (scroll, wideo, karuzele, lightbox) i mapę problemów po hydracji.
   Moduły ładowane dynamicznie — działają wyłącznie w przeglądarce. */
import { useEffect } from "react";

export function SiteRuntime() {
  useEffect(() => {
    let cancelled = false;
    Promise.all([import("@/lib/kit"), import("@/lib/bodymap-engine")]).then(([kit, map]) => {
      if (cancelled) return;
      kit.initKit();
      map.initBodyMaps();
    });
    return () => {
      cancelled = true;
    };
  }, []);
  return null;
}
