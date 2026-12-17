/* Privé — bony podarunkowe: oferta w kreatorze (/vouchery).
   Ceny zabiegów z podstron (12.2026). Zestawy i motywy to PROPOZYCJA do zatwierdzenia przez salon (Anastazja / Dawid).
   Zestaw = suma cen zabiegów; salon może ustalić cenę zestawu niżej albo dodać gratis. */

export type GiftItem = { name: string; price: number };
export type GiftTreatment = GiftItem & { id: string; for: string };
export type GiftSet = { id: string; name: string; for: string; items: GiftItem[]; season?: string };
export type Theme = { id: string; name: string; bg: string; ink: string; sub: string; line: string; logo: "biale" | "czarne"; season?: boolean };

export const AMOUNTS = [200, 300, 500, 1000];
export const MIN_AMOUNT = 100;
export const MAX_AMOUNT = 5000;

export const TREATMENTS: GiftTreatment[] = [
  { id: "kobido", name: "Masaż Kobido", price: 280, for: "Japoński masaż liftingujący twarzy" },
  { id: "masaz", name: "Masaż twarzy z maską", price: 200, for: "30 minut relaksu i maska dobrana do skóry" },
  { id: "oczyszczanie", name: "Oczyszczanie manualne + PCA Skin", price: 350, for: "Czysta, świeża skóra" },
  { id: "biorepeel", name: "Peeling BioRePeel", price: 370, for: "Rozświetlenie bez złuszczania" },
  { id: "geneo", name: "Zabieg Geneo", price: 350, for: "Dotlenienie i blask" },
  { id: "oxy", name: "Oxybrazja twarzy", price: 220, for: "Nawilżenie i odświeżenie" },
  { id: "neolift", name: "NeoLift Fusion Therapy", price: 450, for: "Napięcie i owal twarzy" },
  { id: "lpg", name: "Endermologia LPG, 40 minut", price: 250, for: "Modelowanie sylwetki" },
  { id: "spa", name: "Rytuał SPA dla włosów", price: 250, for: "Peeling, maska i masaż skóry głowy" },
  { id: "analiza", name: "Konsultacja z analizą skóry 3D", price: 299, for: "Plan pielęgnacji od specjalistki" },
];

export const SETS: GiftSet[] = [
  { id: "dzien", name: "Dzień dla siebie", for: "Na urodziny i bez okazji", items: [{ name: "Peeling BioRePeel", price: 370 }, { name: "Masaż twarzy z maską", price: 200 }] },
  { id: "blask", name: "Blask przed wyjściem", for: "Przed weselem, sylwestrem, ważnym dniem", items: [{ name: "Oczyszczanie manualne + PCA Skin", price: 350 }, { name: "Masaż Kobido", price: 280 }] },
  { id: "wlosy", name: "Rytuał dla włosów", for: "Dla zmęczonych, suchych włosów", items: [{ name: "Rytuał SPA dla włosów", price: 250 }, { name: "Strzyżenie i modelowanie", price: 160 }] },
  { id: "swieta", name: "Świąteczny rytuał", for: "Prezent pod choinkę", season: "Na święta", items: [{ name: "Zabieg Geneo", price: 350 }, { name: "Masaż Kobido", price: 280 }] },
];

export const setPrice = (s: GiftSet) => s.items.reduce((a, i) => a + i.price, 0);

export const THEMES: Theme[] = [
  { id: "noir", name: "Noir", bg: "#141012", ink: "#FFFFFF", sub: "rgba(255,255,255,.62)", line: "rgba(255,255,255,.18)", logo: "biale" },
  { id: "biel", name: "Biel", bg: "#FFFFFF", ink: "#1B1219", sub: "rgba(27,18,25,.58)", line: "rgba(27,18,25,.14)", logo: "czarne" },
  { id: "sliwka", name: "Śliwka", bg: "#751F5E", ink: "#FFFFFF", sub: "rgba(255,255,255,.7)", line: "rgba(255,255,255,.22)", logo: "biale" },
  { id: "puder", name: "Puder", bg: "#F5DBE9", ink: "#1B1219", sub: "rgba(27,18,25,.58)", line: "rgba(27,18,25,.14)", logo: "czarne" },
  { id: "nude", name: "Nude", bg: "#F1E6DC", ink: "#1B1219", sub: "rgba(27,18,25,.58)", line: "rgba(27,18,25,.14)", logo: "czarne" },
  { id: "swieta", name: "Święta", bg: "#1F2A22", ink: "#FFFFFF", sub: "rgba(255,255,255,.66)", line: "rgba(255,255,255,.2)", logo: "biale", season: true },
];

export const VALID_MONTHS = 12;
