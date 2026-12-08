import type { Metadata } from "next";

/* Jeden adres strony dla Google: adresy kanoniczne, mapa strony, dane strukturalne. */
export const SITE = "https://prive-club.pl";
export const SITE_NAME = "Privé Beauty & Hair";

/* Obrazek do udostępniania linku (Facebook, Messenger, WhatsApp): 1200×630, generowany skryptem do /public/media/og/. */
export function ogImage(path: string) {
  return `/media/og/${path === "/" ? "home" : path.slice(1).replace(/\//g, "--")}.jpg`;
}

/* Metadane podstrony: tytuł, opis, adres kanoniczny i podgląd linku.
   Ukrywanie przed Google nie jest tu ustawiane: robi to proxy.ts nagłówkiem X-Robots-Tag
   na każdym adresie innym niż prive-club.pl (podgląd na Vercelu, localhost). */
export function pageMeta(path: string, m: { title: string; description: string }): Metadata {
  const img = { url: ogImage(path), width: 1200, height: 630, alt: m.title.split(" | ")[0] };
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "pl_PL", siteName: SITE_NAME, url: path, title: m.title, description: m.description, images: [img] },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: [img.url] },
  };
}
