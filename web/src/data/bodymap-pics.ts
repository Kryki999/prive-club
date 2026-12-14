/* Privé — zdjęcia na karcie zabiegu w konfiguratorze (mapa problemów).
   Każdy zabieg ma własne zdjęcie z jego podstrony (zabieg w trakcie), a tam, gdzie wybór ma sens tylko dla
   konkretnej strefy, płci lub problemu, zdjęcie dopasowane do wyboru (np. ScarINK na bliznę po cesarce → zabieg na ciele).
   Kolejność szukania: płeć:strefa → strefa/problem → strefa → płeć → ujęcie bez twarzy w strefach ciała → zdjęcie domyślne. */

const Z = (p: string) => `/media/zabiegi/${p}.jpg`;
const S = (p: string) => `/media/stills/${p}.jpg`;

/** Zdjęcie domyślne: zabieg w trakcie, z podstrony zabiegu. */
const DEF: Record<string, string> = {
  mezo: Z("mezo/v-zabieg"), aqua: Z("mezo/v-zabieg"), vital: Z("mezo/v-vital"), mezoOk: Z("oczy/v-zabieg"),
  prp: Z("osocze/p-twarz"), prf: Z("osocze/p-twarz"), prpmik: Z("dermapen/v-zabieg"),
  stym: Z("stym/v-zabieg"), guna: Z("tropo/film"), lipo: Z("lipo/v-zabieg"), cyj: Z("cyj/v-zabieg"),
  karbo: Z("karbof/v-zabieg"), karboC: S("karboksyterapia"),
  dp: Z("dermapen/v-zabieg"), dpex: Z("dermapen/v-zabieg"), dpprp: Z("dermapen/v-zabieg"),
  rfm: Z("rf/v-zabieg"), rfmprp: Z("rf/v-zabieg"), rf: Z("rf/v-zabieg"),
  bio: Z("biore/v-mikro"), biop: Z("biore/film"), scar: Z("scar/v-zabieg"),
  elight: Z("przebarwienia/v-zabieg"), elightN: "/media/diag/zabieg.jpg", elightR: "/media/diag/zabieg.jpg", elightT: Z("tradzik/v-zabieg"),
  efoto: Z("fotoodmladzanie/v-zabieg"), ssr: Z("fotoodmladzanie/v-zabieg"), led: Z("led/v-czerwone"),
  shr: Z("depilacja/v-zabieg"), wosk: S("depilacja"),
  pca: Z("pca/film"), peel: Z("pca/film"), sky: Z("biore/v-peeling"), prx: Z("prx/film"), pqage: Z("pqage/v-zabieg"),
  fer: Z("feru/v-peeling"), mlift: Z("mangol/v-serum"), mpeel: Z("mangop/film"), azel: Z("azel/v-maska"),
  pump: Z("dynia/v-peeling"), retin: Z("retin/film"), hibi: Z("hibi/film"), jess: Z("jessner/v-peeling"),
  kaw: Z("kaw/v-kawitacja"), storz: Z("fala/v-storz"), storzf: Z("storzf/film"), xwave: Z("fala/v-zabieg"),
  lpg: Z("lpg/v-zabieg"), cavi: Z("cavi/v-zabieg"), elift: Z("elift/p-szyja"),
  // Geneo: zdjęcia w folderze geneo pokazują urządzenie ScarINK, więc do czasu nowych zdjęć neutralne ujęcie pielęgnacji
  geneo: Z("jessner/v-peeling"),
  kobido: Z("kobido/v-masaz"), masaz: Z("masaz/v-masaz"), nmf: Z("nmf/v-maska"), ross: Z("ross/film"),
  oxy: Z("oxy/v-maska"), manual: Z("manual/film"), mikro: Z("mikro/v-mikrodermabrazja"), pcaoxy: Z("trio/v-masaz"),
  neo: Z("neolift/v-zabieg"), scan: Z("dermo/film"), smp: Z("trycho/film"), hc: S("panowie-wlosy")
};

/** Zdjęcia dopasowane do wyboru. Klucze: „kod@płeć:strefa”, „kod@strefa/problem”, „kod@strefa”, „kod@płeć”. */
const CTX: Record<string, string> = {
  // włosy i skóra głowy: zabiegi na skórę głowy zamiast twarzy
  "mezo@wlosy": S("vid-mezoterapia-glowy"), "prp@wlosy": Z("osocze/v-zabieg"), "prf@wlosy": Z("osocze/v-zabieg"),
  "karbo@wlosy": Z("karbof/p-glowa"), "dpex@wlosy": Z("osocze/v-zabieg"),
  // okolice oczu
  "prp@twarz/oczy": Z("osocze/p-oczy"), "prf@twarz/oczy": Z("osocze/p-oczy"), "karbo@twarz/oczy": Z("karbof/v-zabieg"),
  // szyja i dekolt
  "mezo@szyja": Z("mezo/p-szyja"), "mezo@dekolt": Z("mezo/p-szyja"), "mezo@klatka": Z("mezo/p-szyja"),
  "rfm@szyja": Z("rf/v-szyja"), "rfm@dekolt": Z("rf/v-szyja"), "rfm@klatka": Z("rf/v-szyja"), "rf@szyja": Z("rf/v-szyja"),
  // ScarINK: na twarzy zabieg na twarzy, na ciele zabieg na ciele (domyślne)
  "scar@twarz": Z("scar/film"), "scar@szyja": Z("scar/film"),
  // dłonie
  "elight@dlonie": Z("przebarwienia/p-dlonie"),
  // depilacja: strefa ciała
  "shr@pachy": Z("depilacja/p-pachy"), "shr@intymne": Z("depilacja/p-bikini"), "shr@nogi": Z("depilacja/p-nogi"),
  "shr@posladki": Z("depilacja/p-nogi"), "shr@twarz": Z("depilacja/p-twarz"),
  "shr@m:twarz": Z("depilacja/v-panowie"), "shr@m:pachy": Z("depilacja/film"), "shr@m:klatka": Z("depilacja/film"),
  "shr@m:brzuch": Z("depilacja/film"), "shr@m:dlonie": Z("depilacja/v-panowie"),
  // panowie: twarz mężczyzny przy mezoterapii i stymulatorach
  "mezo@m:twarz": S("panowie-twarz"), "stym@m:twarz": S("panowie-twarz")
};

/** Zabiegi, których zdjęcie domyślne pokazuje twarz: w strefach ciała (brzuch, pośladki, nogi) dostają ujęcie bez twarzy. */
const K = (p: string) => `/media/kategorie/${p}.jpg`;
const BODY_ZONES = new Set(["brzuch", "posladki", "nogi"]);
const BODY: Record<string, string> = {
  mezo: Z("mezo/film"), prp: Z("mezo/film"), prf: Z("mezo/film"), stym: Z("stym/film"), guna: K("estetyczna/tropokolagen"),
  dp: Z("dermapen/p-rozstepy"), dpprp: Z("dermapen/p-rozstepy"), prpmik: Z("dermapen/sprzet"),
  rfm: K("estetyczna/rf"), rfmprp: K("estetyczna/rf"), bio: Z("biore/sprzet"), peel: Z("dermapen/p-rozstepy")
};

export function treatmentPic(code: string, sex: string, zone: string, problem: string): string {
  return CTX[`${code}@${sex}:${zone}`] || CTX[`${code}@${zone}/${problem}`] || CTX[`${code}@${zone}`] || CTX[`${code}@${sex}`]
    || (BODY_ZONES.has(zone) && BODY[code]) || DEF[code] || S("filar-twarz");
}

/** Kadr pionowych zdjęć (9:16) na poziomej karcie (16:9): ile % od góry ma być środek kadru.
    Domyślnie 50%. Ustawione tam, gdzie urządzenie lub igła są przy górnej albo dolnej krawędzi. */
const FOCUS: Record<string, number> = {
  [K("estetyczna/tropokolagen")]: 82, [Z("mezo/film")]: 88, [Z("mezo/p-szyja")]: 66, [Z("stym/film")]: 58,
  [Z("biore/film")]: 34, [Z("depilacja/film")]: 40, [Z("elift/p-szyja")]: 34, [Z("prx/film")]: 34,
  [Z("scar/film")]: 34, [Z("storzf/film")]: 42, [Z("trycho/film")]: 58, [S("depilacja")]: 44
};
export const picPos = (src: string): string => `50% ${FOCUS[src] ?? 50}%`;

export const PIC_DEFAULTS = DEF;
