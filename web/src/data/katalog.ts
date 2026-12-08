/** Katalog zabiegów: jedna lista wszystkich zabiegów salonu (stan starej strony prive-club.pl, 12.2026).
    Z katalogu korzystają: mapa problemów (sylwetka), strony działów i podstrony zabiegów.
    - `old`: adres podstrony na starej stronie (źródło treści),
    - `page`: adres nowej podstrony, gdy już istnieje (wtedy linki prowadzą tam, a nie na starą stronę),
    - `map`: kody zabiegu w mapie problemów (src/data/bodymap.ts → T). Warianty łączone (np. „Dermapen + osocze”) wskazują na zabieg główny.
    Fryzjer celowo nie ma kodów mapy: sylwetka jest dla zabiegów kosmetologicznych. */

export const OLD_SITE = "https://prive-club.pl";

export type CatKey = "laser" | "sylwetka" | "estetyczna" | "pielegnacja" | "peelingi" | "wlosy" | "fryzjer";

export const CATS: Record<CatKey, { name: string; href: string }> = {
  laser: { name: "Laseroterapia", href: "/laseroterapia" },
  sylwetka: { name: "Modelowanie sylwetki", href: "/modelowanie-sylwetki" },
  estetyczna: { name: "Kosmetologia estetyczna", href: "/kosmetologia-estetyczna" },
  pielegnacja: { name: "Kosmetologia pielęgnacyjna", href: "/kosmetologia-pielegnacyjna" },
  peelingi: { name: "Peelingi chemiczne", href: "/kosmetologia-pielegnacyjna" },
  wlosy: { name: "Leczenie wypadających włosów", href: "/leczenie-wypadajacych-wlosow" },
  fryzjer: { name: "Fryzjer", href: "/fryzjer" },
};

export type Entry = { name: string; cat: CatKey; old: string; page?: string; map?: string[]; note?: string };

export const KATALOG: Record<string, Entry> = {
  // Laseroterapia (5)
  "depilacja-laserowa": { name: "Depilacja laserowa SHR", cat: "laser", old: "/laseroterapia/depilacja-laserowa/", page: "/laseroterapia/depilacja-laserowa", map: ["shr"] },
  "usuwanie-przebarwien": { name: "Usuwanie przebarwień", cat: "laser", old: "/laseroterapia/usuwanie-przebarwien/", page: "/laseroterapia/usuwanie-przebarwien", map: ["elight"] },
  "zamykanie-naczynek": { name: "Laserowe zamykanie naczynek", cat: "laser", old: "/laseroterapia/laserowe-zamykanie-naczynek/", page: "/laseroterapia/zamykanie-naczynek", map: ["elightN", "elightR"] },
  "tradzik-laser": { name: "Trądzik i trądzik różowaty", cat: "laser", old: "/laseroterapia/laserowe-leczenie-tradziku-pospolitego-oraz-rozowatego/", page: "/laseroterapia/tradzik", map: ["elightT"] },
  "fotoodmladzanie": { name: "Fotoodmładzanie", cat: "laser", old: "/laseroterapia/fotoodmladzanie/", page: "/laseroterapia/fotoodmladzanie", map: ["efoto", "ssr"] },

  // Modelowanie sylwetki (5)
  "cavi-lipo": { name: "Endermologia Cavi Lipo DEX", cat: "sylwetka", old: "/modelowanie-sylwetki/endermologia-cavi-lipo-dex/", page: "/modelowanie-sylwetki/cavi-lipo-dex", map: ["cavi"] },
  "btl-x-wave": { name: "Fala uderzeniowa BTL X-Wave", cat: "sylwetka", old: "/modelowanie-sylwetki/fala-uderzeniowa/", page: "/modelowanie-sylwetki/fala-uderzeniowa", map: ["xwave"] },
  "storz-medical": { name: "Fala uderzeniowa Storz Medical", cat: "sylwetka", old: "/modelowanie-sylwetki/fala-uderzeniowa-storz-medical/", page: "/modelowanie-sylwetki/fala-uderzeniowa", map: ["storz"] },
  "lpg-alliance": { name: "Endermologia LPG Alliance", cat: "sylwetka", old: "/modelowanie-sylwetki/endermologia-lpg-alliance/", page: "/modelowanie-sylwetki/endermologia-lpg", map: ["lpg"] },
  "karboksyterapia-cialo": { name: "Karboksyterapia (ciało)", cat: "sylwetka", old: "/modelowanie-sylwetki/karboksyterapia/", page: "/modelowanie-sylwetki/karboksyterapia", map: ["karboC"], note: "Osobna podstrona ciała; Julie (twarz) w estetycznej" },

  // Kosmetologia estetyczna (12)
  "stymulatory": { name: "Stymulatory tkankowe", cat: "estetyczna", old: "/kosmetologia-estetyczna/stymulatory-tkankowe/", page: "/kosmetologia-estetyczna/stymulatory-tkankowe", map: ["stym"] },
  "fibryna": { name: "Fibryna bogatopłytkowa", cat: "estetyczna", old: "/kosmetologia-estetyczna/fibryna-bogatoplytkowa/", page: "/kosmetologia-estetyczna/osocze-i-fibryna", map: ["prf"] },
  "osocze": { name: "Osocze bogatopłytkowe", cat: "estetyczna", old: "/kosmetologia-estetyczna/osocze-bogatoplytkowe/", page: "/kosmetologia-estetyczna/osocze-i-fibryna", map: ["prp", "prpmik"] },
  "lipoliza": { name: "Lipoliza iniekcyjna", cat: "estetyczna", old: "/kosmetologia-estetyczna/lipoliza-iniekcyjna/", page: "/kosmetologia-estetyczna/lipoliza-iniekcyjna", map: ["lipo"] },
  "mezoterapia-iglowa": { name: "Mezoterapia igłowa", cat: "estetyczna", old: "/kosmetologia-estetyczna/mezoterapia-iglowa/", page: "/kosmetologia-estetyczna/mezoterapia-iglowa", map: ["mezo", "aqua"] },
  "mezoterapia-pod-oczy": { name: "Mezoterapia igłowa pod oczy", cat: "estetyczna", old: "/kosmetologia-estetyczna/mezoterapia-iglowa-pod-oczy/", page: "/kosmetologia-estetyczna/mezoterapia-pod-oczy", map: ["mezoOk"] },
  "vital-injector": { name: "Mezoterapia z Vital Injector", cat: "estetyczna", old: "/kosmetologia-estetyczna/mezoterapia-z-vital-injector/", page: "/kosmetologia-estetyczna/mezoterapia-iglowa", map: ["vital"] },
  "dermapen": { name: "Mezoterapia mikroigłowa Dermapen 4.0", cat: "estetyczna", old: "/kosmetologia-estetyczna/mezoterapia-mikroiglowa/", page: "/kosmetologia-estetyczna/dermapen", map: ["dp", "dpex", "dpprp"] },
  "rf-mikroiglowa": { name: "Radiofrekwencja mikroigłowa", cat: "estetyczna", old: "/kosmetologia-estetyczna/radiofrekwencja-mikroiglowa/", page: "/kosmetologia-estetyczna/radiofrekwencja-mikroiglowa", map: ["rfm", "rfmprp"] },
  "karboksyterapia": { name: "Karboksyterapia Julie", cat: "estetyczna", old: "/kosmetologia-estetyczna/karboksyterapia/", page: "/kosmetologia-estetyczna/karboksyterapia", map: ["karbo"] },
  "tropokolagen": { name: "Tropokolagen Guna", cat: "estetyczna", old: "/kosmetologia-estetyczna/tropokolagen-guna/", page: "/kosmetologia-estetyczna/tropokolagen-guna", map: ["guna"] },
  "scarink": { name: "Usuwanie blizn ScarINK", cat: "estetyczna", old: "/kosmetologia-estetyczna/usuwanie-blizn-scarink/", page: "/kosmetologia-estetyczna/usuwanie-blizn-scarink", map: ["scar"] },

  // Kosmetologia pielęgnacyjna (18)
  "oxybrazja": { name: "Oxybrazja", cat: "pielegnacja", old: "/kosmetologia-pielegnacyjna/oxybrazja/", page: "/kosmetologia-pielegnacyjna/oxybrazja", map: ["oxy"] },
  "peeling-kawitacyjny": { name: "Peeling kawitacyjny", cat: "pielegnacja", old: "/kosmetologia-pielegnacyjna/peeling-kawitacyjny/", page: "/kosmetologia-pielegnacyjna/peeling-kawitacyjny", map: ["kaw"] },
  "oczyszczanie-manualne": { name: "Oczyszczanie manualne", cat: "pielegnacja", old: "/kosmetologia-pielegnacyjna/oczyszczenie-manualne/", page: "/kosmetologia-pielegnacyjna/oczyszczanie-manualne", map: ["manual"] },
  "depilacja-woskiem": { name: "Depilacja woskiem", cat: "pielegnacja", old: "/kosmetologia-pielegnacyjna/depilacja-woskiem/", map: ["wosk"] },
  "kobido": { name: "Masaż Kobido", cat: "pielegnacja", old: "/kosmetologia-pielegnacyjna/masaz-kobido/", page: "/kosmetologia-pielegnacyjna/masaz-kobido", map: ["kobido"] },
  "masaz-twarzy": { name: "Masaż twarzy", cat: "pielegnacja", old: "/kosmetologia-pielegnacyjna/masaz-twarzy/", page: "/kosmetologia-pielegnacyjna/masaz-twarzy", map: ["masaz"] },
  "dottore-nmf": { name: "Dottore NMF Xpress", cat: "pielegnacja", old: "/kosmetologia-pielegnacyjna/nawilzenie-skory-dottore-nmf-xpress/", page: "/kosmetologia-pielegnacyjna/dottore-nmf-xpress", map: ["nmf"] },
  "led": { name: "Terapia światłem LED", cat: "pielegnacja", old: "/kosmetologia-pielegnacyjna/terapia-swiatlem/", page: "/kosmetologia-pielegnacyjna/terapia-swiatlem-led", map: ["led"] },
  "radiofrekwencja": { name: "Radiofrekwencja", cat: "pielegnacja", old: "/kosmetologia-pielegnacyjna/radiofrekwencja/", map: ["rf"], note: "Wg materiałów do usunięcia z oferty" },
  "oxygenating-trio": { name: "Oxygenating Trio PCA", cat: "pielegnacja", old: "/kosmetologia-pielegnacyjna/oxygenatig-trio-pca/", page: "/kosmetologia-pielegnacyjna/oxygenating-trio-pca", map: ["pcaoxy"] },
  "dottore-rossatore": { name: "Dottore Rossatore Xpress", cat: "pielegnacja", old: "/kosmetologia-pielegnacyjna/zabieg-dla-cery-naczyniowej-dottore-rossatore-xpress/", page: "/kosmetologia-pielegnacyjna/dottore-rossatore-xpress", map: ["ross"] },
  "oprawa-oka": { name: "Oprawa oka", cat: "pielegnacja", old: "/kosmetologia-pielegnacyjna/oprawa-oka/" },
  "storz-twarz": { name: "Storz Medical na twarz", cat: "pielegnacja", old: "/kosmetologia-pielegnacyjna/storz-medical-twarz/", page: "/kosmetologia-pielegnacyjna/storz-medical-twarz", map: ["storzf"] },
  "geneo": { name: "Geneo", cat: "pielegnacja", old: "/kosmetologia-pielegnacyjna/geneo/", page: "/kosmetologia-pielegnacyjna/geneo", map: ["geneo"] },
  "mikrodermabrazja": { name: "Mikrodermabrazja", cat: "pielegnacja", old: "/kosmetologia-pielegnacyjna/mikrodermobrazja/", page: "/kosmetologia-pielegnacyjna/mikrodermabrazja", map: ["mikro"] },
  "endermolift": { name: "Endermolift LPG", cat: "pielegnacja", old: "/kosmetologia-pielegnacyjna/endermolift/", page: "/kosmetologia-pielegnacyjna/endermolift", map: ["elift"] },
  "neolift": { name: "NeoLift Fusion Therapy", cat: "pielegnacja", old: "/kosmetologia-pielegnacyjna/neolift-fusion-therapy/", page: "/kosmetologia-pielegnacyjna/neolift", map: ["neo"] },
  "dermo-detector": { name: "Analiza skóry Dermo Detector", cat: "pielegnacja", old: "/kosmetologia-pielegnacyjna/dermo-detector-ai-pro/", page: "/kosmetologia-pielegnacyjna/analiza-skory", map: ["scan"] },

  // Peelingi chemiczne (13 + 1 tylko w sylwetce)
  "biorepeel": { name: "BioRePeel", cat: "peelingi", old: "/peelingi-chemiczne/biorepeel/", page: "/peelingi-chemiczne/biorepeel", map: ["biop"] },
  "biorepeel-mikro": { name: "BioRePeel + mikronakłuwanie", cat: "peelingi", old: "/peelingi-chemiczne/biorepeel-mikronakluwanie/", page: "/peelingi-chemiczne/biorepeel", map: ["bio"], note: "Wariant BioRePeel" },
  "pca-skin": { name: "PCA Skin", cat: "peelingi", old: "/peelingi-chemiczne/pca-skin/", page: "/peelingi-chemiczne/pca-skin", map: ["pca", "peel"] },
  "prx-t33": { name: "PRX-T33", cat: "peelingi", old: "/peelingi-chemiczne/prx-t33/", page: "/peelingi-chemiczne/prx-t33", map: ["prx"] },
  "pqage": { name: "PQAge Evolution", cat: "peelingi", old: "/peelingi-chemiczne/pqage/", page: "/peelingi-chemiczne/pqage", map: ["pqage"] },
  "ferulic": { name: "Ferulic Xpress", cat: "peelingi", old: "/peelingi-chemiczne/ferulic-expres/", page: "/peelingi-chemiczne/ferulic-xpress", map: ["fer"] },
  "azelaic": { name: "AzelaicPeel DermaQuest", cat: "peelingi", old: "/peelingi-chemiczne/azelaicpeel-dermaquest/", page: "/peelingi-chemiczne/azelaicpeel", map: ["azel"] },
  "dyniowy": { name: "Zabieg dyniowy DermaQuest", cat: "peelingi", old: "/peelingi-chemiczne/terapeutyczny-zabieg-dyniowy-dermaquest/", page: "/peelingi-chemiczne/zabieg-dyniowy", map: ["pump"] },
  "mangolift": { name: "MangoLift DermaQuest", cat: "peelingi", old: "/peelingi-chemiczne/mangolift-collagen-therapy-dermaquest/", page: "/peelingi-chemiczne/mangolift", map: ["mlift"] },
  "mangopeel": { name: "MangoPeel DermaQuest", cat: "peelingi", old: "/peelingi-chemiczne/mangopeel-dermaquest/", page: "/peelingi-chemiczne/mangopeel", map: ["mpeel"] },
  "retinol-frax": { name: "Retinol Stem Cell Frax DermaQuest", cat: "peelingi", old: "/peelingi-chemiczne/retinol-stem-cell-frax-dermaquest/", page: "/peelingi-chemiczne/retinol-stem-cell", map: ["retin"] },
  "hibiscus": { name: "Hibiscus Mandelic Peel DermaQuest", cat: "peelingi", old: "/peelingi-chemiczne/hibiscus-flower-mandelic-peel-dermaquest/", page: "/peelingi-chemiczne/hibiscus-mandelic", map: ["hibi"] },
  "jessner": { name: "Peeling Jessnera", cat: "peelingi", old: "/peelingi-chemiczne/peeling-jessnera/", page: "/peelingi-chemiczne/peeling-jessnera", map: ["jess"] },
  "sky-bio-peel": { name: "Sky Bio Peel", cat: "peelingi", old: "/peelingi-chemiczne/sky-bio-peel/", map: ["sky"], note: "Tylko w sylwetce, podstrona nie działa. Do potwierdzenia" },

  // Leczenie wypadających włosów (3)
  "dr-cyj": { name: "Dr Cyj Hair Filler + LED", cat: "wlosy", old: "/leczenie-wypadajacych-wlosow/dr-cyj/", page: "/leczenie-wypadajacych-wlosow/dr-cyj", map: ["cyj"] },
  "trychopigmentacja": { name: "Trychopigmentacja skóry głowy", cat: "wlosy", old: "/leczenie-wypadajacych-wlosow/trychopigmentacja-gdansk/", page: "/leczenie-wypadajacych-wlosow/trychopigmentacja", map: ["smp"] },
  "przeszczep": { name: "Przeszczep włosów Hair Clinic Privé", cat: "wlosy", old: "https://hairclinicprive.pl/", map: ["hc"] },

  // Fryzjer (10) — bez sylwetki
  "koloryzacja": { name: "Koloryzacja", cat: "fryzjer", old: "/fryzjer/koloryzacja/", page: "/fryzjer/koloryzacja" },
  "strzyzenie": { name: "Strzyżenie i modelowanie", cat: "fryzjer", old: "/fryzjer/strzyzenie-modelowanie/", page: "/fryzjer/strzyzenie-i-modelowanie" },
  "strzyzenie-meskie": { name: "Strefa dla mężczyzn", cat: "fryzjer", old: "/fryzjer/strefa-dla-mezczyzn/", page: "/fryzjer/strefa-dla-mezczyzn" },
  "split-ender": { name: "Polerowanie włosów Split-Ender", cat: "fryzjer", old: "/fryzjer/polerowanie-wlosow-hair-dusting-split-ender/", page: "/fryzjer/polerowanie-split-ender" },
  "flising": { name: "Flising / trwała ondulacja", cat: "fryzjer", old: "/fryzjer/FLISING/", page: "/fryzjer/flising-i-trwala" },
  "rekonstrukcja": { name: "Rekonstrukcja włosów", cat: "fryzjer", old: "/rekonstrukcja-wlosow/rekonstrukcja/", page: "/fryzjer/rekonstrukcja-wlosow" },
  "true-keratin": { name: "Terapia True Keratin", cat: "fryzjer", old: "/rekonstrukcja-wlosow/terapia-true-keratin/", page: "/fryzjer/true-keratin" },
  "rytual-spa": { name: "Rytuał SPA dla włosów", cat: "fryzjer", old: "/rekonstrukcja-wlosow/rytual-spa-dla-wlosow-w-prive-beautyhair-esencja-luksusowej-pielegnacji/", page: "/fryzjer/rytual-spa" },
  "keratyna": { name: "Prostowanie keratynowe", cat: "fryzjer", old: "/prostowanie-keratynowe/", page: "/fryzjer/prostowanie-keratynowe" },
  "przedluzanie": { name: "Przedłużanie włosów", cat: "fryzjer", old: "/przedluzanie-wlosow/", page: "/fryzjer/przedluzanie-wlosow" },
};

/** Adres zabiegu: nowa podstrona, a dopóki jej nie ma, strona działu. */
export const hrefOf = (id: string): string => {
  const e = KATALOG[id];
  if (!e) return "/";
  if (e.page) return e.page;
  // bez własnej podstrony: zewnętrzny adres (np. Hair Clinic) albo strona działu (stara strona zostaje wyłączona)
  return e.old.startsWith("http") ? e.old : CATS[e.cat].href;
};

/** Kod zabiegu z mapy problemów → id w katalogu. */
export const MAP_ID: Record<string, string> = Object.fromEntries(
  Object.entries(KATALOG).flatMap(([id, e]) => (e.map ?? []).map((code) => [code, id])),
);

/** Adres dla kodu z mapy problemów (używa silnik mapy). */
export const mapHref = (code: string): string => (MAP_ID[code] ? hrefOf(MAP_ID[code]) : "#konsultacja");
