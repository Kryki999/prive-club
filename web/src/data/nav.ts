/* Nawigacja: działy z zabiegami (menu „Oferta”) i indeks wyszukiwarki zabiegów.
   Budowane z danych działów (kategorie.ts), więc nowy zabieg w dziale sam pojawia się w menu i w wyszukiwarce. */
import { LASER, AESTHETIC, CARE, MODELING, HAIRLOSS, HAIRSALON, MEN, type Category } from "./kategorie";

export type NavItem = { name: string; href: string; dept: string; tags: string };
export type NavDept = { name: string; short: string; href: string; group: "kosmetologia" | "wlosy"; items: NavItem[]; top: NavItem[] };

const D: [string, string, string, NavDept["group"], Category, string[]][] = [
  // nazwa, krótka nazwa, adres, grupa, dział, zabiegi pokazywane w menu (pozostałe są w wyszukiwarce i na stronie działu)
  ["Laseroterapia", "Laser", "/laseroterapia", "kosmetologia", LASER, ["Zamykanie naczynek", "Usuwanie przebarwień", "Depilacja laserowa SHR", "Fotoodmładzanie", "Trądzik i trądzik różowaty"]],
  ["Kosmetologia estetyczna", "Estetyczna", "/kosmetologia-estetyczna", "kosmetologia", AESTHETIC, []],
  ["Kosmetologia pielęgnacyjna i peelingi", "Pielęgnacyjna", "/kosmetologia-pielegnacyjna", "kosmetologia", CARE, ["Oczyszczanie manualne", "Oxybrazja", "Geneo", "BioRePeel", "PRX-T33"]],
  ["Modelowanie sylwetki", "Sylwetka", "/modelowanie-sylwetki", "kosmetologia", MODELING, []],
  ["Leczenie wypadających włosów", "Wypadanie włosów", "/leczenie-wypadajacych-wlosow", "wlosy", HAIRLOSS, ["Dr Cyj Hair Filler z LED", "Trychopigmentacja", "Mezoterapia igłowa", "Osocze i fibryna"]],
  ["Salon fryzjerski", "Fryzjer", "/fryzjer", "wlosy", HAIRSALON, ["Przedłużanie włosów", "Rekonstrukcja włosów", "Prostowanie keratynowe", "Koloryzacja", "Strzyżenie i modelowanie"]],
  ["Zabiegi dla panów", "Panowie", "/zabiegi-dla-panow", "wlosy", MEN, ["Strzyżenie męskie", "Depilacja laserowa", "Dr Cyj Hair Filler", "Laser na trądzik i naczynka", "Cavi Lipo DEX"]],
];

const own = (h: string) => h.startsWith("/") && !h.startsWith("//");

export const NAV: NavDept[] = D.map(([name, short, href, group, c, pick]) => {
  const items: NavItem[] = [];
  const seen = new Set<string>();
  const add = (n: string, h: string, tags: string[] = []) => {
    if (!own(h) || h === href || seen.has(h)) return;
    seen.add(h); items.push({ name: n, href: h, dept: name, tags: tags.join(" ") });
  };
  c.items.forEach((it) => add(it.name, it.href, [...it.tags, ...(it.goals ?? [])]));
  if (c.feature?.kind === "peels") c.feature.peels.forEach((p) => add(p.name, p.href, ["peeling", p.acids, ...p.goals]));
  const top = pick.length ? pick.map((n) => items.find((i) => i.name === n)).filter(Boolean) as NavItem[] : items.slice(0, 5);
  return { name, short, href, group, items, top };
});

/* wyszukiwarka: działy + wszystkie zabiegi bez powtórzeń */
export const SEARCH: NavItem[] = (() => {
  const out: NavItem[] = NAV.map((d) => ({ name: d.name, href: d.href, dept: "Dział", tags: d.items.map((i) => i.name).join(" ") }));
  const seen = new Set(out.map((o) => o.href));
  NAV.forEach((d) => d.items.forEach((i) => { if (!seen.has(i.href)) { seen.add(i.href); out.push(i); } }));
  return out;
})();
