// Typy mapy problemów
export type GroupKey = "las" | "mik" | "ini" | "mod" | "pee" | "pie" | "dep" | "pig" | "hc";
export type Treatment = [name: string, group: GroupKey, still: string];
export type Problem = { key: string; name: string; t: string[] };
export type Zone = { id: string; name: string; view: "f" | "b"; still: string; problems: Problem[] };
export type Sex = "k" | "m";

/* Privé — „Problemy i wskazania”: dane strefa → problem → zabiegi.
 Źródło: sekcja „Problemy i wskazania” na prive-club.pl (sprawdzone 21.11.2026). Nazwy zabiegów jak na stronie (poprawione literówki),
 nazwy problemów skrócone, „Rozstępy, blizny, wiotkość” (dekolt/klatka) rozdzielone na 3 problemy z tą samą listą.
 Kolejność zabiegów = kolejność ze starej strony. Pole `top` (pierwsze 3) do wskazania przez salon. */
// Zabiegi: kod → [nazwa, grupa metody, kadr]
const T: Record<string, Treatment> = {
  mezo:   ["Mezoterapia igłowa", "ini", "panowie-twarz"],
  aqua:   ["Mezoterapia igłowa (Aquashine, Nuavia Hydro)", "ini", "panowie-twarz"],
  prp:    ["Osocze bogatopłytkowe (PRP)", "ini", "panowie-wlosy"],
  prf:    ["Fibryna (PRF)", "ini", "panowie-wlosy"],
  stym:   ["Stymulatory tkankowe", "ini", "panowie-twarz"],
  guna:   ["Tropokolagen Guna", "ini", "panowie-twarz"],
  lipo:   ["Lipoliza iniekcyjna", "ini", "modelowanie"],
  cyj:    ["Dr. CYJ Hair Filler + lampa LED", "ini", "panowie-wlosy"],
  karbo:  ["Karboksyterapia Julie", "ini", "karboksyterapia"],
  dp:     ["Dermapen 4.0", "mik", "kosmetologia"],
  dpex:   ["Mezoterapia mikroigłowa Dermapen 4.0 + egzosomy", "mik", "kosmetologia"],
  dpprp:  ["Dermapen 4.0 + osocze bogatopłytkowe", "mik", "vid-rozstepy"],
  prpmik: ["Osocze bogatopłytkowe + mikronakłuwanie", "ini", "panowie-wlosy"],
  rfmprp: ["RF mikroigłowa + osocze bogatopłytkowe", "mik", "kosmetologia"],
  rfm:    ["RF mikroigłowa", "mik", "kosmetologia"],
  bio:    ["BioRePeel + mikronakłuwanie", "mik", "kosmetologia"],
  rf:     ["Radiofrekwencja", "mik", "kosmetologia"],
  elight: ["Laserowe usuwanie przebarwień E-Light IPL + RF", "las", "peelingi-laser"],
  elightN:["Laserowe zamykanie naczynek E-Light IPL + RF", "las", "peelingi-laser"],
  elightR:["Laserowe usuwanie rumienia E-Light IPL + RF", "las", "peelingi-laser"],
  elightT:["Laserowe leczenie trądziku E-Light IPL + RF", "las", "peelingi-laser"],
  efoto:  ["Fotoodmładzanie E-Light IPL + RF", "las", "peelingi-laser"],
  ssr:    ["Fotoodmładzanie światłem SSR", "las", "peelingi-laser"],
  led:    ["Lampa LED (światłoterapia)", "las", "filar-twarz"],
  shr:    ["Depilacja laserowa SHR Epil Motion", "dep", "depilacja"],
  wosk:   ["Depilacja woskiem", "dep", "depilacja"],
  pca:    ["Peelingi chemiczne PCA Skin", "pee", "peelingi-laser"],
  prx:    ["PRX-T33", "pee", "peelingi-laser"],
  pqage:  ["PQAge", "pee", "peelingi-laser"],
  fer:    ["Ferulic Xpress", "pee", "peelingi-laser"],
  mlift:  ["Mangolift Collagen Therapy DermaQuest", "pee", "peelingi-laser"],
  mpeel:  ["Mangopeel DermaQuest", "pee", "peelingi-laser"],
  azel:   ["Azelaicpeel DermaQuest", "pee", "peelingi-laser"],
  pump:   ["Terapeutyczny zabieg dyniowy DermaQuest", "pee", "peelingi-laser"],
  sky:    ["SkyBioPeel", "pee", "peelingi-laser"],
  biop:   ["BioRePeel", "pee", "peelingi-laser"],
  peel:   ["Peelingi chemiczne", "pee", "peelingi-laser"],
  kaw:    ["Peeling kawitacyjny", "pie", "filar-twarz"],
  storz:  ["Fala uderzeniowa Storz Medical", "mod", "modelowanie"],
  storzf: ["Storz Medical na twarz", "mod", "modelowanie"],
  xwave:  ["Fala akustyczna BTL X-Wave", "mod", "modelowanie"],
  lpg:    ["Endermologia LPG Alliance", "mod", "vid-endermologia"],
  cavi:   ["Endermologia Cavi Lipo Dex", "mod", "vid-endermologia"],
  elift:  ["Endermolift LPG Alliance", "mod", "vid-endermologia"],
  geneo:  ["Geneo", "pie", "filar-twarz"],
  kobido: ["Masaż Kobido", "pie", "filar-twarz"],
  masaz:  ["Masaż twarzy", "pie", "filar-twarz"],
  nmf:    ["Dottore NMF Xpress", "pie", "filar-twarz"],
  ross:   ["Dottore Rossatore", "pie", "filar-twarz"],
  oxy:    ["Oksybrazja", "pie", "filar-twarz"],
  manual: ["Oczyszczanie manualne", "pie", "filar-twarz"],
  mikro:  ["Mikrodermabrazja", "pie", "filar-twarz"],
  pcaoxy: ["Oxygenating Trio PCA", "pie", "filar-twarz"],
  hc:     ["Przeszczep włosów Hair Clinic Privé", "hc", "panowie-wlosy"],
  // 12.2026: zabiegi, które dostały podstrony, a nie miały punktu na sylwetce
  karboC: ["Karboksyterapia ciała", "mod", "karboksyterapia"],
  mezoOk: ["Mezoterapia pod oczy", "ini", "panowie-twarz"],
  vital:  ["Mezoterapia z Vital Injector", "ini", "panowie-twarz"],
  scar:   ["Usuwanie blizn ScarINK", "mik", "kosmetologia"],
  neo:    ["NeoLift Fusion Therapy", "pie", "filar-twarz"],
  scan:   ["Analiza skóry Dermo Detector", "pie", "filar-twarz"],
  retin:  ["Retinol Stem Cell Frax DermaQuest", "pee", "peelingi-laser"],
  hibi:   ["Hibiscus Mandelic Peel DermaQuest", "pee", "peelingi-laser"],
  jess:   ["Peeling Jessnera", "pee", "peelingi-laser"],
  smp:    ["Trychopigmentacja skóry głowy", "pig", "panowie-wlosy"]
};

const GROUPS: Record<GroupKey, string> = {
  las: "Laser i światło",
  mik: "Mikronakłuwanie i RF",
  ini: "Iniekcje i osocze",
  mod: "Modelowanie i endermologia",
  pee: "Peelingi medyczne",
  pie: "Pielęgnacja i masaż",
  dep: "Depilacja",
  pig: "Mikropigmentacja",
  hc:  "Hair Clinic Privé"
};

const P: Record<string, string> = {
  wypadanie: "Wypadanie włosów", owlosienie: "Niechciane owłosienie", rozstepy: "Rozstępy", blizny: "Blizny",
  cesarka: "Blizna po cesarce", cellulit: "Cellulit", tluszcz: "Tkanka tłuszczowa", jedrnosc: "Utrata jędrności",
  wiotkosc: "Wiotkość skóry", obrzeki: "Obrzęki", przebarwienia: "Przebarwienia", odmladzanie: "Odmładzanie skóry",
  zmarszczki: "Zmarszczki", oczy: "Okolice oczu", podbrodek: "Podwójny podbródek", naczynka: "Naczynka",
  owal: "Owal twarzy", pory: "Rozszerzone pory", suchosc: "Suchość skóry", oczyszczanie: "Oczyszczanie skóry",
  tradzik: "Trądzik i zaczerwienienia", objetosc: "Utrata objętości", blask: "Utrata blasku"
};

// wspólne listy
const L = {
  wyp: ["mezo", "prp", "prf", "cyj", "karbo", "hc", "dpex", "smp"],
  dlOdm: ["mezo", "stym", "karbo", "prp", "prf", "ssr", "dp", "rfm", "guna", "led"],
  dlPrz: ["elight", "pca", "ssr", "dp", "prx"],
  dek: ["dp", "karboC", "rfm", "prp", "prf", "mezo", "stym", "bio", "prx", "pqage", "fer", "mlift", "mpeel", "ssr", "guna", "peel", "retin", "jess"],
  brzRoz: ["dpprp", "scar", "rfm", "karboC", "prp", "prf", "mezo", "bio"],
  brzJed: ["dp", "rfm", "storz", "xwave", "lpg", "cavi", "guna"],
  szyBl: ["dp", "mezo", "prf", "prp", "karbo", "bio", "scar"],
  szyOdm: ["ssr", "prf", "stym", "rfm", "dp", "geneo", "mezo", "mlift", "mpeel", "prp", "pqage", "sky", "biop", "prx", "pca", "elift", "rf", "karbo"],
  szyWio: ["rfm", "mezo", "prp", "stym", "karbo", "dp"],
  szyZm: ["rfm", "dp", "mezo", "prf", "prp", "stym", "mlift", "mpeel", "pqage", "sky", "biop", "prx", "pca", "efoto", "karbo", "elift", "rf", "geneo"],
  tw: {
    blizny: ["dp", "bio", "rfm", "prp", "peel", "scar", "jess"],
    oczy: ["mezoOk", "karbo", "mezo", "stym", "prf", "prp", "rfm", "dp"],
    zmarszczki: ["rfm", "dp", "mezo", "prf", "prp", "stym", "mlift", "mpeel", "pqage", "sky", "biop", "prx", "pca", "fer", "ssr", "karbo", "elift", "rf", "geneo", "kobido", "masaz", "led", "storzf", "guna", "retin", "neo", "hibi"],
    podbrodek: ["lipo", "cavi", "elift", "karbo", "storzf"],
    naczynka: ["elightN"],
    owal: ["elift", "cavi", "stym", "aqua", "prf", "guna", "kobido", "mlift", "neo"],
    przebarwienia: ["elight", "ssr", "led", "pca", "mpeel", "mlift", "azel", "biop", "bio", "prx", "dp", "mezo", "retin", "jess", "scan"],
    pory: ["dp", "rfm", "pca", "bio", "prx", "pump", "geneo", "hibi", "scan"],
    suchosc: ["nmf", "oxy", "dp", "mezo", "geneo", "prp", "prf", "stym", "pcaoxy", "kobido", "vital", "scan"],
    oczyszczanie: ["geneo", "manual", "oxy", "kaw", "mikro"],
    tradzik: ["elightR", "elightT", "pca", "azel", "ross", "nmf", "mezo", "stym", "karbo", "dp", "led", "jess", "hibi"],
    jedrnosc: ["rfm", "dp", "mezo", "stym", "prp", "prf", "mlift", "mpeel", "kobido", "efoto", "elift", "storzf", "neo", "retin"],
    objetosc: ["mezo", "stym", "prx", "prp", "prf", "dp", "rfm", "pqage"],
    blask: ["peel", "pca", "fer", "prx", "geneo", "oxy", "dp", "rfm", "mezo", "stym", "prp", "prf", "efoto", "pqage", "hibi", "scan"],
    wiotkosc: ["dp", "rfm", "stym", "mezo", "mlift", "mpeel", "prp", "efoto", "karbo", "kobido", "masaz", "storzf", "elift", "prx", "geneo", "neo", "vital"]
  }
};

const face = (extra?: [string, string[]][]): [string, string[], string?][] =>
  ["oczy", "zmarszczki", "przebarwienia", "naczynka", "tradzik", "pory", "owal", "podbrodek", "jedrnosc", "wiotkosc", "objetosc", "blask", "suchosc", "oczyszczanie", "blizny"]
    .map((k): [string, string[]] => [k, L.tw[k as keyof typeof L.tw]]).concat(extra || []);

const common: Record<string, [string, string[], string?][]> = {
  wlosy: [["wypadanie", L.wyp]],
  szyja: [["zmarszczki", L.szyZm], ["wiotkosc", L.szyWio], ["odmladzanie", L.szyOdm], ["blizny", L.szyBl]],
  pachy: [["owlosienie", ["shr"]]],
  intymne: [["owlosienie", ["shr"]]],
  posladki: [
    ["cellulit", ["lpg", "storz", "xwave", "cavi", "karboC", "lipo"]],
    ["jedrnosc", ["lpg", "storz", "cavi", "karboC", "guna", "mezo"]],
    ["wiotkosc", ["storz", "lpg", "karboC", "cavi", "rfmprp", "dpprp", "mezo"]],
    ["rozstepy", ["dpprp", "scar", "karboC", "rfm", "stym", "bio"]],
    ["blizny", ["scar", "dp", "bio", "rfm", "prp", "peel"]],
    ["owlosienie", ["shr"]]
  ],
  nogi: [
    ["cellulit", ["lpg", "cavi", "karboC", "storz", "xwave", "lipo", "mezo"]],
    ["tluszcz", ["lpg", "lipo", "storz", "cavi", "karboC"]],
    ["obrzeki", ["storz", "lpg", "cavi"]],
    ["jedrnosc", ["lpg", "storz", "xwave", "dp", "karboC", "cavi"]],
    ["wiotkosc", ["rfm", "storz", "xwave", "lpg", "cavi", "karboC"]],
    ["rozstepy", ["bio", "scar", "dpprp", "karboC", "rfmprp", "storz", "prp"]],
    ["blizny", ["scar", "dp", "karboC", "bio", "led", "rfm"]],
    ["owlosienie", ["shr"]]
  ]
};

// Strefy: id → [nazwa, widok (f/b), kadr kobieta, kadr mężczyzna]
const Z: Record<string, [string, "f" | "b", string, string]> = {
  wlosy: ["Włosy i skóra głowy", "f", "karboksyterapia", "panowie-wlosy"],
  twarz: ["Twarz", "f", "kosmetologia", "panowie-twarz"],
  szyja: ["Szyja", "f", "filar-twarz", "panowie-twarz"],
  dekolt: ["Dekolt i piersi", "f", "peelingi-laser", ""],
  klatka: ["Klatka piersiowa", "f", "", "depilacja"],
  dlonie: ["Dłonie", "f", "peelingi-laser", "peelingi-laser"],
  pachy: ["Pachy", "f", "depilacja", "depilacja"],
  brzuch: ["Brzuch i talia", "f", "modelowanie", "modelowanie"],
  intymne: ["Okolice intymne", "f", "filar-cialo", "panowie-cialo"],
  posladki: ["Pośladki", "b", "vid-endermologia", "panowie-cialo"],
  nogi: ["Nogi", "f", "vid-endermologia", "panowie-cialo"]
};

const zonesK: Record<string, [string, string[], string?][]> = {
  wlosy: common.wlosy,
  twarz: face([["owlosienie", ["shr"]]]),
  szyja: common.szyja,
  dekolt: [["rozstepy", L.dek], ["blizny", L.dek], ["wiotkosc", L.dek]],
  dlonie: [["odmladzanie", L.dlOdm], ["przebarwienia", L.dlPrz], ["owlosienie", ["shr", "wosk"]]],
  pachy: common.pachy,
  brzuch: [
    ["cellulit", ["storz", "xwave", "lpg", "cavi", "karboC", "lipo", "mezo"], "Cellulit i tkanka tłuszczowa"],
    ["jedrnosc", L.brzJed, "Utrata jędrności i wiotkość"],
    ["rozstepy", L.brzRoz],
    ["cesarka", ["scar", "dp", "rfm", "karboC", "prpmik", "led", "bio", "prf"]]
  ],
  intymne: common.intymne,
  posladki: common.posladki,
  nogi: common.nogi
};
const zonesM: Record<string, [string, string[], string?][]> = {
  wlosy: common.wlosy,
  twarz: face([["owlosienie", ["shr"]]]),
  szyja: common.szyja,
  klatka: [["owlosienie", ["shr"]], ["rozstepy", L.dek], ["blizny", L.dek], ["wiotkosc", L.dek]],
  dlonie: [["owlosienie", ["shr", "wosk"]], ["odmladzanie", L.dlOdm], ["przebarwienia", L.dlPrz]],
  pachy: common.pachy,
  brzuch: [
    ["tluszcz", ["storz", "xwave", "lpg", "cavi", "karboC", "lipo"]],
    ["jedrnosc", L.brzJed, "Utrata jędrności i wiotkość"],
    ["rozstepy", L.brzRoz],
    ["owlosienie", ["shr"]]
  ],
  intymne: common.intymne,
  posladki: [
    ["cellulit", ["lpg", "storz", "xwave", "lipo"]],
    ["jedrnosc", ["lpg", "storz", "cavi", "karboC", "guna", "mezo"]],
    ["wiotkosc", ["storz", "lpg", "karboC", "cavi", "rfmprp", "dpprp", "mezo"]],
    ["rozstepy", ["dpprp", "scar", "karboC", "rfm", "stym", "bio"]],
    ["blizny", ["dp", "bio", "rfm", "prp"]],
    ["owlosienie", ["shr"]]
  ],
  nogi: common.nogi
};

// Podstrefy twarzy (drugi poziom zoomu)
const FACE: [string, string, string[]][] = [
  ["czolo", "Czoło", ["zmarszczki"]],
  ["oczy", "Okolice oczu", ["oczy"]],
  ["policzki", "Policzki", ["przebarwienia", "naczynka", "tradzik", "objetosc"]],
  ["nos", "Strefa T i pory", ["pory", "oczyszczanie"]],
  ["owal", "Owal i podbródek", ["owal", "podbrodek", "wiotkosc"]],
  ["cala", "Cała twarz", ["jedrnosc", "blask", "suchosc", "blizny", "owlosienie"]]
];

const build = (src: Record<string, [string, string[], string?][]>, sex: Sex): Zone[] =>
  Object.keys(src).map((id) => ({
    id, name: Z[id][0], view: Z[id][1], still: Z[id][sex === "k" ? 2 : 3],
    problems: src[id].map(([key, list, label]) => ({ key, name: label || P[key], t: list }))
  }));

export const BODY = {
  T, GROUPS, P, FACE,
  k: build(zonesK, "k"),
  m: build(zonesM, "m"),
  cat: (zoneId: string) => (zoneId === "wlosy" ? "wlosy" : zoneId === "twarz" || zoneId === "szyja" ? "twarz" : "cialo")
};
