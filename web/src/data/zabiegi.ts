/** Podstrony zabiegów — jeden szablon (src/components/zabieg/TreatmentPage.tsx), treść tutaj.
    Treść oparta na obecnej podstronie prive-club.pl (12.2026): sprzęt, obszary, dwa etapy z maską, pakiety, ceny, FAQ.
    Do potwierdzenia przez salon: odstępy między zabiegami i lista przeciwwskazań (na starej stronie ich nie ma). */
import type { Category } from "./kategorie";
import type { PriceGroup } from "@/components/zabieg/PricePicker";
import type { Day } from "@/components/zabieg/AfterDays";
import type { AcneMode } from "@/components/zabieg/AcneModes";
import type { Area } from "@/components/zabieg/AreaBuilder";
import type { IplTarget } from "@/components/zabieg/IplArt";
import type { BodyVariant } from "@/components/zabieg/BodyArt";
import type { NeedleVariant } from "@/components/zabieg/NeedleArt";
import type { AcidVariant } from "@/components/zabieg/AcidArt";
import type { CareVariant } from "@/components/zabieg/CareArt";
import type { LabStep } from "@/components/zabieg/LabTabs";
import type { PackOption } from "@/components/zabieg/PackTable";

export type Treatment = {
  slug: string; cat: string; catHref: string;
  name: string; nameEm: string; promise: string;
  video: { title: string; poster: string; dur: string };
  facts: { k: string; v: string; todo?: boolean }[];
  /** nagłówek sekcji „Na co pomaga” (domyślnie: Na co / pomaga) */
  problemsTitle?: [string, string];
  problemsLead: string;
  problems: { name: string; img: string; txt: string }[];
  /** tb: zdjęcie przed/po ułożone góra/dół zamiast lewo/prawo */
  ba: { img: string; title: string; tb?: boolean }[];
  /** art: animacja „Jak to działa” (ipl: światło na naczynko, shr: depilacja ruchem głowicy) */
  how: { art?: "ipl" | "shr" | "body" | "needle" | "acid" | "care"; target?: IplTarget; variant?: BodyVariant | NeedleVariant | AcidVariant | CareVariant; intro: string; lead: string; points: string[] };
  visit: { k: string; title: string; txt: string; img: string }[];
  /** moduł autorski w miejscu kroków serii: hair (cykl włosa), after (dni po zabiegu), acne (dwa rodzaje trądziku) */
  series: {
    kind?: "vessels" | "hair" | "after" | "acne" | "cellulite" | "fatcell" | "ingredients" | "depth" | "blood" | "stim"; note: string; title: string; cycleNote?: string;
    /** próbka skóry przy krokach serii: naczynka (domyślnie), koloryt, cellulit */
    swatch?: "vessels" | "tone" | "cellulite" | "shadow" | "lines" | "scar" | "fat" | "hair" | "dots";
    steps: { k: string; when: string; txt: string; lvl: number }[]; packs: [string, string][];
    days?: Day[]; modes?: AcneMode[]; labSteps?: LabStep[];
    /** nagłówek i przypis modułu „lab” (osobna sekcja) */
    labTitle?: [string, string]; labNote?: string;
  };
  /** pair: gdy jedna podstrona obejmuje dwa urządzenia (np. BTL X-Wave i Storz Medical) */
  device: { name: string; img: string; txt: string; chips: string[]; pair?: { name: string; txt: string }[] };
  safety: { no: string[]; prep: string[] };
  /** picker: cennik do wyboru partii i pakietu zamiast listy */
  price: { from: string; note: string; list: [string, string][]; picker?: PriceGroup[]; packs?: { options: PackOption[]; extra?: string }; area?: { areas: Area[]; packs: { n: number; off: number }[] } };
  knowledge?: NonNullable<Category["knowledge"]>;
  related?: { name: string; for: string; img: string; href: string }[];
  who: { name: string; role: string; img: string };
  faq: { q: string; a: string; todo?: boolean }[];
};

export const NACZYNKA: Treatment = {
  slug: "zamykanie-naczynek", cat: "Laseroterapia", catHref: "/laseroterapia",
  name: "Laserowe zamykanie", nameEm: "naczynek",
  promise: "Pajączki, rumień i rozszerzone naczynka bledną już po pierwszej serii. Zabieg jest prawie bezbolesny i nie wymaga przerwy w codziennym życiu.",
  video: { title: "Zamykanie naczynek", poster: "/media/zabiegi/naczynka/film.jpg", dur: "0:32" },
  facts: [
    { k: "Odczucia", v: "lekkie ciepło" },
    { k: "Seria", v: "pakiet 3 lub 5" },
    { k: "Rekonwalescencja", v: "bez przerwy" },
    { k: "Cena", v: "od 249 zł" },
  ],
  problemsLead: "Naczynka rozszerzają się pod wpływem hormonów, słońca, wysokiej temperatury i genów. Najczęściej dotyczy to skóry naczynkowej, skłonnej do kuperozy.",
  problems: [
    { name: "Pajączki naczyniowe", img: "/media/zabiegi/naczynka/p-pajaczki.jpg", txt: "Pojedyncze, widoczne naczynka na policzkach, nosie i brodzie." },
    { name: "Rumień i zaczerwienienie", img: "/media/zabiegi/naczynka/p-rumien.jpg", txt: "Rozlane zaczerwienienie, które nie znika po pielęgnacji." },
    { name: "Skóra z kuperozą", img: "/media/zabiegi/naczynka/p-tradzik-rozowaty.jpg", txt: "Skóra skłonna do pękających naczynek i nagłych zaczerwienień." },
    { name: "Szyja i dekolt", img: "/media/zabiegi/naczynka/p-dekolt.jpg", txt: "Zaczerwienienia i naczynka na szyi i dekolcie." },
  ],
  ba: [
    { img: "/media/zabiegi/naczynka/ba-pajaczki.jpg", title: "Pajączki naczyniowe" },
    { img: "/media/zabiegi/naczynka/ba-oko-policzek.jpg", title: "Naczynka przy oku i na policzku" },
    { img: "/media/zabiegi/naczynka/ba-nos-policzki.jpg", title: "Naczynka na nosie i policzkach" },
    { img: "/media/zabiegi/naczynka/ba-rumien-policzki.jpg", title: "Rumień na policzkach" },
    { img: "/media/zabiegi/naczynka/ba-nos-usta.jpg", title: "Naczynka wokół nosa i ust" },
    { img: "/media/zabiegi/naczynka/ba-twarz-mezczyzna.jpg", title: "Zaczerwienienie na nosie i policzkach" },
  ],
  how: {
    art: "ipl", target: "vessel",
    intro: "Zamykanie naczynek wykonujemy urządzeniem E-Light, które łączy światło IPL z radiofrekwencją. Pracujemy na twarzy, nosie, policzkach, brodzie, szyi i dekolcie.",
    lead: "Energia światła trafia w barwnik krwi w naczynku. Naczynko się nagrzewa, obkurcza i zamyka, a organizm stopniowo je usuwa. Parametry ustawiamy osobno dla rodzaju skóry i nasilenia zmian.",
    points: ["Naskórek zostaje nienaruszony", "Zamknięte naczynko nie wraca w tym samym miejscu", "Efekt narasta z każdym zabiegiem serii"],
  },
  visit: [
    { k: "Przed", title: "Ocena skóry", txt: "Specjalistka ocenia skórę i nasilenie zmian, sprawdza przeciwwskazania i dobiera parametry.", img: "/media/diag/analiza.jpg" },
    { k: "Etap 1", title: "Światło i radiofrekwencja", txt: "Okulary ochronne, żel na skórę i błyski głowicy E-Light. Czujesz tylko lekkie ciepło.", img: "/media/diag/zabieg.jpg" },
    { k: "Etap 2", title: "Maska kojąca", txt: "Na koniec maska, która uspokaja skórę i przyspiesza regenerację. Wracasz do swoich zajęć od razu.", img: "/media/zabiegi/naczynka/po.jpg" },
  ],
  series: {
    note: "Zwykle potrzeba kilku zabiegów. Ich liczba zależy od nasilenia zmian i miejsca.",
    title: "Efekt buduje seria",
    steps: [
      { k: "1. zabieg", when: "Start", txt: "Najbardziej widoczne naczynka bledną, część znika od razu.", lvl: 1 },
      { k: "2. zabieg", when: "po 3–4 tygodniach", txt: "Zamykamy kolejne naczynka, rumień wyraźnie słabnie.", lvl: .55 },
      { k: "3. zabieg", when: "po 3–4 tygodniach", txt: "Widoczny efekt serii. Przy silnych zmianach seria to 5 zabiegów.", lvl: .22 },
      { k: "Utrzymanie", when: "raz na jakiś czas", txt: "Zamknięte naczynka nie wracają. Gdy z czasem pojawią się nowe, wystarczy pojedynczy zabieg.", lvl: .06 },
    ],
    packs: [["Pakiet 3 zabiegi", "−20%"], ["Pakiet 5 zabiegów", "−25%"]],
  },
  device: {
    name: "E-Light IPL+RF", img: "/media/zabiegi/naczynka/sprzet.jpg",
    txt: "Łączy światło IPL z radiofrekwencją. Światło zamyka naczynka, a radiofrekwencja wspiera regenerację skóry. Parametry ustawiamy osobno dla każdej skóry.",
    chips: ["Światło IPL", "Radiofrekwencja", "Indywidualne parametry"],
  },
  safety: {
    no: ["Ciąża i karmienie piersią", "Świeża opalenizna lub solarium", "Leki światłouczulające, np. retinoidy doustne", "Aktywne stany zapalne i infekcje w miejscu zabiegu", "Padaczka i choroby nowotworowe"],
    prep: ["Unikaj opalania przed zabiegiem, latem też możesz go zrobić", "Przyjdź bez makijażu w okolicy zabiegu", "Po zabiegu chroń skórę filtrem SPF każdego dnia", "Raz na jakiś czas zabieg przypominający"],
  },
  price: {
    from: "od 249 zł", note: "Cena za jeden zabieg. Pakiet 3 zabiegów taniej o 20%, pakiet 5 zabiegów taniej o 25%.",
    list: [["Pojedyncze naczynko", "249 zł"], ["Nos", "399 zł"], ["Policzki", "399 zł"], ["Broda", "399 zł"], ["Twarz", "499 zł"], ["Szyja", "499 zł"], ["Dekolt", "499 zł"]],
  },
  knowledge: {
    lead: "Fakty z badań nad zamykaniem naczynek światłem IPL.",
    list: [
      { stat: { v: "82%", l: "osób miało mniej naczynek jeszcze 4 lata po serii" }, q: "Czy efekt jest trwały?", a: [
        "W badaniu na twarzy, szyi i dekolcie po 4 latach poprawę naczynek nadal miało 82% osób. Zamknięte naczynko nie wraca, ale z czasem mogą pojawić się nowe.",
      ], src: [{ label: "Rejuvenation of photoaged skin: 5 years results with IPL, Dermatol Surg 2002", href: "https://pubmed.ncbi.nlm.nih.gov/12472489/" }] },
      { stat: { v: "Rumień", l: "słabnie po IPL w większości badań nad trądzikiem różowatym" }, q: "Czy pomaga przy kuperozie i różowatym?", a: [
        "Przegląd badań pokazał, że IPL zmniejsza rumień i rozszerzone naczynka u osób z trądzikiem różowatym, a skutki uboczne są przejściowe.",
      ], src: [{ label: "Efficacy and safety of IPL in rosacea: a systematic review, IJDVL 2024", href: "https://ijdvl.com/efficacy-and-safety-of-intense-pulsed-light-in-rosacea-a-systematic-review/" }] },
      { stat: { v: "3–8 tyg.", l: "przerwy między zabiegami w badaniach nad naczynkami" }, q: "Dlaczego nie co tydzień?", a: [
        "Organizm potrzebuje kilku tygodni, żeby usunąć zamknięte naczynko. Dopiero wtedy widać, które trzeba jeszcze domknąć.",
      ], src: [{ label: "Intense pulsed light: a review, J Clin Aesthet Dermatol 2012", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3390232" }] },
    ],
  },
  related: [
    { name: "Trądzik i trądzik różowaty", for: "Stany zapalne, rumień, plecy", img: "/media/kategorie/laser/tradzik.jpg", href: "/laseroterapia/tradzik" },
    { name: "Fotoodmładzanie", for: "Koloryt, jędrność, szyja i dekolt", img: "/media/kategorie/laser/fotoodmladzanie.jpg", href: "/laseroterapia/fotoodmladzanie" },
    { name: "Usuwanie przebarwień", for: "Plamy słoneczne, dłonie i dekolt", img: "/media/kategorie/laser/przebarwienia.jpg", href: "/laseroterapia/usuwanie-przebarwien" },
    { name: "Depilacja laserowa SHR", for: "Pachy, bikini, nogi, twarz", img: "/media/cards/depilacja.jpg", href: "/laseroterapia/depilacja-laserowa" },
  ],
  who: { name: "Julia Płackowska", role: "Specjalistka laseroterapii", img: "/media/team/julia.jpg" },
  faq: [
    { q: "Czy zabieg boli?", a: "Zabieg jest prawie bezbolesny. Czujesz lekkie ciepło w miejscu błysku, a na koniec maska koi skórę." },
    { q: "Ile zabiegów potrzebuję?", a: "Zwykle kilka. Liczbę dobieramy po ocenie skóry, zależy od nasilenia zmian i miejsca. Dlatego proponujemy pakiety 3 i 5 zabiegów." },
    { q: "Czy naczynka wrócą?", a: "Zamknięte naczynko nie wraca w tym samym miejscu. Z czasem mogą pojawić się nowe, dlatego co jakiś czas warto zrobić zabieg przypominający." },
    { q: "Czy mogę zrobić zabieg latem?", a: "Tak, jeśli skóra nie jest świeżo opalona. Po zabiegu chroń ją filtrem SPF." },
    { q: "Ile kosztuje zabieg?", a: "Od 249 zł za pojedyncze naczynko do 499 zł za twarz, szyję lub dekolt. W pakiecie 3 zabiegów płacisz 20% mniej, w pakiecie 5 zabiegów 25% mniej." },
    { q: "Jak długo utrzymuje się efekt?", a: "Zamknięte naczynko nie wraca w tym samym miejscu. Z czasem mogą pojawić się nowe, wtedy wystarczy pojedynczy zabieg przypominający. Codzienny filtr SPF pomaga utrzymać efekt." },
  ],
};

/** Depilacja laserowa SHR — treść ze starej podstrony prive-club.pl/laseroterapia/depilacja-laserowa/ (12.2026):
    urządzenie, partie, przebieg, efekt, ceny z pakietami, FAQ. Uzupełnione ze źródeł naukowych (podane w knowledge.src):
    cykl wzrostu włosa, odstępy, przeciwwskazania, przygotowanie (na starej stronie ich nie ma). */
export const DEPILACJA: Treatment = {
  slug: "depilacja-laserowa", cat: "Laseroterapia", catHref: "/laseroterapia",
  name: "Depilacja laserowa", nameEm: "SHR",
  promise: "Mniej golenia, podrażnień i wrastających włosów. Depilacja SHR Epil Motion™ dla kobiet i mężczyzn, na małe i duże partie ciała.",
  video: { title: "Depilacja laserowa SHR", poster: "/media/zabiegi/depilacja/film.jpg", dur: "0:45" },
  facts: [
    { k: "Odczucia", v: "lekkie ciepło" },
    { k: "Seria", v: "pakiety 6–24" },
    { k: "Rekonwalescencja", v: "bez przerwy" },
    { k: "Cena", v: "od 199 zł" },
  ],
  problemsLead: "Częste golenie podrażnia skórę, a włosy wrastają. Po serii włosy odrastają wolniej, są cieńsze i rzadsze, a skóra gładsza.",
  problems: [
    { name: "Pachy", img: "/media/zabiegi/depilacja/p-pachy.jpg", txt: "Ciemny cień i podrażnienia już dzień po goleniu." },
    { name: "Bikini", img: "/media/zabiegi/depilacja/p-bikini.jpg", txt: "Wrastające włoski i krostki po goleniu." },
    { name: "Nogi", img: "/media/zabiegi/depilacja/p-nogi.jpg", txt: "Golenie co kilka dni, a włosy i tak szybko odrastają." },
    { name: "Twarz", img: "/media/zabiegi/depilacja/p-twarz.jpg", txt: "Wąsik, broda i baczki, z parametrami dla delikatnej skóry." },
  ],
  ba: [
    { img: "/media/zabiegi/depilacja/ba-pachy.jpg", title: "Pachy" },
    { img: "/media/zabiegi/depilacja/ba-bikini.jpg", title: "Bikini", tb: true },
    { img: "/media/zabiegi/depilacja/ba-nogi.jpg", title: "Nogi" },
    { img: "/media/zabiegi/depilacja/ba-lydki.jpg", title: "Łydki", tb: true },
    { img: "/media/zabiegi/depilacja/ba-pacha.jpg", title: "Pacha" },
    { img: "/media/zabiegi/depilacja/ba-brzuch.jpg", title: "Linia brzucha", tb: true },
  ],
  how: {
    art: "shr",
    intro: "Depilację wykonujemy urządzeniem SHR Epil Motion™. Pracujemy na pachach, bikini, nogach, twarzy, plecach, karku i klatce piersiowej.",
    lead: "Głowica przesuwa się po skórze i nagrzewa mieszki stopniowo, wieloma krótkimi impulsami. Osłabiony mieszek produkuje coraz cieńszy włos albo przestaje go produkować. Parametry dobieramy do skóry, partii ciała i rodzaju owłosienia.",
    points: ["Mieszek nagrzewa się stopniowo, więc zabieg jest komfortowy", "Dla kobiet i mężczyzn, na małe i duże partie", "Parametry dopasowane do skóry i włosa"],
  },
  visit: [
    { k: "Przed", title: "Konsultacja", txt: "Specjalistka ocenia skórę i owłosienie, sprawdza przeciwwskazania i dobiera parametry.", img: "/media/zabiegi/depilacja/v-konsultacja.jpg" },
    { k: "Etap 1", title: "Przygotowanie skóry", txt: "Partia jest ogolona. Zakładamy okulary ochronne i nakładamy żel, po którym przesuwa się głowica.", img: "/media/zabiegi/depilacja/v-zabieg.jpg" },
    { k: "Etap 2", title: "Głowica w ruchu", txt: "Głowica przesuwa się po skórze, a mieszki nagrzewają się stopniowo. Czujesz ciepło. Po zabiegu wracasz do swoich zajęć.", img: "/media/zabiegi/depilacja/v-panowie.jpg" },
  ],
  series: {
    kind: "hair",
    note: "Efekt buduje seria. Liczbę zabiegów dobieramy do skóry, koloru włosa i partii ciała.",
    title: "Dlaczego to seria",
    cycleNote: "Światło działa tylko na włosy w fazie wzrostu. Przełącz kolejne zabiegi i zobacz, co dzieje się z mieszkami.",
    steps: [],
    packs: [["Pakiet 6", "do −38%"], ["Pakiet 24", "−56%"]],
  },
  device: {
    name: "SHR Epil Motion™", img: "/media/zabiegi/depilacja/sprzet.jpg",
    txt: "Depilacja metodą SHR: zamiast pojedynczych mocnych błysków głowica w ciągłym ruchu nagrzewa mieszki stopniowo. Dzięki temu zabieg jest komfortowy, a parametry ustawiamy osobno dla każdej skóry i każdego włosa.",
    chips: ["Głowica w ruchu", "Stopniowe nagrzewanie", "Kobiety i mężczyźni"],
  },
  safety: {
    no: ["Ciąża i karmienie piersią", "Świeża opalenizna, solarium lub samoopalacz", "Leki światłouczulające, np. izotretynoina w ostatnich 6 miesiącach", "Stany zapalne, infekcje lub opryszczka w miejscu zabiegu", "Skłonność do bliznowców", "Padaczka i choroby nowotworowe"],
    prep: ["Ogól partię dzień przed zabiegiem", "Od 4 tygodni przed serią bez wosku, pęsety i depilatora", "Unikaj słońca i solarium, latem chroń skórę filtrem SPF", "Między zabiegami gol się tylko maszynką"],
  },
  price: {
    from: "od 199 zł", note: "Cena zależy od partii ciała. Bikini pełne ze szparą pośladkową gratis, brzuch cały z linią brzucha gratis.",
    list: [],
    picker: [
      { label: "349", zones: ["Pachy", "bikini pełne", "uda", "łydki", "pośladki", "szpara pośladkowa", "cała twarz", "ramiona", "przedramiona z dłonią", "brzuch", "klatka piersiowa", "plecy"],
        packs: [{ n: 1, price: 349 }, { n: 6, price: 1299 }, { n: 12, price: 2299 }, { n: 18, price: 2999 }, { n: 24, price: 3699 }] },
      { label: "199", zones: ["Wąsik", "broda", "baczki", "szyja", "kark", "okolice brodawek"],
        packs: [{ n: 1, price: 199 }, { n: 6, price: 776 }] },
    ],
  },
  knowledge: {
    lead: "Fakty z badań nad depilacją światłem, które tłumaczą, czego się spodziewać po serii.",
    list: [
      { stat: { v: "12 mies.", l: "trwa cykl włosa na nogach, na twarzy ok. 6 mies." }, q: "Gdzie efekt jest najtrwalszy?", a: [
        "W przeglądzie badań klinicznych najmocniejszą długotrwałą redukcję owłosienia uzyskiwano na nogach, gdzie cykl włosa jest długi. Na twarzy cykl jest krótszy, więc włosy wracają szybciej i zwykle potrzeba więcej zabiegów.",
      ], src: [{ label: "Krasniqi i in., J Cosmet Laser Ther (przegląd RCT)", href: "https://abdn.pure.elsevier.com/files/228427447/Krasniqi_etal_JCLT_Efficacy_Of_Lasers_VoR.pdf" }] },
      { stat: { v: "Redukcja", l: "a nie usunięcie włosów raz na zawsze" }, q: "Czy depilacja jest trwała?", a: [
        "Światło trwale osłabia mieszki, ale część włosów może z czasem wrócić, cieńsza i jaśniejsza. Dlatego po serii zdarzają się pojedyncze zabiegi przypominające.",
      ], src: [{ label: "StatPearls: Laser Hair Removal, NCBI", href: "https://www.ncbi.nlm.nih.gov/books/NBK507861" }, { label: "prive-club.pl, FAQ depilacji", href: "https://prive-club.pl/laseroterapia/depilacja-laserowa/" }] },
      { stat: { v: "Ciemny włos", l: "najlepiej przewodzi energię do mieszka" }, q: "Czy zadziała na mój włos?", a: [
        "Światło trafia w barwnik włosa. Najlepiej reagują włosy ciemne i grube. Bardzo jasne, siwe, rude i cienkie reagują słabiej. Ocenimy to na konsultacji.",
      ], src: [{ label: "prive-club.pl, FAQ depilacji", href: "https://prive-club.pl/laseroterapia/depilacja-laserowa/" }] },
      { stat: { v: "Maszynka", l: "jedyny sposób usuwania włosów między zabiegami" }, q: "Dlaczego bez wosku i pęsety?", a: [
        "Wosk i pęseta wyrywają włos razem z cebulką, a to w nią celuje światło. Bez niej mieszek nie zareaguje na zabieg. Maszynka zostawia cebulkę na miejscu.",
      ], src: [{ label: "Guidelines for laser hair removal, J Cosmet Laser Ther 2008", href: "https://pubmed.ncbi.nlm.nih.gov/18330795/" }] },
    ],
  },
  related: [
    { name: "Zamykanie naczynek", for: "Pajączki, rumień i kuperoza", img: "/media/cards/peelingi-laser.jpg", href: "/laseroterapia/zamykanie-naczynek" },
    { name: "Usuwanie przebarwień", for: "Plamy słoneczne, dłonie i dekolt", img: "/media/kategorie/laser/przebarwienia.jpg", href: "/laseroterapia/usuwanie-przebarwien" },
    { name: "Trądzik i trądzik różowaty", for: "Stany zapalne, rumień, plecy", img: "/media/kategorie/laser/tradzik.jpg", href: "/laseroterapia/tradzik" },
    { name: "Fotoodmładzanie", for: "Koloryt, jędrność, szyja i dekolt", img: "/media/kategorie/laser/fotoodmladzanie.jpg", href: "/laseroterapia/fotoodmladzanie" },
  ],
  who: { name: "Zespół Privé", role: "Specjalistki laseroterapii", img: "/media/team/julia.jpg" },
  faq: [
    { q: "Czy depilacja laserowa jest trwała?", a: "Daje długotrwałą redukcję owłosienia, ale efekt zależy od organizmu. Niektórym osobom po serii potrzebne są pojedyncze zabiegi przypominające." },
    { q: "Ile zabiegów potrzebuję?", a: "Zwykle serię. Liczbę dobieramy do skóry, koloru włosa i partii ciała. Dlatego proponujemy pakiety 6, 12, 18 i 24 zabiegów." },
    { q: "Co ile robi się zabiegi?", a: "Co 4–8 tygodni, zależnie od partii: na twarzy częściej, na ciele rzadziej. Dokładny plan ustalamy na konsultacji." },
    { q: "Czy mogę się golić między zabiegami?", a: "Tak, maszynką. Nie używaj wosku, pęsety ani depilatora, bo wyrywają włos razem z cebulką, na którą działa światło." },
    { q: "Czy zabieg boli?", a: "Jest prawie bezbolesny. Głowica nagrzewa mieszki stopniowo, więc czujesz ciepło, a nie mocne ukłucia." },
    { q: "Czy mogę zrobić zabieg latem?", a: "Tak, jeśli skóra nie jest świeżo opalona. Stosuj filtr przeciwsłoneczny. Ostateczną decyzję podejmuje kosmetolog." },
    { q: "Czy depilacja działa na jasne włosy?", a: "Najlepiej reagują włosy ciemne i grube. Bardzo jasne, siwe, rude i cienkie reagują słabiej. Ocenimy to na konsultacji." },
    { q: "Czy depilacja jest dla mężczyzn?", a: "Tak. Panowie najczęściej depilują plecy, kark, klatkę piersiową, brzuch, pachy i ramiona." },
    { q: "Jak długo utrzymuje się efekt?", a: "Depilacja SHR daje długotrwałą redukcję owłosienia. Efekt zależy od koloru i grubości włosa, typu skóry i hormonów. Części osób po serii wystarczą pojedyncze zabiegi przypominające." },
  ],
};

/* Wspólne dla zabiegów E-Light (IPL + RF): urządzenie, przeciwwskazania, przygotowanie, karty „Zobacz też”. */
const ELIGHT_DEVICE = (img: string) => ({
  name: "E-Light IPL+RF", img,
  txt: "Łączy światło IPL z falą radiową RF. Światło trafia w barwnik, naczynka lub zmiany zapalne, a radiofrekwencja wspiera regenerację skóry. Parametry ustawiamy osobno dla każdej skóry.",
  chips: ["Światło IPL", "Radiofrekwencja", "Indywidualne parametry"],
});
const ELIGHT_NO = ["Ciąża i karmienie piersią", "Świeża opalenizna, solarium lub samoopalacz", "Leki światłouczulające, np. izotretynoina w ostatnich 6 miesiącach", "Aktywne infekcje i opryszczka w miejscu zabiegu", "Padaczka i choroby nowotworowe"];
const LASER_REL = {
  depilacja: { name: "Depilacja laserowa SHR", for: "Pachy, bikini, nogi, twarz", img: "/media/cards/depilacja.jpg", href: "/laseroterapia/depilacja-laserowa" },
  naczynka: { name: "Zamykanie naczynek", for: "Pajączki, rumień i kuperoza", img: "/media/cards/peelingi-laser.jpg", href: "/laseroterapia/zamykanie-naczynek" },
  przebarwienia: { name: "Usuwanie przebarwień", for: "Plamy słoneczne, dłonie i dekolt", img: "/media/kategorie/laser/przebarwienia.jpg", href: "/laseroterapia/usuwanie-przebarwien" },
  tradzik: { name: "Trądzik i trądzik różowaty", for: "Stany zapalne, rumień, plecy", img: "/media/kategorie/laser/tradzik.jpg", href: "/laseroterapia/tradzik" },
  foto: { name: "Fotoodmładzanie", for: "Koloryt, jędrność, szyja i dekolt", img: "/media/kategorie/laser/fotoodmladzanie.jpg", href: "/laseroterapia/fotoodmladzanie" },
};
const VISIT_MASK = { k: "Etap 2", title: "Maska kojąca", txt: "Na koniec maska, która uspokaja skórę i przyspiesza regenerację. Wracasz do swoich zajęć od razu.", img: "/media/zabiegi/naczynka/po.jpg" };

/** Usuwanie przebarwień — treść ze starej podstrony prive-club.pl/laseroterapia/usuwanie-przebarwien/ (12.2026):
    rodzaje przebarwień, przebieg, ceny i pakiety, FAQ. Uzupełnione ze źródeł (knowledge.src): co dzieje się z plamą
    po zabiegu, liczba zabiegów, ostuda, przeciwwskazania. */
export const PRZEBARWIENIA: Treatment = {
  slug: "usuwanie-przebarwien", cat: "Laseroterapia", catHref: "/laseroterapia",
  name: "Usuwanie", nameEm: "przebarwień",
  promise: "Plamy posłoneczne, potrądzikowe i hormonalne rozjaśniają się już po pierwszej serii. Zabieg E-Light na twarz, dłonie i dekolt, bez rekonwalescencji.",
  video: { title: "Usuwanie przebarwień", poster: "/media/zabiegi/przebarwienia/film.jpg", dur: "0:25" },
  facts: [
    { k: "Odczucia", v: "lekkie ciepło" },
    { k: "Seria", v: "pakiet 3 lub 5" },
    { k: "Rekonwalescencja", v: "bez przerwy" },
    { k: "Cena", v: "od 199 zł" },
  ],
  problemsTitle: ["Jakie przebarwienia", "usuwamy"],
  problemsLead: "Rodzaj przebarwienia decyduje o liczbie zabiegów. Ocenimy go na konsultacji.",
  problems: [
    { name: "Posłoneczne", img: "/media/zabiegi/przebarwienia/p-sloneczne.jpg", txt: "Plamy i piegi po latach na słońcu. Reagują najszybciej." },
    { name: "Na dłoniach", img: "/media/zabiegi/przebarwienia/p-dlonie.jpg", txt: "Brązowe plamy na grzbietach dłoni, które dodają lat." },
    { name: "Potrądzikowe", img: "/media/zabiegi/przebarwienia/p-potradzikowe.jpg", txt: "Ślady, które zostały po wygojonych wypryskach." },
    { name: "Hormonalne", img: "/media/zabiegi/przebarwienia/p-ostuda.jpg", txt: "Ostuda (melasma). Wymaga ostrożnych parametrów i ochrony przed słońcem." },
  ],
  ba: [
    { img: "/media/zabiegi/przebarwienia/ba-twarz.jpg", title: "Plamy na twarzy" },
    { img: "/media/zabiegi/przebarwienia/ba-dlonie.jpg", title: "Dłonie" },
    { img: "/media/zabiegi/przebarwienia/ba-czolo.jpg", title: "Czoło", tb: true },
    { img: "/media/zabiegi/dermapen/ba-blizny.jpg", title: "Skóra po trądziku" },
    { img: "/media/zabiegi/przebarwienia/ba-dlon.jpg", title: "Plamy na dłoniach" },
    { img: "/media/zabiegi/przebarwienia/ba-blizna.jpg", title: "Przebarwienie na bliźnie", tb: true },
  ],
  how: {
    art: "ipl", target: "pigment",
    intro: "Przebarwienia usuwamy urządzeniem E-Light, które łączy światło IPL z falą radiową RF. Pracujemy na twarzy, czole, policzkach, dłoniach i dekolcie.",
    lead: "Barwnik w plamie pochłania energię światła i rozpada się. W kolejnych dniach plama ciemnieje, złuszcza się drobnymi strupkami i stopniowo znika, a koloryt skóry się wyrównuje.",
    points: ["Działa tylko na barwnik, zdrowa skóra zostaje nienaruszona", "Bez blizn i długiego gojenia", "Efekt narasta z każdym zabiegiem serii"],
  },
  visit: [
    { k: "Przed", title: "Ocena przebarwień", txt: "Specjalistka ocenia rodzaj i głębokość przebarwień, sprawdza przeciwwskazania i dobiera parametry.", img: "/media/diag/analiza.jpg" },
    { k: "Etap 1", title: "Światło i fala radiowa", txt: "Okulary ochronne, żel na skórę i błyski głowicy E-Light na plamy. Czujesz lekkie ciepło.", img: "/media/zabiegi/przebarwienia/v-zabieg.jpg" },
    VISIT_MASK,
  ],
  series: {
    kind: "after",
    note: "Zwykle potrzeba kilku zabiegów. Ich liczba zależy od rodzaju, głębokości i liczby przebarwień.",
    title: "Co dzieje się z plamą po zabiegu",
    labTitle: ["Co dzieje się z plamą", "po zabiegu"],
    cycleNote: "Ciemniejsza plama w pierwszych dniach to dobry znak. Tak wygląda droga od zabiegu do wyrównanego kolorytu.",
    labNote: "Ilustracja poglądowa. Tempo złuszczania zależy od skóry i rodzaju przebarwienia.",
    steps: [], packs: [["Pakiet 3", "−20%"], ["Pakiet 5", "−25%"]],
    days: [
      { k: "Dzień 0", title: "Zaraz po zabiegu", txt: "Skóra może być lekko zaróżowiona. Maska kojąca uspokaja ją jeszcze w gabinecie." },
      { k: "Dni 1–3", title: "Plama ciemnieje", txt: "Barwnik, który pochłonął światło, wychodzi ku powierzchni. Przebarwienie wygląda na ciemniejsze niż przed zabiegiem." },
      { k: "Dni 4–10", title: "Złuszczanie", txt: "Plama zamienia się w drobne strupki jak fusy kawy i sama się złuszcza. Nie zdrapuj ich i chroń skórę filtrem." },
      { k: "2–3 tyg.", title: "Jaśniejsza skóra", txt: "Pod spodem jest jaśniejsza skóra. Większe i głębsze plamy bledną z każdym kolejnym zabiegiem." },
      { k: "Po serii", title: "Wyrównany koloryt", txt: "Przebarwienia są rozjaśnione, a koloryt wyrównany. Codzienny filtr SPF chroni przed nowymi plamami." },
    ],
  },
  device: ELIGHT_DEVICE("/media/zabiegi/przebarwienia/sprzet.jpg"),
  safety: {
    no: ELIGHT_NO,
    prep: ["Od 4 tygodni przed zabiegiem bez opalania i samoopalacza", "Przyjdź bez makijażu w okolicy zabiegu", "Strupków po zabiegu nie zdrapuj, złuszczą się same", "Codziennie stosuj filtr SPF 50"],
  },
  price: {
    from: "od 199 zł", note: "Cena za jeden zabieg. Pakiet 3 zabiegów taniej o 20%, pakiet 5 zabiegów taniej o 25%.",
    list: [["Pojedyncze przebarwienie", "199 zł"], ["Policzki", "399 zł"], ["Czoło", "399 zł"], ["Dłonie", "399 zł"], ["Twarz", "499 zł"], ["Dekolt", "499 zł"]],
  },
  knowledge: {
    lead: "Fakty z badań nad usuwaniem przebarwień światłem, które tłumaczą, czego się spodziewać.",
    list: [
      { stat: { v: "7–10 dni", l: "tyle trwa złuszczanie się przebarwienia po zabiegu" }, q: "Dlaczego plama najpierw ciemnieje?", a: [
        "Barwnik, który pochłonął światło, wychodzi ku powierzchni skóry i tworzy drobne strupki. Złuszczają się same w ciągu 7–10 dni, a pod nimi jest jaśniejsza skóra.",
      ], src: [{ label: "Treatment of Melasma and the Use of IPL: A Review, J Drugs Dermatol 2012", href: "https://jddonline.com/articles/treatment-of-melasma-and-the-use-of-intense-pulsed-light-a-review-S1545961612P1316X/" }] },
      { stat: { v: "3–5", l: "zabiegów w badaniu nad plamami słonecznymi i piegami" }, q: "Ile zabiegów potrzeba?", a: [
        "W badaniu klinicznym pacjenci z plamami słonecznymi i piegami mieli 3–5 zabiegów. Najlepiej reagowały piegi i małe plamy, duże plamy wymagały więcej pracy.",
      ], src: [{ label: "Clinical improvement of solar lentigines and ephelides with IPL, Dermatol Surg 2002", href: "https://pubmed.ncbi.nlm.nih.gov/12081680/" }] },
      { stat: { v: "Ostuda", l: "wymaga ostrożności, bo może wracać" }, q: "Czy ostuda też zniknie?", a: [
        "Ostuda (melasma) zależy od hormonów i słońca, a ciepło może ją nasilić. Dobieramy łagodne parametry i domową pielęgnację, a codzienny filtr jest tu warunkiem efektu.",
      ], src: [{ label: "Treatment of Melasma and the Use of IPL: A Review, J Drugs Dermatol 2012", href: "https://jddonline.com/articles/treatment-of-melasma-and-the-use-of-intense-pulsed-light-a-review-S1545961612P1316X/" }] },
      { stat: { v: "SPF 50", l: "codziennie, żeby nie pojawiły się nowe plamy" }, q: "Czy przebarwienia wrócą?", a: [
        "Usunięta plama nie wraca w tym samym miejscu, ale słońce może zrobić nowe. Dlatego po serii chronimy skórę filtrem przez cały rok.",
      ], src: [{ label: "prive-club.pl, FAQ usuwania przebarwień", href: "/laseroterapia/usuwanie-przebarwien" }] },
    ],
  },
  related: [LASER_REL.foto, LASER_REL.naczynka, LASER_REL.tradzik, LASER_REL.depilacja],
  who: { name: "Zespół Privé", role: "Specjalistki laseroterapii", img: "/media/team/julia.jpg" },
  faq: [
    { q: "Na czym polega zabieg?", a: "Technologia E-Light łączy światło IPL z falą radiową RF. Światło rozbija nadmiar barwnika w plamie, a skóra stopniowo go złuszcza." },
    { q: "Czy zabieg boli?", a: "Nie. Czujesz tylko delikatne ciepło w miejscu błysku." },
    { q: "Ile zabiegów potrzebuję?", a: "Zwykle kilka. Liczba zależy od rodzaju, głębokości i liczby przebarwień. Plan ustalamy na konsultacji." },
    { q: "Co ile robi się zabiegi?", a: "Zwykle co 3–4 tygodnie, żeby skóra zdążyła złuszczyć barwnik po poprzednim zabiegu." },
    { q: "Jakie przebarwienia można usunąć?", a: "Posłoneczne, hormonalne (ostuda, melasma), pozapalne i potrądzikowe. Ostuda wymaga ostrożnych parametrów i codziennej ochrony przed słońcem." },
    { q: "Czy mogę zrobić zabieg latem?", a: "Tak, jeśli skóra nie jest świeżo opalona. Stosuj filtr przeciwsłoneczny. Decyzję podejmuje kosmetolog po ocenie skóry." },
    { q: "Jak długo utrzymuje się efekt?", a: "Rozbity barwnik złuszcza się i nie wraca. Słońce może jednak wywołać nowe plamy, dlatego codzienny filtr SPF 50 to najlepszy sposób, żeby utrzymać efekt." },
  ],
};

/** Trądzik pospolity i różowaty — treść ze starej podstrony prive-club.pl/laseroterapia/laserowe-leczenie-tradziku-pospolitego-oraz-rozowatego/
    (12.2026): działanie na oba rodzaje, przebieg, ceny i pakiety osobno dla każdego, FAQ. Uzupełnione ze źródeł (knowledge.src). */
export const TRADZIK: Treatment = {
  slug: "tradzik", cat: "Laseroterapia", catHref: "/laseroterapia",
  name: "Trądzik i trądzik", nameEm: "różowaty",
  promise: "Mniej zmian zapalnych, krost i zaczerwienienia. Zabieg E-Light na twarz, dekolt i plecy, z parametrami dobranymi do rodzaju trądziku.",
  video: { title: "Trądzik laserem", poster: "/media/zabiegi/tradzik/film.jpg", dur: "0:25" },
  facts: [
    { k: "Odczucia", v: "lekkie ciepło" },
    { k: "Seria", v: "pakiety 3–7" },
    { k: "Rekonwalescencja", v: "bez przerwy" },
    { k: "Cena", v: "od 199 zł" },
  ],
  problemsLead: "Trądzik pospolity i różowaty wyglądają podobnie, ale światło działa w nich na co innego. Dlatego zaczynamy od analizy skóry.",
  problems: [
    { name: "Zmiany zapalne", img: "/media/zabiegi/tradzik/p-zapalne.jpg", txt: "Czerwone grudki i krosty, które nie chcą się wygoić." },
    { name: "Krosty i zaskórniki", img: "/media/zabiegi/tradzik/p-krosty.jpg", txt: "Nawracające wypryski na policzkach, czole i brodzie." },
    { name: "Rumień różowaty", img: "/media/zabiegi/tradzik/p-rumien.jpg", txt: "Zaczerwienienie i naczynka na środku twarzy." },
    { name: "Dekolt i plecy", img: "/media/zabiegi/tradzik/p-dekolt.jpg", txt: "Zmiany na ciele, których nie widać na co dzień, ale przeszkadzają." },
  ],
  ba: [
    { img: "/media/zabiegi/tradzik/ba-zapalny.jpg", title: "Trądzik zapalny" },
    { img: "/media/zabiegi/tradzik/ba-krosty.jpg", title: "Krosty na policzku", tb: true },
    { img: "/media/zabiegi/tradzik/ba-dekolt.jpg", title: "Dekolt", tb: true },
    { img: "/media/zabiegi/fotoodmladzanie/ba-koloryt.jpg", title: "Koloryt i przebarwienia" },
    { img: "/media/zabiegi/ross/ba-twarz.jpg", title: "Cała twarz" },
    { img: "/media/zabiegi/biore/ba-policzek.jpg", title: "Policzek", tb: true },
  ],
  how: {
    art: "ipl", target: "acne",
    intro: "Trądzik leczymy urządzeniem E-Light, które łączy światło IPL z falą radiową RF. Pracujemy na twarzy, dekolcie i plecach.",
    lead: "Przy trądziku pospolitym światło ogranicza bakterie i stan zapalny w mieszkach. Przy różowatym trafia w rozszerzone naczynka i zmniejsza rumień. Parametry dobieramy do rodzaju trądziku i typu skóry.",
    points: ["Ogranicza stan zapalny i bakterie", "Wyrównuje koloryt i ślady potrądzikowe", "Bez rekonwalescencji i bez blizn"],
  },
  visit: [
    { k: "Przed", title: "Analiza skóry", txt: "Przed serią badamy skórę na analizatorze, rozpoznajemy rodzaj trądziku i ustalamy plan.", img: "/media/zabiegi/tradzik/v-analiza.jpg" },
    { k: "Etap 1", title: "Światło i fala radiowa", txt: "Okulary ochronne, żel na skórę i błyski głowicy E-Light na zmiany trądzikowe. Czujesz lekkie ciepło.", img: "/media/zabiegi/tradzik/v-zabieg.jpg" },
    VISIT_MASK,
  ],
  series: {
    kind: "acne",
    note: "Zwykle potrzebna jest seria. Jej długość zależy od rodzaju i nasilenia zmian.",
    title: "Dwa trądziki, dwa cele światła",
    labTitle: ["Dwa trądziki,", "dwa cele światła"],
    cycleNote: "Pospolity i różowaty wyglądają podobnie, ale światło działa w nich na co innego. Wybierz swój i zobacz, czego się spodziewać.",
    steps: [], packs: [],
    modes: [
      { key: "pospolity", name: "Pospolity", spots: [{ x: 37, y: 33, t: "Stan zapalny" }, { x: 28, y: 64, t: "Grudki i krosty" }, { x: 80, y: 48, t: "Ślady po zmianach" }],
        signs: "Zaskórniki, grudki i krosty, często z przebarwieniami po wygojonych zmianach.",
        light: "Ogranicza bakterie i stan zapalny w mieszkach, zmniejsza zmiany zapalne i wyrównuje koloryt.",
        series: "Pakiet 5 zabiegów −15%, pakiet 7 zabiegów −25%.", price: "od 199 zł", zones: "twarz 199 zł, dekolt 199 zł, plecy 249 zł" },
      { key: "rozowaty", name: "Różowaty", spots: [{ x: 24, y: 60, t: "Rumień" }, { x: 36, y: 51, t: "Naczynka" }],
        signs: "Rumień, pajączki i grudki na środkowej części twarzy, skłonność do nagłych zaczerwienień.",
        light: "Trafia w rozszerzone naczynka, zmniejsza rumień i uspokaja skórę.",
        series: "Pakiet 3 zabiegów −20%, pakiet 5 zabiegów −25%.", price: "499 zł", zones: "twarz" },
    ],
  },
  device: ELIGHT_DEVICE("/media/zabiegi/naczynka/sprzet.jpg"),
  safety: {
    no: [...ELIGHT_NO.slice(0, 2), "Izotretynoina (leczenie trądziku tabletkami) w ostatnich 6 miesiącach", ...ELIGHT_NO.slice(3)],
    prep: ["Od 4 tygodni przed zabiegiem bez opalania", "Przyjdź bez makijażu w okolicy zabiegu", "Nie wyciskaj zmian przed zabiegiem i po nim", "Codziennie stosuj filtr SPF"],
  },
  price: {
    from: "od 199 zł", note: "Trądzik pospolity: pakiet 5 zabiegów −15%, pakiet 7 zabiegów −25%. Trądzik różowaty: pakiet 3 zabiegów −20%, pakiet 5 zabiegów −25%.",
    list: [["Trądzik pospolity: twarz", "199 zł"], ["Trądzik pospolity: dekolt", "199 zł"], ["Trądzik pospolity: plecy", "249 zł"], ["Trądzik różowaty: twarz", "499 zł"]],
  },
  knowledge: {
    lead: "Fakty z badań nad leczeniem trądziku światłem.",
    list: [
      { stat: { v: "Rumień", l: "i naczynka słabną po IPL w większości badań nad trądzikiem różowatym" }, q: "Czy światło pomaga na trądzik różowaty?", a: [
        "Przegląd badań pokazał, że w większości z nich IPL zmniejszało rumień i rozszerzone naczynka, a skutki uboczne były przejściowe.",
      ], src: [{ label: "Efficacy and safety of IPL in rosacea: a systematic review, IJDVL 2024", href: "https://ijdvl.com/efficacy-and-safety-of-intense-pulsed-light-in-rosacea-a-systematic-review/" }] },
      { stat: { v: "Bakterie", l: "trądzikowe są wrażliwe na światło" }, q: "Jak światło działa na krosty?", a: [
        "Bakterie odpowiedzialne za trądzik wytwarzają barwniki, które pochłaniają światło. To osłabia bakterie i wycisza stan zapalny w mieszkach.",
      ], src: [{ label: "Emerging lasers and light-based therapies in the management of acne, Lasers Med Sci 2024", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11438631/" }] },
      { stat: { v: "Ślady", l: "po trądziku też bledną: zaczerwienienia i przebarwienia" }, q: "Co ze śladami po wypryskach?", a: [
        "Światło działa też na czerwone i brązowe ślady po wygojonych zmianach, więc skóra wyrównuje koloryt razem z leczeniem trądziku.",
      ], src: [{ label: "IPL improves acne-induced post-inflammatory erythema and hyperpigmentation, Dermatol Ther 2022", href: "https://www.informahealthcare.com/doi/ref/10.2147/CCID.S419743" }] },
      { stat: { v: "Analiza", l: "skóry przed serią decyduje o planie" }, q: "Skąd wiadomo, który to trądzik?", a: [
        "Przed serią badamy skórę na analizatorze. Pospolity i różowaty wymagają innych parametrów, innej liczby zabiegów i innej pielęgnacji w domu.",
      ], src: [{ label: "prive-club.pl, przebieg zabiegu", href: "https://prive-club.pl/laseroterapia/laserowe-leczenie-tradziku-pospolitego-oraz-rozowatego/" }] },
    ],
  },
  related: [LASER_REL.naczynka, LASER_REL.przebarwienia, LASER_REL.foto, LASER_REL.depilacja],
  who: { name: "Zespół Privé", role: "Specjalistki laseroterapii", img: "/media/team/julia.jpg" },
  faq: [
    { q: "Na czym polega laserowe leczenie trądziku?", a: "Zabieg E-Light łączy światło IPL z falą radiową RF. Ogranicza stan zapalny, redukuje bakterie i wyrównuje koloryt. Pomaga przy trądziku pospolitym i różowatym." },
    { q: "Czym różni się trądzik pospolity od różowatego?", a: "Pospolity to zaskórniki, grudki i krosty. Różowaty to rumień, pajączki i grudki na środkowej części twarzy. Światło pomaga w obu, ale działa w nich na co innego." },
    { q: "Czy zabieg boli?", a: "Jest niemal bezbolesny. Czujesz tylko delikatne ciepło." },
    { q: "Ile zabiegów potrzebuję?", a: "Zwykle serię. Liczba zależy od rodzaju i nasilenia zmian. Plan ustalamy po analizie skóry." },
    { q: "Czy mogę łączyć zabieg z leczeniem u dermatologa?", a: "Często tak, ale powiedz nam o wszystkich lekach i kremach. Po izotretynoinie zabieg robimy dopiero po 6 miesiącach." },
    { q: "Czy mogę zrobić zabieg latem?", a: "Tak, jeśli skóra nie jest opalona i stosujesz filtr przeciwsłoneczny. Decyzję podejmuje kosmetolog." },
    { q: "Jak długo utrzymuje się efekt?", a: "Efekt zależy od rodzaju i nasilenia trądziku. Zmiany mogą wracać, np. przy wahaniach hormonów, dlatego pomaga dobrana pielęgnacja domowa i zabiegi przypominające." },
  ],
};

/** Fotoodmładzanie — treść ze starej podstrony prive-club.pl/laseroterapia/fotoodmladzanie/ (12.2026): problemy,
    przebieg, ceny 499/599/699 i pakiety, FAQ. Uzupełnione ze źródeł (knowledge.src). */
export const FOTOODMLADZANIE: Treatment = {
  slug: "fotoodmladzanie", cat: "Laseroterapia", catHref: "/laseroterapia",
  name: "Foto", nameEm: "odmładzanie",
  promise: "Wyrównany koloryt, mniej przebarwień i zaczerwienień, gładsza i gęstsza skóra. Zabieg E-Light na twarz, szyję i dekolt, bez rekonwalescencji.",
  video: { title: "Fotoodmładzanie", poster: "/media/zabiegi/fotoodmladzanie/film.jpg", dur: "0:32" },
  facts: [
    { k: "Odczucia", v: "lekkie ciepło" },
    { k: "Seria", v: "pakiet 3 lub 5" },
    { k: "Rekonwalescencja", v: "bez przerwy" },
    { k: "Cena", v: "od 499 zł" },
  ],
  problemsLead: "Jeden zabieg działa na kilka oznak zmęczonej skóry naraz: koloryt, zaczerwienienia, drobne zmarszczki i blask.",
  problems: [
    { name: "Nierówny koloryt", img: "/media/zabiegi/fotoodmladzanie/p-koloryt.jpg", txt: "Przebarwienia i plamy, przez które skóra wygląda na zmęczoną." },
    { name: "Zaczerwienienia", img: "/media/zabiegi/fotoodmladzanie/p-rumien.jpg", txt: "Rumień i rozszerzone naczynka na policzkach i nosie." },
    { name: "Drobne zmarszczki", img: "/media/zabiegi/fotoodmladzanie/p-zmarszczki.jpg", txt: "Pierwsze linie i utrata gęstości skóry." },
    { name: "Brak blasku", img: "/media/zabiegi/fotoodmladzanie/p-blask.jpg", txt: "Szara, matowa skóra po latach słońca i stresu." },
  ],
  ba: [
    { img: "/media/zabiegi/fotoodmladzanie/ba-koloryt.jpg", title: "Koloryt i przebarwienia" },
    { img: "/media/zabiegi/fotoodmladzanie/ba-plamy.jpg", title: "Plamy na policzku", tb: true },
    { img: "/media/zabiegi/mangol/ba-twarz.jpg", title: "Skóra twarzy" },
    { img: "/media/zabiegi/ross/ba-policzki.jpg", title: "Rumień na policzkach" },
  ],
  how: {
    art: "ipl", target: "rejuv",
    intro: "Fotoodmładzanie wykonujemy urządzeniem E-Light, które łączy światło IPL z falą radiową RF. Pracujemy na twarzy, szyi i dekolcie.",
    lead: "Jeden błysk działa na kilka celów naraz: rozjaśnia barwnik, obkurcza drobne naczynka i podgrzewa skórę właściwą, co pobudza ją do odbudowy kolagenu. Parametry dobieramy do fototypu i kondycji skóry.",
    points: ["Wyrównuje koloryt i redukuje zaczerwienienia", "Pobudza produkcję kolagenu", "Bez rekonwalescencji"],
  },
  visit: [
    { k: "Przed", title: "Ocena skóry", txt: "Specjalistka ocenia kondycję i fototyp skóry, sprawdza przeciwwskazania i ustala plan serii.", img: "/media/diag/analiza.jpg" },
    { k: "Etap 1", title: "Światło i fala radiowa", txt: "Okulary ochronne, żel na skórę i błyski głowicy E-Light na całej twarzy, szyi lub dekolcie.", img: "/media/zabiegi/fotoodmladzanie/v-zabieg.jpg" },
    VISIT_MASK,
  ],
  series: {
    note: "Najlepsze efekty daje seria dobrana do kondycji skóry. Plan ustalamy na konsultacji.",
    swatch: "tone",
    title: "Efekt buduje seria",
    steps: [
      { k: "1. zabieg", when: "Start", txt: "Plamy ciemnieją i złuszczają się w ciągu kilku dni, skóra nabiera blasku.", lvl: 1 },
      { k: "2. zabieg", when: "po 3–4 tygodniach", txt: "Koloryt wyrównuje się, zaczerwienienia słabną.", lvl: .6 },
      { k: "3. zabieg", when: "po 3–4 tygodniach", txt: "Widoczny efekt serii: równiejszy koloryt i gładsza skóra.", lvl: .3 },
      { k: "Utrzymanie", when: "raz w roku", txt: "Pojedynczy zabieg przypominający podtrzymuje efekt.", lvl: .1 },
    ],
    packs: [["Pakiet 3", "−20%"], ["Pakiet 5", "−25%"]],
  },
  device: ELIGHT_DEVICE("/media/zabiegi/naczynka/sprzet.jpg"),
  safety: {
    no: ELIGHT_NO,
    prep: ["Od 4 tygodni przed zabiegiem bez opalania i samoopalacza", "Przyjdź bez makijażu", "Po zabiegu nie zdrapuj ciemniejszych plamek, złuszczą się same", "Codziennie stosuj filtr SPF 50"],
  },
  price: {
    from: "od 499 zł", note: "Wybierz zakres zabiegu. Pakiet 3 zabiegów taniej o 20%, pakiet 5 zabiegów taniej o 25%.",
    list: [["Twarz", "499 zł"], ["Twarz + szyja", "599 zł"], ["Twarz + szyja + dekolt", "699 zł"]],
    area: { areas: [{ name: "Twarz", price: 499 }, { name: "+ szyja", price: 599 }, { name: "+ dekolt", price: 699 }], packs: [{ n: 3, off: 20 }, { n: 5, off: 25 }] },
  },
  knowledge: {
    lead: "Fakty z badań nad fotoodmładzaniem światłem IPL.",
    list: [
      { stat: { v: "83%", l: "osób miało gładszą skórę jeszcze 4 lata po serii" }, q: "Jak długo trzyma się efekt?", a: [
        "W badaniu na twarzy, szyi i dekolcie po 4 latach poprawę struktury skóry miało 83% osób, naczynek 82%, a przebarwień 79%. Zwykle wystarczyły 3 zabiegi.",
      ], src: [{ label: "Rejuvenation of photoaged skin: 5 years results with IPL, Dermatol Surg 2002", href: "https://pubmed.ncbi.nlm.nih.gov/12472489/" }] },
      { stat: { v: "3–7", l: "zabiegów w badaniach nad odmładzaniem skóry" }, q: "Ile zabiegów potrzeba?", a: [
        "Przegląd 16 badań pokazał serie od 3 do 7 zabiegów, średnio ok. 4. Liczbę dobieramy do kondycji skóry.",
      ], src: [{ label: "IPL on skin rejuvenation: a systematic review, Arch Dermatol Res 2022", href: "https://pubmed.ncbi.nlm.nih.gov/34609598/" }] },
      { stat: { v: "3–4 tyg.", l: "przerwy między zabiegami" }, q: "Dlaczego taki odstęp?", a: [
        "Skóra potrzebuje czasu, żeby złuszczyć barwnik i usunąć zamknięte naczynka. Badania nad fotoodmładzaniem stosują odstępy 3–4 tygodni.",
      ], src: [{ label: "Full-face photorejuvenation by IPL, Lasers Surg Med 2002", href: "https://pubmed.ncbi.nlm.nih.gov/11948600/" }] },
      { stat: { v: "Kolagen", l: "skóra odbudowuje go po podgrzaniu" }, q: "Skąd poprawa gęstości skóry?", a: [
        "Energia światła i fali radiowej podgrzewa skórę właściwą, a ta odpowiada produkcją nowego kolagenu, przy nienaruszonym naskórku.",
      ], src: [{ label: "IPL + NAFL photorejuvenation, J Cosmet Dermatol 2019", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6585794/" }] },
    ],
  },
  related: [LASER_REL.przebarwienia, LASER_REL.naczynka, LASER_REL.tradzik, LASER_REL.depilacja],
  who: { name: "Zespół Privé", role: "Specjalistki laseroterapii", img: "/media/team/julia.jpg" },
  faq: [
    { q: "Na czym polega fotoodmładzanie?", a: "To zabieg światłem IPL z falą radiową. Wyrównuje koloryt, redukuje przebarwienia i zaczerwienienia oraz pobudza produkcję kolagenu, dzięki czemu skóra zyskuje blask i gładkość." },
    { q: "Czy fotoodmładzanie boli?", a: "Jest niemal bezbolesne. Czujesz tylko delikatne ciepło." },
    { q: "Dla kogo jest fotoodmładzanie?", a: "Dla osób, które chcą odświeżyć skórę, wyrównać koloryt, spłycić drobne zmarszczki oraz zredukować przebarwienia i rozszerzone naczynka." },
    { q: "Ile zabiegów potrzebuję?", a: "Najlepsze efekty daje seria dobrana do kondycji skóry, zwykle co 3–4 tygodnie. Plan ustalamy na konsultacji." },
    { q: "Czy mogę zrobić zabieg latem?", a: "Tak, jeśli skóra nie jest opalona i stosujesz filtr przeciwsłoneczny. Decyzję podejmuje kosmetolog." },
    { q: "Jak długo utrzymuje się efekt?", a: "Efekt utrzymuje się miesiącami, ale skóra dalej się starzeje i łapie słońce. Dlatego warto powtarzać zabieg raz lub dwa razy w roku i codziennie stosować filtr SPF." },
  ],
};

/* ── Modelowanie sylwetki ──
   Treść ze starych podstron prive-club.pl/modelowanie-sylwetki/… (12.2026): wskazania, partie, przebieg, odczucia,
   ceny i pakiety, FAQ. Uzupełnione ze źródeł (knowledge.src): liczba i odstęp zabiegów, przeciwwskazania. */
const BODY_NO = ["Ciąża i karmienie piersią", "Rozrusznik serca i metalowe implanty w miejscu zabiegu", "Zakrzepica i zaburzenia krzepnięcia", "Choroby nowotworowe", "Stany zapalne i zmiany skórne w miejscu zabiegu"];
const BODY_PREP = ["Pij więcej wody w dniu zabiegu i po nim", "Przyjdź w wygodnym ubraniu", "Nie nakładaj balsamu na miejsce zabiegu", "Ruch i nawodnienie wzmacniają efekt serii"];
const BODY_REL = {
  fala: { name: "Fala uderzeniowa", for: "Cellulit, pośladki, uda", img: "/media/kategorie/sylwetka/btl.jpg", href: "/modelowanie-sylwetki/fala-uderzeniowa" },
  cavi: { name: "Cavi Lipo DEX", for: "Brzuch, boczki, uda", img: "/media/kategorie/sylwetka/cavi.jpg", href: "/modelowanie-sylwetki/cavi-lipo-dex" },
  lpg: { name: "Endermologia LPG Alliance", for: "Drenaż, cellulit, jędrność", img: "/media/kategorie/sylwetka/lpg.jpg", href: "/modelowanie-sylwetki/endermologia-lpg" },
  karbo: { name: "Karboksyterapia ciała", for: "Rozstępy, cellulit, wiotkość", img: "/media/cards/karboksyterapia.jpg", href: "/modelowanie-sylwetki/karboksyterapia" },
};
const VISIT_CONSULT = { k: "Przed", title: "Konsultacja", txt: "Rozmawiamy o celu, oceniamy skórę i sylwetkę, dobieramy partie i liczbę zabiegów.", img: "/media/kategorie/sylwetka/konsultacja.jpg" };

/** Fala uderzeniowa — jedna podstrona dla BTL X-Wave i Storz Medical: na starej stronie obie mają tę samą treść i ceny
    (prive-club.pl/modelowanie-sylwetki/fala-uderzeniowa/ i …/fala-uderzeniowa-storz-medical/). */
export const FALA: Treatment = {
  slug: "fala-uderzeniowa", cat: "Modelowanie sylwetki", catHref: "/modelowanie-sylwetki",
  name: "Fala", nameEm: "uderzeniowa",
  promise: "Gładsza skóra, mniej widoczny cellulit i jędrniejsze ciało. Pracujemy na dwóch urządzeniach do fali akustycznej: BTL X-Wave i Storz Medical, na brzuch, uda, pośladki, biodra i ramiona.",
  video: { title: "Fala uderzeniowa BTL i Storz", poster: "/media/zabiegi/fala/film.jpg", dur: "0:48" },
  facts: [
    { k: "Odczucia", v: "wibracje i ciepło" },
    { k: "Seria", v: "pakiet 4 lub 6" },
    { k: "Rekonwalescencja", v: "bez przerwy" },
    { k: "Cena", v: "od 299 zł" },
  ],
  problemsLead: "Fala działa na zwłóknienia, które ściągają skórę w dołeczki, i pobudza krążenie w tkance.",
  problems: [
    { name: "Cellulit", img: "/media/zabiegi/fala/p-cellulit.jpg", txt: "Dołeczki i „skórka pomarańczowa” na pośladkach i udach." },
    { name: "Pośladki", img: "/media/zabiegi/fala/p-posladki.jpg", txt: "Utrata jędrności i nierówna powierzchnia skóry." },
    { name: "Uda", img: "/media/zabiegi/fala/p-uda.jpg", txt: "Nierówności widoczne z przodu i z tyłu ud." },
    { name: "Wiotka skóra", img: "/media/zabiegi/fala/p-wiotka.jpg", txt: "Skóra, która straciła napięcie, np. na brzuchu." },
  ],
  ba: [
    { img: "/media/zabiegi/fala/ba-posladki.jpg", title: "Pośladki" },
    { img: "/media/zabiegi/fala/ba-bok.jpg", title: "Pośladki z boku" },
    { img: "/media/zabiegi/fala/ba-uda.jpg", title: "Tył ud", tb: true },
    { img: "/media/zabiegi/fala/ba-tyl.jpg", title: "Uda i pośladki" },
    { img: "/media/zabiegi/fala/ba-brzuch.jpg", title: "Brzuch", tb: true },
    { img: "/media/zabiegi/fala/ba-uda-tyl.jpg", title: "Tył ud i pośladki", tb: true },
  ],
  how: {
    art: "body", variant: "wave",
    intro: "Mamy dwa urządzenia do tej samej metody: BTL X-Wave i Storz Medical. Oba wysyłają falę akustyczną dużej energii, a urządzenie dobieramy na konsultacji do partii ciała i stopnia cellulitu.",
    lead: "Fala dociera do głębszych warstw skóry i tkanki podskórnej. Rozbija zwłóknienia odpowiedzialne za cellulit, pobudza mikrokrążenie i drenaż limfatyczny oraz produkcję kolagenu, dzięki czemu skóra jest gładsza i jędrniejsza.",
    points: ["Bezbolesna: czujesz wibracje i ciepło", "Bez przerwy w codziennym życiu", "Efekt buduje się z każdym zabiegiem serii"],
  },
  visit: [
    VISIT_CONSULT,
    { k: "Etap 1", title: "Fala na wybranej partii", txt: "Kosmetolog prowadzi po ciele głowicę BTL X-Wave albo Storz Medical. Czujesz przyjemne wibracje i ciepło.", img: "/media/zabiegi/fala/v-zabieg.jpg" },
    { k: "Etap 2", title: "Powrót do zajęć", txt: "Zabieg nie wymaga przerwy. Wracasz do swoich zajęć od razu, a efekt rośnie z każdym zabiegiem serii.", img: "/media/zabiegi/fala/v-storz.jpg" },
  ],
  series: {
    kind: "cellulite",
    note: "Najlepsze efekty daje seria dobrana na konsultacji. W pakietach 4 i 6 zabiegów płacisz mniej.",
    title: "Cztery stopnie cellulitu",
    labTitle: ["Cztery stopnie", "cellulitu"],
    cycleNote: "Kosmetolodzy oceniają cellulit w czterostopniowej skali. Sprawdź, jak wygląda skóra na każdym stopniu i co wtedy robi fala.",
    labNote: "Ilustracja poglądowa według skali Nürnbergera–Müllera. Stopień ocenimy na konsultacji.",
    steps: [], packs: [],
    labSteps: [
      { k: "Stopień 0", title: "Skóra gładka", txt: "Skóra jest gładka na stojąco, na leżąco i po ściśnięciu. Fala może wtedy wspierać jędrność i krążenie." },
      { k: "Stopień 1", title: "Widać po ściśnięciu", txt: "Na stojąco i na leżąco skóra jest gładka, ale po ściśnięciu pojawia się „skórka pomarańczowa”. To dobry moment na serię." },
      { k: "Stopień 2", title: "Widać na stojąco", txt: "Dołeczki są widoczne na stojąco i znikają na leżąco. Fala rozluźnia zwłóknienia, które ściągają skórę." },
      { k: "Stopień 3", title: "Widać też na leżąco", txt: "Nierówności są widoczne w każdej pozycji. Potrzebna jest dłuższa seria, a ruch i nawodnienie wzmacniają efekt." },
    ],
  },
  device: {
    name: "BTL X-Wave i Storz Medical", img: "/media/zabiegi/fala/v-storz.jpg",
    txt: "Dwa urządzenia, jedna metoda i ta sama cena. Oba wysyłają falę akustyczną, która dociera w głąb tkanki podskórnej. Urządzenie i parametry dobieramy do partii ciała i stopnia cellulitu.",
    chips: ["Fala akustyczna", "Brzuch, uda, pośladki", "Bez rekonwalescencji"],
    pair: [
      { name: "BTL X-Wave", txt: "Fala radialna rozchodzi się od głowicy w tkance, dlatego dobrze pracuje na większych partiach: udach, pośladkach i brzuchu." },
      { name: "Storz Medical", txt: "Szwajcarski producent urządzeń do terapii falą akustyczną. Na jego urządzeniach prowadzono badania nad cellulitem." },
    ],
  },
  safety: { no: BODY_NO, prep: BODY_PREP },
  price: {
    from: "od 299 zł", note: "Cena zależy od liczby partii ciała. W pakietach płacisz mniej.",
    list: [["1 partia", "299 zł"], ["2 partie", "499 zł"], ["3 partie", "599 zł"]],
    packs: { options: [
      { label: "1 partia", packs: [{ n: 1, price: 299 }, { n: 4, price: 899, was: 1196 }, { n: 6, price: 1299, was: 1794 }] },
      { label: "2 partie", packs: [{ n: 1, price: 499 }, { n: 4, price: 1499, was: 1996 }, { n: 6, price: 2099, was: 2994 }] },
      { label: "3 partie", packs: [{ n: 1, price: 599 }, { n: 4, price: 1899, was: 2396 }, { n: 6, price: 2799, was: 3594 }] },
    ] },
  },
  knowledge: {
    lead: "Fakty z badań nad falą akustyczną w leczeniu cellulitu.",
    list: [
      { stat: { v: "60% → 38%", l: "tyle kobiet miało nasilony cellulit przed serią i 12 tygodni po niej" }, q: "Czy fala naprawdę działa na cellulit?", a: [
        "W badaniu 30 kobiet z umiarkowanym i nasilonym cellulitem seria fali akustycznej na pośladki i tył ud zmniejszyła jego nasilenie. Efekt utrzymywał się 12 tygodni po ostatnim zabiegu.",
      ], src: [{ label: "Acoustic wave therapy for cellulite, J Cosmet Laser Ther 2017", href: "https://pubmed.ncbi.nlm.nih.gov/27997260/" }] },
      { stat: { v: "6–8", l: "zabiegów, 1–2 razy w tygodniu, w badaniach klinicznych" }, q: "Ile zabiegów potrzeba?", a: [
        "Badania nad falą akustyczną najczęściej stosowały 6–8 zabiegów, raz lub dwa razy w tygodniu. W salonie mamy pakiety 4 i 6 zabiegów, a plan ustalamy na konsultacji.",
      ], src: [{ label: "AWT in cellulite: systematic review, IMCAS 2019 (Knobloch)", href: "https://www.imcas.com/zh/attend/imcas-world-congress-2019/program/session/50573" }] },
      { stat: { v: "Przegrody", l: "tkanki łącznej to klucz do trwałego efektu" }, q: "Dlaczego fala, a nie sam masaż?", a: [
        "Dołeczki powstają, bo przegrody tkanki łącznej ściągają skórę w dół. Przegląd badań wskazuje, że to działanie na te przegrody daje najtrwalszą poprawę, a fala je rozluźnia.",
      ], src: [{ label: "Insights Into the Pathophysiology of Cellulite, Dermatol Surg 2020", href: "https://pmc.ncbi.nlm.nih.gov/articles/7515470" }] },
      { stat: { v: "Ruch", l: "z falą działa lepiej niż sam ruch" }, q: "Czy muszę ćwiczyć?", a: [
        "W badaniu z grupą kontrolną fala połączona z ćwiczeniami pośladków dała lepszy efekt niż same ćwiczenia. Ruch wzmacnia efekt serii.",
      ], src: [{ label: "Cellulite and focused ESWT, Dermatol Ther 2013", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3889306" }] },
    ],
  },
  related: [BODY_REL.lpg, BODY_REL.cavi, BODY_REL.karbo],
  who: { name: "Zespół Privé", role: "Specjalistki modelowania sylwetki", img: "/media/team/julia.jpg" },
  faq: [
    { q: "Na czym polega fala uderzeniowa?", a: "To nieinwazyjny zabieg falą akustyczną dużej energii. Rozbija zwłóknienia cellulitu, pobudza mikrokrążenie i produkcję kolagenu, dzięki czemu ciało się ujędrnia." },
    { q: "Czym różni się BTL X-Wave od Storz Medical?", a: "To dwa urządzenia do tej samej metody: fali akustycznej dużej energii. Przebieg, odczucia i cena są takie same. Na konsultacji dobieramy urządzenie i głowicę do partii ciała i stopnia cellulitu." },
    { q: "Na jakie problemy pomaga?", a: "Na cellulit, wiotką skórę i lokalne niedoskonałości na udach, pośladkach, brzuchu i ramionach." },
    { q: "Czy zabieg boli?", a: "Nie. Czujesz przyjemne wibracje i ciepło. Zabieg nie wymaga rekonwalescencji." },
    { q: "Ile zabiegów potrzebuję?", a: "Najlepsze efekty daje seria dobrana na konsultacji. Mamy pakiety 4 i 6 zabiegów." },
    { q: "Kiedy widać efekty?", a: "Efekt wygładzenia i ujędrnienia buduje się w kolejnych tygodniach i pogłębia z każdym zabiegiem serii." },
    { q: "Jak długo utrzymuje się efekt?", a: "W badaniu poprawa utrzymywała się jeszcze 12 tygodni po serii. Na trwałość wpływa styl życia, dlatego ruch, nawodnienie i zabiegi przypominające pomagają ją utrzymać." },
  ],
};

/** Cavi Lipo DEX — treść ze starej podstrony prive-club.pl/modelowanie-sylwetki/endermologia-cavi-lipo-dex/ (12.2026). */
export const CAVI: Treatment = {
  slug: "cavi-lipo-dex", cat: "Modelowanie sylwetki", catHref: "/modelowanie-sylwetki",
  name: "Cavi Lipo", nameEm: "DEX",
  promise: "Mniej miejscowej tkanki tłuszczowej, gładsza i jędrniejsza skóra. Kawitacja ultradźwiękowa połączona z endermologią na brzuch, boczki, uda, pośladki i podbródek.",
  video: { title: "Cavi Lipo DEX", poster: "/media/zabiegi/cavi/film.jpg", dur: "0:30" },
  facts: [
    { k: "Odczucia", v: "przyjemny masaż" },
    { k: "Seria", v: "pakiety 3–10" },
    { k: "Rekonwalescencja", v: "bez przerwy" },
    { k: "Cena", v: "od 189 zł" },
  ],
  problemsLead: "Zabieg na miejsca, w których tłuszczyk zostaje mimo diety i ruchu.",
  problems: [
    { name: "Brzuch", img: "/media/zabiegi/cavi/p-brzuch.jpg", txt: "Fałdka na brzuchu, która nie znika mimo ćwiczeń." },
    { name: "Boczki", img: "/media/zabiegi/cavi/p-boczki.jpg", txt: "Miejscowy tłuszczyk w talii i na biodrach." },
    { name: "Uda", img: "/media/zabiegi/cavi/p-uda.jpg", txt: "Tkanka tłuszczowa i cellulit na udach." },
    { name: "Pośladki", img: "/media/zabiegi/fala/p-posladki.jpg", txt: "Nierówności i utrata jędrności." },
  ],
  ba: [
    { img: "/media/zabiegi/cavi/ba-brzuch3.jpg", title: "Brzuch", tb: true },
    { img: "/media/zabiegi/cavi/ba-boczki.jpg", title: "Brzuch i boczki z boku" },
    { img: "/media/zabiegi/cavi/ba-brzuch.jpg", title: "Brzuch z boku" },
    { img: "/media/zabiegi/cavi/ba-brzuch2.jpg", title: "Talia" },
    { img: "/media/zabiegi/cavi/ba-boczki2.jpg", title: "Boczki", tb: true },
    { img: "/media/zabiegi/lipo/ba-posladki.jpg", title: "Pośladki", tb: true },
  ],
  how: {
    art: "body", variant: "cavi",
    intro: "Cavi Lipo DEX łączy kawitację ultradźwiękową z endermologią, czyli masażem podciśnieniowym. Pracujemy na brzuchu, udach, pośladkach, ramionach, plecach i podbródku.",
    lead: "Ultradźwięki tworzą w tkance tłuszczowej mikropęcherzyki, które rozbijają komórki tłuszczowe. Masaż podciśnieniowy pobudza mikrokrążenie i drenaż limfatyczny, co wspiera usuwanie uwolnionego tłuszczu.",
    points: ["Dwie technologie w jednym zabiegu", "Przyjemny i bezbolesny", "Bez przerwy w codziennym życiu"],
  },
  visit: [
    VISIT_CONSULT,
    { k: "Etap 1", title: "Kawitacja", txt: "Kosmetolog prowadzi głowicę po wybranej partii, a ultradźwięki pracują w tkance tłuszczowej.", img: "/media/zabiegi/cavi/v-zabieg.jpg" },
    { k: "Etap 2", title: "Masaż podciśnieniowy", txt: "Endermologia pobudza krążenie i drenaż. Zabieg jest przyjemny, a po nim wracasz do zajęć.", img: "/media/kategorie/sylwetka/cavi.jpg" },
  ],
  series: {
    kind: "fatcell",
    note: "Najlepsze efekty daje seria połączona z aktywnością fizyczną i zdrową dietą.",
    title: "Co dzieje się z komórką tłuszczową",
    labTitle: ["Co dzieje się", "z komórką tłuszczową"],
    cycleNote: "Zabieg działa w dwóch krokach: ultradźwięki uwalniają tłuszcz z komórek, a masaż pomaga organizmowi go usunąć.",
    labNote: "Ilustracja poglądowa.",
    steps: [], packs: [],
    labSteps: [
      { k: "Ultradźwięki", title: "Fale docierają do tłuszczu", txt: "Głowica wysyła ultradźwięki, które przechodzą przez skórę do tkanki tłuszczowej." },
      { k: "Pęcherzyki", title: "Powstają mikropęcherzyki", txt: "W tkance tworzą się drobne pęcherzyki, które drgają i rozszczelniają błony komórek tłuszczowych." },
      { k: "Tłuszcz", title: "Komórki oddają tłuszcz", txt: "Komórki uwalniają część tłuszczu i robią się mniejsze. Skóra i naczynia zostają nienaruszone." },
      { k: "Drenaż", title: "Masaż pomaga go usunąć", txt: "Masaż podciśnieniowy pobudza krążenie i limfę, które odprowadzają uwolniony tłuszcz." },
    ],
  },
  device: {
    name: "Cavi Lipo DEX", img: "/media/zabiegi/cavi/sprzet.jpg",
    txt: "Urządzenie łączy głowicę ultradźwiękową do kawitacji z masażem podciśnieniowym. Kosmetolog prowadzi ją po ciele i dobiera parametry do partii.",
    chips: ["Kawitacja", "Masaż podciśnieniowy", "Brzuch, uda, podbródek"],
  },
  safety: { no: [...BODY_NO, "Choroby wątroby i nerek, wysoki cholesterol"], prep: BODY_PREP },
  price: {
    from: "od 189 zł", note: "Cena zależy od obszaru. W pakietach płacisz mniej.",
    list: [["Podbródek", "189 zł"], ["Brzuch z boczkami", "299 zł"], ["Uda z pośladkami", "299 zł"]],
    packs: { options: [
      { label: "Brzuch z boczkami", packs: [{ n: 1, price: 299 }, { n: 3, price: 699, was: 897 }, { n: 5, price: 1196, was: 1495 }, { n: 10, price: 2099, was: 2999 }] },
      { label: "Uda z pośladkami", packs: [{ n: 1, price: 299 }, { n: 3, price: 699, was: 897 }, { n: 5, price: 1196, was: 1495 }, { n: 10, price: 2099, was: 2999 }] },
      { label: "Podbródek", packs: [{ n: 1, price: 189 }, { n: 5, price: 756, was: 945 }] },
    ] },
  },
  knowledge: {
    lead: "Fakty z badań nad ultradźwiękami w redukcji tkanki tłuszczowej.",
    list: [
      { stat: { v: "Mniejsze", l: "komórki tłuszczowe po kawitacji w badaniu mikroskopowym" }, q: "Co ultradźwięki robią z tłuszczem?", a: [
        "W badaniu skóry po kawitacji komórki tłuszczowe były wyraźnie mniejsze, a w ich błonach pojawiły się mikropory, przez które uwalniał się tłuszcz. Klinicznie zmniejszył się tłuszcz na brzuchu.",
      ], src: [{ label: "Ultrasound cavitation: histological changes in human skin, PMC 2014", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4174158" }] },
      { stat: { v: "Waga ta sama", l: "a mniej tłuszczu w miejscu zabiegu" }, q: "Czy schudnę po zabiegu?", a: [
        "W badaniu nad ultradźwiękami po 3 zabiegach zmniejszyły się grubość tkanki tłuszczowej i obwód w miejscu zabiegu, a waga się nie zmieniła. Zabieg modeluje sylwetkę, a nie odchudza.",
      ], src: [{ label: "Body contouring by non-invasive transdermal focused ultrasound, 2007", href: "https://pubmed.ncbi.nlm.nih.gov/17457840/" }] },
      { stat: { v: "Seria", l: "z ruchem i dietą daje najlepszy efekt" }, q: "Jak utrzymać efekt?", a: [
        "Uwolniony tłuszcz organizm usuwa przez krążenie i limfę. Ruch, nawodnienie i zdrowa dieta pomagają mu w tym i utrzymują efekt serii.",
      ], src: [{ label: "prive-club.pl, Cavi Lipo DEX", href: "https://prive-club.pl/modelowanie-sylwetki/endermologia-cavi-lipo-dex/" }] },
    ],
  },
  related: [BODY_REL.fala, BODY_REL.lpg, BODY_REL.karbo],
  who: { name: "Zespół Privé", role: "Specjalistki modelowania sylwetki", img: "/media/team/julia.jpg" },
  faq: [
    { q: "Na czym polega zabieg?", a: "Łączy kawitację ultradźwiękową z endermologią, czyli masażem podciśnieniowym. Rozbija komórki tłuszczowe, wspiera ich usuwanie i ujędrnia skórę." },
    { q: "Na jakie problemy pomaga?", a: "Na lokalną tkankę tłuszczową, cellulit, wiotką skórę i potrzebę wymodelowania sylwetki." },
    { q: "Czy zabieg boli?", a: "Nie. Jest przyjemny, bezbolesny i nie wymaga rekonwalescencji." },
    { q: "Ile zabiegów potrzebuję?", a: "Najlepsze efekty daje seria połączona z aktywnością fizyczną i zdrową dietą. Plan ustalamy na konsultacji." },
    { q: "Kiedy widać efekty?", a: "Wyszczuplenie i ujędrnienie budują się w kolejnych tygodniach i pogłębiają w trakcie serii." },
    { q: "Jak długo utrzymuje się efekt?", a: "Komórki, które oddały tłuszcz, są mniejsze. Efekt utrzymuje się, dopóki utrzymujesz wagę, więc ruch i zdrowa dieta są tu najważniejsze." },
  ],
};

/** Endermologia LPG Alliance — treść ze starej podstrony prive-club.pl/modelowanie-sylwetki/endermologia-lpg-alliance/ (12.2026). */
export const LPG: Treatment = {
  slug: "endermologia-lpg", cat: "Modelowanie sylwetki", catHref: "/modelowanie-sylwetki",
  name: "Endermologia", nameEm: "LPG Alliance",
  promise: "Jędrniejsza skóra, mniej widoczny cellulit i lżejsze nogi. Masaż podciśnieniowo-rolkowy na całe ciało, przyjemny jak relaksujący masaż.",
  video: { title: "Endermologia LPG Alliance", poster: "/media/zabiegi/lpg/film.jpg", dur: "0:46" },
  facts: [
    { k: "Odczucia", v: "relaksujący masaż" },
    { k: "Czas", v: "30, 40 lub 50 min" },
    { k: "Rekonwalescencja", v: "bez przerwy" },
    { k: "Cena", v: "od 220 zł" },
  ],
  problemsLead: "Masaż pracuje na całym ciele, najczęściej na udach, pośladkach i brzuchu.",
  problems: [
    { name: "Cellulit", img: "/media/zabiegi/lpg/p-cellulit.jpg", txt: "Nierówna, pofałdowana skóra na pośladkach i udach." },
    { name: "Uda", img: "/media/zabiegi/lpg/p-uda.jpg", txt: "Uczucie ciężkich nóg i zatrzymana woda." },
    { name: "Pośladki", img: "/media/zabiegi/lpg/p-posladki.jpg", txt: "Utrata jędrności i dołeczki." },
    { name: "Wiotka skóra", img: "/media/zabiegi/fala/p-wiotka.jpg", txt: "Skóra, która straciła napięcie." },
  ],
  ba: [
    { img: "/media/zabiegi/lpg/ba-posladki.jpg", title: "Pośladki i uda" },
    { img: "/media/zabiegi/lpg/ba-uda.jpg", title: "Tył ud" },
    { img: "/media/zabiegi/lpg/ba-posladki2.jpg", title: "Pośladki" },
    { img: "/media/zabiegi/lpg/ba-cellulit.jpg", title: "Cellulit na pośladku" },
    { img: "/media/zabiegi/lpg/ba-profil.jpg", title: "Brzuch z profilu" },
    { img: "/media/zabiegi/lpg/ba-kark.jpg", title: "Kark i ramiona" },
  ],
  how: {
    art: "body", variant: "lpg",
    intro: "Zabieg wykonujemy głowicą LPG Alliance z rolkami i podciśnieniem. Pracujemy na całym ciele, najczęściej na udach, pośladkach i brzuchu.",
    lead: "Głowica zasysa fałd skóry i roluje go między rolkami. Pobudza to mikrokrążenie i drenaż limfatyczny, wspiera rozkład komórek tłuszczowych oraz produkcję kolagenu i elastyny.",
    points: ["Przyjemny i relaksujący, jak masaż", "30, 40 lub 50 minut", "Bez przerwy w codziennym życiu"],
  },
  visit: [
    { k: "Przed", title: "Konsultacja", txt: "Ustalamy cel i indywidualny plan zabiegów: czas, partie i liczbę zabiegów.", img: "/media/zabiegi/lpg/v-konsultacja.jpg" },
    { k: "Etap 1", title: "Kombinezon", txt: "Zakładasz kombinezon Endermowear. Głowica przesuwa się po nim gładko, a zabieg jest higieniczny.", img: "/media/zabiegi/lpg/v-ekran.jpg" },
    { k: "Etap 2", title: "Masaż głowicą", txt: "Kosmetolog prowadzi głowicę po ciele. Czujesz relaksujący masaż. Po zabiegu wracasz do swoich zajęć.", img: "/media/zabiegi/lpg/v-zabieg.jpg" },
  ],
  series: {
    swatch: "cellulite",
    note: "Najlepsze efekty dają serie dobrane indywidualnie. W pakietach 5 i 10 zabiegów płacisz mniej.",
    title: "Efekt buduje seria",
    steps: [
      { k: "Pierwsze zabiegi", when: "Start", txt: "Lżejsze nogi i lepsze krążenie już po pierwszych masażach.", lvl: 1 },
      { k: "Połowa serii", when: "kolejne tygodnie", txt: "Skóra jest gładsza, a cellulit mniej widoczny.", lvl: .6 },
      { k: "Koniec serii", when: "po pakiecie", txt: "Jędrniejsza, gładsza skóra i wymodelowana sylwetka.", lvl: .25 },
    ],
    packs: [["Pakiet 5", "−20%"], ["Pakiet 10", "−20%"]],
  },
  device: {
    name: "LPG Alliance", img: "/media/zabiegi/lpg/sprzet.jpg",
    txt: "Oryginalne urządzenie LPG do endermologii. Głowica z rolkami i podciśnieniem masuje skórę i tkankę podskórną, a program dobieramy do celu: drenażu, cellulitu albo ujędrnienia.",
    chips: ["Podciśnienie", "Rolki", "Całe ciało"],
  },
  safety: { no: BODY_NO, prep: ["Pij więcej wody w dniu zabiegu i po nim", "Nie nakładaj balsamu na skórę przed zabiegiem", "Kombinezon Endermowear kupujesz raz i przynosisz na kolejne zabiegi", "Ruch i nawodnienie wzmacniają efekt serii"] },
  price: {
    from: "od 220 zł", note: "Cena zależy od czasu zabiegu. Do zabiegu potrzebny jest kombinezon Endermowear: 120 zł.",
    list: [["30 minut", "220 zł"], ["40 minut", "250 zł"], ["50 minut", "270 zł"]],
    packs: {
      options: [
        { label: "30 min", packs: [{ n: 1, price: 220 }, { n: 5, price: 880, was: 1100 }, { n: 10, price: 1760, was: 2200 }] },
        { label: "40 min", packs: [{ n: 1, price: 250 }, { n: 5, price: 999, was: 1250 }, { n: 10, price: 1999, was: 2500 }] },
        { label: "50 min", packs: [{ n: 1, price: 270 }, { n: 5, price: 1080, was: 1350 }, { n: 10, price: 2160, was: 2700 }] },
      ],
      extra: "Kombinezon Endermowear: 120 zł.",
    },
  },
  knowledge: {
    lead: "Fakty z badań nad endermologią LPG.",
    list: [
      { stat: { v: "15", l: "zabiegów 2 razy w tygodniu: mniejszy obwód w każdym mierzonym miejscu" }, q: "Czy endermologia modeluje sylwetkę?", a: [
        "W badaniu 33 kobiet po 15 zabiegach (2 razy w tygodniu) obwód zmniejszył się we wszystkich 8 mierzonych miejscach ciała. Najwięcej traciły osoby, które jednocześnie dbały o wagę.",
      ], src: [{ label: "Efficacy and safety of LPG endermologie in cellulite, J Cosmet Laser Ther 2009", href: "https://pubmed.ncbi.nlm.nih.gov/19261014/" }] },
      { stat: { v: "Drenaż", l: "limfatyczny i mniej zwłóknień w tkance" }, q: "Dlaczego nogi są lżejsze?", a: [
        "Badania nad urządzeniem LPG pokazały poprawę drenażu limfatycznego i zmiękczenie zwłókniałej tkanki. Stąd uczucie lżejszych nóg już po pierwszych zabiegach.",
      ], src: [{ label: "Endermologie vs negative pressure, ClinicalTrials.gov", href: "https://cdn.clinicaltrials.gov/large-docs/53/NCT05761353/SAP_000.pdf" }] },
      { stat: { v: "Bez bólu", l: "nieinwazyjny masaż mechaniczny" }, q: "Jak to działa na skórę?", a: [
        "Endermologia łączy podciśnienie i rolki. Mechaniczne pobudzenie skóry poprawia mikrokrążenie i elastyczność skóry, bez igieł i bez bólu.",
      ], src: [{ label: "Endermologie: mechanical stimulation review, Applied Sciences 2025", href: "https://www.mdpi.com/2076-3417/15/8/4313/html" }] },
    ],
  },
  related: [BODY_REL.fala, BODY_REL.cavi, BODY_REL.karbo],
  who: { name: "Zespół Privé", role: "Specjalistki modelowania sylwetki", img: "/media/team/julia.jpg" },
  faq: [
    { q: "Na czym polega endermologia LPG Alliance?", a: "To bezinwazyjny masaż podciśnieniowo-rolkowy. Pobudza mikrokrążenie, wspiera rozkład tłuszczu i produkcję kolagenu, ujędrniając ciało." },
    { q: "Na jakie problemy pomaga?", a: "Na cellulit, wiotką skórę, nadmiar tkanki tłuszczowej oraz potrzebę wymodelowania i wysmuklenia sylwetki." },
    { q: "Czy zabieg boli?", a: "Nie. Jest przyjemny i relaksujący, przypomina masaż. Nie wymaga rekonwalescencji." },
    { q: "Po co kombinezon?", a: "Kombinezon Endermowear sprawia, że głowica przesuwa się gładko, a zabieg jest higieniczny. Kosztuje 120 zł." },
    { q: "Ile zabiegów potrzebuję?", a: "Najlepsze efekty daje seria dobrana indywidualnie. Mamy pakiety 5 i 10 zabiegów." },
    { q: "Kiedy widać efekty?", a: "Ujędrnienie i wygładzenie cellulitu budują się w kolejnych tygodniach i pogłębiają w serii." },
    { q: "Jak długo utrzymuje się efekt?", a: "Efekt trzyma się dłużej, gdy dbasz o ruch i nawodnienie. Po serii warto przychodzić na zabiegi podtrzymujące, np. raz w miesiącu." },
  ],
};

/** Karboksyterapia ciała — treść ze starej podstrony prive-club.pl/modelowanie-sylwetki/karboksyterapia/ (12.2026).
    Brak filmu w materiałach: w hero zdjęcie (video.title puste). */
export const KARBO: Treatment = {
  slug: "karboksyterapia", cat: "Modelowanie sylwetki", catHref: "/modelowanie-sylwetki",
  name: "Karboksyterapia", nameEm: "ciała",
  promise: "Jędrniejsza skóra, mniej widoczny cellulit i rozstępy. Podskórne podanie medycznego CO₂ na brzuch, uda, pośladki, biodra i ramiona.",
  video: { title: "", poster: "/media/cards/karboksyterapia.jpg", dur: "" },
  facts: [
    { k: "Odczucia", v: "krótkie rozpieranie" },
    { k: "Seria", v: "pakiet 8: −30%" },
    { k: "Rekonwalescencja", v: "bez przerwy" },
    { k: "Cena", v: "od 279 zł" },
  ],
  problemsLead: "CO₂ działa na skórę od środka: na jędrność, cellulit i rozstępy.",
  problems: [
    { name: "Cellulit", img: "/media/zabiegi/karbo/p-cellulit.jpg", txt: "Zwłaszcza na udach i pośladkach." },
    { name: "Pośladki", img: "/media/zabiegi/karbo/p-posladki.jpg", txt: "Utrata jędrności i nierówna skóra." },
    { name: "Wiotka skóra", img: "/media/zabiegi/karbo/p-wiotka.jpg", txt: "Skóra brzucha, która straciła napięcie." },
    { name: "Uda", img: "/media/zabiegi/fala/p-uda.jpg", txt: "Cellulit i miejscowa tkanka tłuszczowa." },
  ],
  ba: [
    { img: "/media/kategorie/sylwetka/ba-karbo.jpg", title: "Uda" },
    { img: "/media/zabiegi/karbo/ba-posladki.jpg", title: "Pośladki z boku" },
    { img: "/media/zabiegi/karbo/ba-rozstepy.jpg", title: "Rozstępy na pośladku" },
    { img: "/media/zabiegi/dermapen/ba-rozstepy.jpg", title: "Rozstępy na brzuchu", tb: true },
  ],
  how: {
    art: "body", variant: "co2",
    intro: "Medyczny dwutlenek węgla podajemy cienką igłą pod skórę wybranej partii: brzucha, ud, pośladków, bioder lub ramion.",
    lead: "CO₂ pobudza mikrokrążenie i dotlenienie tkanek, stymuluje produkcję kolagenu i wspomaga rozpad komórek tłuszczowych. Skóra staje się jędrniejsza i gładsza.",
    points: ["Krótki, dobrze tolerowany zabieg", "Na cellulit, rozstępy i wiotką skórę", "Bez przerwy w codziennym życiu"],
  },
  visit: [
    { k: "Przed", title: "Konsultacja i analiza sylwetki", txt: "Oceniamy skórę i sylwetkę, wybieramy partie i ustalamy plan serii.", img: "/media/kategorie/sylwetka/konsultacja.jpg" },
    { k: "Etap 1", title: "CO₂ pod skórę", txt: "Kosmetolog podaje CO₂ cienką igłą w wybrane miejsca. Możesz poczuć rozpieranie lub mrowienie, które szybko mija.", img: "/media/cards/karboksyterapia.jpg" },
    { k: "Etap 2", title: "Powrót do zajęć", txt: "Zabieg jest krótki. Po nim wracasz do codziennych aktywności.", img: "/media/kategorie/sylwetka/efekt.jpg" },
  ],
  series: {
    swatch: "cellulite",
    note: "Najlepsze efekty daje seria dobrana na konsultacji. Pakiet 8 zabiegów jest tańszy o 30%.",
    title: "Efekt buduje seria",
    steps: [
      { k: "Pierwsze zabiegi", when: "co 1–2 tygodnie", txt: "Tkanka jest lepiej ukrwiona i dotleniona.", lvl: 1 },
      { k: "Połowa serii", when: "kolejne tygodnie", txt: "Skóra robi się jędrniejsza, cellulit mniej widoczny.", lvl: .6 },
      { k: "Koniec serii", when: "po pakiecie", txt: "Gładsza skóra, jaśniejsze i węższe rozstępy.", lvl: .25 },
    ],
    packs: [["Pakiet 8", "−30%"]],
  },
  device: {
    name: "Medyczny CO₂", img: "/media/cards/karboksyterapia.jpg",
    txt: "Do zabiegu używamy medycznego dwutlenku węgla podawanego cienką igłą z kontrolowanym przepływem. Ilość i miejsca podania dobieramy do partii ciała.",
    chips: ["Medyczny CO₂", "Cienka igła", "Kontrolowany przepływ"],
  },
  safety: { no: [...BODY_NO.slice(0, 1), "Zapalenie żył i zakrzepica", "Niewyrównane nadciśnienie, ciężkie choroby serca, płuc, nerek lub wątroby", ...BODY_NO.slice(3)], prep: BODY_PREP },
  price: {
    from: "od 279 zł", note: "Cena za zabieg na wybraną partię. Pakiet 8 zabiegów jest tańszy o 30%.",
    list: [["Brzuch, uda, pośladki lub piersi", "279 zł"], ["Uda + pośladki", "349 zł"], ["Brzuch + biodra", "349 zł"]],
    packs: { options: [
      { label: "1 partia", sub: "Brzuch, uda, pośladki lub piersi", packs: [{ n: 1, price: 279 }, { n: 8, price: 1562, was: 2232 }] },
      { label: "2 partie", sub: "Uda + pośladki albo brzuch + biodra", packs: [{ n: 1, price: 349 }, { n: 8, price: 1954, was: 2792 }] },
    ] },
  },
  knowledge: {
    lead: "Fakty z badań nad karboksyterapią.",
    list: [
      { stat: { v: "Kolagen", l: "gęstszy i lepiej uporządkowany w rozstępach po serii" }, q: "Czy karboksyterapia pomaga na rozstępy?", a: [
        "W badaniu z oceną pod mikroskopem rozstępy po karboksyterapii były krótsze i węższe, a włókna kolagenu gęstsze i lepiej uporządkowane. Przybyło też włókien elastycznych.",
      ], src: [{ label: "Carboxytherapy for striae distensae, J Clin Aesthet Dermatol 2024", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11495166" }] },
      { stat: { v: "Uda i pośladki", l: "skuteczna metoda na cellulit w badaniu pilotażowym" }, q: "Czy działa na cellulit?", a: [
        "Badanie u zdrowych kobiet wykazało, że karboksyterapia zmniejsza cellulit na pośladkach i tylnej stronie ud, co potwierdziło też badanie USG.",
      ], src: [{ label: "Effectiveness of carboxytherapy in cellulite, Clin Cosmet Investig Dermatol 2016", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5001663" }] },
      { stat: { v: "1–2 tyg.", l: "odstępu między zabiegami, minimum 5 zabiegów" }, q: "Jak często robić zabiegi?", a: [
        "W wieloletniej obserwacji gabinetowej pacjentki miały co najmniej 5 zabiegów w odstępach 1–2 tygodni. W salonie mamy pakiet 8 zabiegów.",
      ], src: [{ label: "Carbon Dioxide Therapy in the Treatment of Cellulite: An Audit, Aesthetic Plast Surg 2010", href: "https://link.springer.com/article/10.1007/s00266-009-9459-0" }] },
    ],
  },
  related: [BODY_REL.fala, BODY_REL.lpg, BODY_REL.cavi],
  who: { name: "Zespół Privé", role: "Specjalistki modelowania sylwetki", img: "/media/team/julia.jpg" },
  faq: [
    { q: "Na czym polega karboksyterapia ciała?", a: "To podskórne podanie medycznego CO₂, które pobudza mikrokrążenie i produkcję kolagenu oraz wspomaga redukcję cellulitu, rozstępów i tkanki tłuszczowej." },
    { q: "Na jakie problemy pomaga?", a: "Na cellulit, rozstępy, wiotką skórę i lokalnie nagromadzoną tkankę tłuszczową na brzuchu, udach i pośladkach." },
    { q: "Czy karboksyterapia boli?", a: "Możesz poczuć delikatne rozpieranie lub mrowienie, które szybko mija. Zabieg jest dobrze tolerowany i krótki." },
    { q: "Ile zabiegów potrzebuję?", a: "Najlepsze efekty daje seria dobrana na konsultacji. Pakiet 8 zabiegów jest tańszy o 30%." },
    { q: "Czy zabieg wymaga rekonwalescencji?", a: "Nie. Po zabiegu wracasz do codziennych aktywności." },
    { q: "Jak długo utrzymuje się efekt?", a: "Poprawa wyglądu rozstępów jest trwała, bo skóra buduje nowy kolagen. Wygląd cellulitu zależy od stylu życia, dlatego pomagają ruch, nawodnienie i zabiegi przypominające." },
  ],
};

/* ── Kosmetologia estetyczna ──
   Treść ze starych podstron prive-club.pl/kosmetologia-estetyczna/… (12.2026): opis, partie, przebieg, odczucia,
   ceny i pakiety, FAQ. Braki (liczba i odstęp zabiegów, przeciwwskazania, działanie składników) uzupełnione ze źródeł w knowledge.src. */
const EST = "/kosmetologia-estetyczna";
const EST_NO = ["Ciąża i karmienie piersią", "Stany zapalne, infekcje lub opryszczka w miejscu zabiegu", "Zaburzenia krzepnięcia i leki przeciwzakrzepowe", "Choroby autoimmunologiczne i nowotworowe", "Uczulenie na składniki preparatu"];
const EST_REL = {
  mezo: { name: "Mezoterapia igłowa", for: "Nawilżenie twarzy, szyi i dekoltu", img: "/media/kategorie/estetyczna/mezo.jpg", href: `${EST}/mezoterapia-iglowa` },
  oczy: { name: "Mezoterapia pod oczy", for: "Cienie i kurze łapki", img: "/media/stills/vid-okolice-oka.jpg", href: `${EST}/mezoterapia-pod-oczy` },
  dermapen: { name: "Dermapen 4.0", for: "Pory, blizny, struktura skóry", img: "/media/cards/dermapen.jpg", href: `${EST}/dermapen` },
  foto: { name: "Fotoodmładzanie", for: "Koloryt, naczynka, blask", img: "/media/cards/peelingi-laser.jpg", href: "/laseroterapia/fotoodmladzanie" },
  osocze: { name: "Osocze i fibryna", for: "Regeneracja skóry i włosów", img: "/media/stills/vid-osocze.jpg", href: `${EST}/osocze-i-fibryna` },
  stym: { name: "Stymulatory tkankowe", for: "Jędrność i gęstość skóry", img: "/media/kategorie/estetyczna/stymulatory.jpg", href: `${EST}/stymulatory-tkankowe` },
  tropo: { name: "Tropokolagen Guna", for: "Drobne zmarszczki, cienka skóra", img: "/media/kategorie/estetyczna/tropokolagen.jpg", href: `${EST}/tropokolagen-guna` },
  rf: { name: "RF mikroigłowa", for: "Napięcie, zmarszczki, blizny", img: "/media/kategorie/estetyczna/rf.jpg", href: `${EST}/radiofrekwencja-mikroiglowa` },
  scar: { name: "Usuwanie blizn ScarINK", for: "Blizny i rozstępy", img: "/media/cards/blizny.jpg", href: `${EST}/usuwanie-blizn-scarink` },
  lipo: { name: "Lipoliza iniekcyjna", for: "Podbródek, brzuch, uda", img: "/media/kategorie/estetyczna/lipoliza.jpg", href: `${EST}/lipoliza-iniekcyjna` },
  karbo: { name: "Karboksyterapia twarzy", for: "Cienie pod oczami, skóra głowy", img: "/media/zabiegi/karbof/v-zabieg.jpg", href: `${EST}/karboksyterapia` },
};
const EST_WHO = { name: "Zespół Privé", role: "Magistrowie kosmetologii", img: "/media/team/julia.jpg" };
const EST_CONSULT = { k: "Przed", title: "Konsultacja", txt: "Oceniamy skórę, dobieramy preparat i sprawdzamy przeciwwskazania. Skórę oczyszczamy i w razie potrzeby znieczulamy.", img: "/media/kategorie/estetyczna/konsultacja.jpg" };

/** Mezoterapia igłowa — jedna podstrona dla mezoterapii ręcznej i z Vital Injector: na starej stronie to ten sam zabieg
    (te same preparaty, partie i działanie), różni się sposób podania (…/mezoterapia-iglowa/ i …/mezoterapia-z-vital-injector/). */
export const MEZO: Treatment = {
  slug: "mezoterapia-iglowa", cat: "Kosmetologia estetyczna", catHref: EST,
  name: "Mezoterapia", nameEm: "igłowa",
  promise: "Nawilżona, odżywiona i promienna skóra twarzy, szyi i dekoltu. Preparat podajemy ręcznie cienką igłą albo urządzeniem Vital Injector.",
  video: { title: "Mezoterapia igłowa", poster: "/media/zabiegi/mezo/film.jpg", dur: "0:30" },
  facts: [
    { k: "Odczucia", v: "znieczulenie w razie potrzeby" },
    { k: "Metoda", v: "ręcznie lub Vital Injector" },
    { k: "Rekonwalescencja", v: "bez przerwy" },
    { k: "Cena", v: "od 350 zł" },
  ],
  problemsLead: "Mezoterapia dostarcza składniki prosto do skóry właściwej, tam gdzie krem nie dociera.",
  problems: [
    { name: "Odwodniona skóra", img: "/media/zabiegi/mezo/p-nawilzenie.jpg", txt: "Skóra ściągnięta, szorstka, z drobnymi liniami z przesuszenia." },
    { name: "Szara cera bez blasku", img: "/media/zabiegi/mezo/p-blask.jpg", txt: "Zmęczony koloryt i nierówna struktura skóry." },
    { name: "Szyja i dekolt", img: "/media/zabiegi/mezo/p-szyja.jpg", txt: "Cienka skóra, która szybko traci jędrność." },
    { name: "Skóra głowy", img: "/media/zabiegi/mezo/p-glowa.jpg", txt: "Osłabione, przerzedzone włosy, które potrzebują odżywienia." },
  ],
  ba: [
    { img: "/media/zabiegi/mezo/ba-twarz2.jpg", title: "Twarz po serii" },
    { img: "/media/zabiegi/cyj/ba-glowa.jpg", title: "Linia włosów", tb: true },
    { img: "/media/zabiegi/tropo/ba-czolo.jpg", title: "Czoło" },
    { img: "/media/zabiegi/oczy/ba-oko.jpg", title: "Skóra pod okiem", tb: true },
    { img: "/media/zabiegi/oczy/ba-zmarszczki.jpg", title: "Kurze łapki", tb: true },
    { img: "/media/zabiegi/tropo/ba-twarz.jpg", title: "Skóra twarzy" },
  ],
  how: {
    art: "needle", variant: "meso",
    intro: "Preparat z kwasem hialuronowym, witaminami i aminokwasami podajemy w serii płytkich mikronakłuć: ręcznie cienką igłą albo urządzeniem Vital Injector.",
    lead: "Mikrodawki trafiają do skóry właściwej. Kwas hialuronowy wiąże wodę, a witaminy i aminokwasy odżywiają skórę i wspierają produkcję kolagenu. Preparat dobieramy indywidualnie.",
    points: ["Dwie metody: ręcznie lub Vital Injector", "Twarz, szyja, dekolt, skóra głowy i ciało", "Po zabiegu wracasz do swoich zajęć"],
  },
  visit: [
    EST_CONSULT,
    { k: "Etap 1", title: "Mikronakłucia", txt: "Kosmetolog podaje preparat płytkimi wkłuciami: igłą albo głowicą Vital Injector, która pracuje na stałej głębokości.", img: "/media/zabiegi/mezo/v-zabieg.jpg" },
    { k: "Etap 2", title: "Po zabiegu", txt: "Drobne grudki po wkłuciach wchłaniają się zwykle w ciągu doby. Nawilżenie narasta w kolejnych dniach.", img: "/media/zabiegi/mezo/v-po.jpg" },
  ],
  series: {
    kind: "ingredients",
    note: "Najlepsze efekty daje seria zabiegów, którą ustalamy na konsultacji.",
    title: "Co jest w preparacie",
    labTitle: ["Co jest", "w preparacie"],
    cycleNote: "Koktajl do mezoterapii to kilka składników, z których każdy robi w skórze coś innego. Sprawdź, za co odpowiadają.",
    labNote: "Ilustracja poglądowa. Skład zależy od preparatu, który dobieramy na konsultacji.",
    steps: [], packs: [],
    labSteps: [
      { k: "Hialuron", title: "Kwas hialuronowy wiąże wodę", txt: "Kwas hialuronowy przyciąga i zatrzymuje cząsteczki wody. Skóra jest lepiej nawilżona, gładsza i bardziej elastyczna." },
      { k: "Witaminy", title: "Chronią przed wolnymi rodnikami", txt: "Witaminy działają jak antyoksydanty: neutralizują wolne rodniki, które przyspieszają starzenie się skóry." },
      { k: "Aminokwasy", title: "Budulec kolagenu", txt: "Z aminokwasów skóra składa kolagen i elastynę. Dostarczone w preparacie wspierają ich produkcję." },
      { k: "Minerały", title: "Mikroelementy wspierają komórki", txt: "Minerały, takie jak cynk, miedź czy krzem, są potrzebne enzymom, które odpowiadają za odnowę skóry." },
    ],
  },
  device: {
    name: "Igła i Vital Injector", img: "/media/zabiegi/mezo/sprzet.jpg",
    txt: "Mezoterapię wykonujemy na dwa sposoby. Ten sam preparat, inna technika podania: dobieramy ją do partii ciała i Twoich preferencji.",
    chips: ["Preparat dobrany do skóry", "Znieczulenie w razie potrzeby", "Twarz, szyja, dekolt, ciało"],
    pair: [
      { name: "Ręcznie", txt: "Cienka igła i precyzyjne mikrowkłucia. Pozwala dokładnie opracować okolice oczu, skórę głowy, szyję i dekolt." },
      { name: "Vital Injector", txt: "Urządzenie podaje preparat automatycznie, równo i na stałą głębokość. Zabieg jest mniej odczuwalny i powtarzalny." },
    ],
  },
  safety: { no: EST_NO, prep: ["Powiedz nam o lekach, zwłaszcza rozrzedzających krew", "Przyjdź bez makijażu", "Przez dobę po zabiegu bez makijażu, sauny i basenu"] },
  price: {
    from: "od 350 zł", note: "Cena zależy od partii i preparatu. Pakiet zabiegów ustalamy na konsultacji.",
    list: [["Twarz", "500–650 zł"], ["Twarz + szyja", "600–750 zł"], ["Skóra głowy", "400 zł"]],
    packs: { options: [
      { label: "Ręcznie", sub: "Cena twarzy zależy od preparatu.", rows: [
        { label: "Twarz", price: "500–650 zł" }, { label: "Twarz + szyja", price: "600–750 zł" }, { label: "Twarz, szyja i dekolt", price: "700–800 zł" },
        { label: "Okolice oczu", price: "350–450 zł" }, { label: "Skóra głowy", price: "400 zł" }, { label: "Pośladki", sub: "terapia cellulitu", price: "600 zł" }, { label: "Biust", sub: "terapia ujędrniająca", price: "600 zł" },
      ] },
      { label: "Vital Injector", rows: [
        { label: "Twarz", price: "550 zł" }, { label: "Twarz + szyja", price: "650 zł" }, { label: "Twarz, szyja i dekolt", price: "800 zł" },
        { label: "Uda", sub: "terapia cellulitu", price: "650 zł" }, { label: "Pośladki", sub: "terapia cellulitu", price: "650 zł" }, { label: "Biust", sub: "terapia ujędrniająca", price: "650 zł" },
      ] },
      { label: "Preparaty", sub: "Skinboostery z kwasem hialuronowym.", rows: [
        { label: "Aquashine", sub: "2 ml", price: "650 zł" }, { label: "Neauvia Hydro Deluxe", sub: "2,5 ml", price: "650 zł" }, { label: "Neauvia Hydro", price: "1100 zł" },
      ] },
    ] },
  },
  knowledge: {
    lead: "Fakty z badań nad mezoterapią kwasem hialuronowym.",
    list: [
      { stat: { v: "+35%", l: "nawilżenia skóry po trzech zabiegach w badaniu z grupą kontrolną" }, q: "Czy mezoterapia naprawdę nawilża?", a: [
        "W badaniu porównującym połowy twarzy po trzech zabiegach kwasem hialuronowym nawilżenie skóry wzrosło o 35%, a jędrność o 27%. Drobne zmarszczki były płytsze.",
      ], src: [{ label: "Non-cross-linked HA gel vs saline, split-face RCT, PMC 2023", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10005802/" }] },
      { stat: { v: "55 kobiet", l: "w badaniu: skóra bardziej elastyczna i promienna" }, q: "Co jeszcze się zmienia?", a: [
        "W randomizowanym badaniu 55 kobiet mezoterapia kwasem hialuronowym poprawiła elastyczność skóry i blask cery, a efekt utrzymywał się po zakończeniu serii.",
      ], src: [{ label: "HA-based mesotherapy, Arch Dermatol Res 2013", href: "https://link.springer.com/article/10.1007/s00403-013-1360-7" }] },
      { stat: { v: "Co kilka miesięcy", l: "zabieg przypominający utrzymuje efekt" }, q: "Jak utrzymać efekt?", a: [
        "Przegląd badań nad mezoterapią kwasem hialuronowym wskazuje, że efekt warto podtrzymywać zabiegami co kilka miesięcy.",
      ], src: [{ label: "HA-based mesotherapy for facial rejuvenation, J Cosmet Dermatol 2022", href: "https://pubmed.ncbi.nlm.nih.gov/36098653/" }] },
    ],
  },
  related: [EST_REL.oczy, EST_REL.dermapen, EST_REL.foto],
  who: EST_WHO,
  faq: [
    { q: "Na czym polega mezoterapia igłowa?", a: "To mikronakłucia, którymi podajemy do skóry preparat z kwasem hialuronowym, witaminami i aminokwasami. Nawilża, odżywia i odmładza skórę." },
    { q: "Czym różni się Vital Injector od mezoterapii ręcznej?", a: "Preparat jest ten sam. Vital Injector podaje go automatycznie, równo i na stałą głębokość, więc zabieg jest mniej odczuwalny. Ręcznie łatwiej opracować małe i delikatne miejsca." },
    { q: "Czy zabieg boli?", a: "W razie potrzeby znieczulamy skórę miejscowo. Zabieg jest dobrze tolerowany." },
    { q: "Jakie partie można zrobić?", a: "Twarz, okolice oczu, szyję, dekolt, skórę głowy przy wypadaniu włosów, a także pośladki, uda i biust." },
    { q: "Ile zabiegów potrzebuję?", a: "Najlepsze efekty daje seria, którą ustalamy na konsultacji." },
    { q: "Jak długo utrzymuje się efekt?", a: "Nawilżenie i lepsza kondycja skóry utrzymują się kilka miesięcy. Żeby je podtrzymać, warto powtarzać zabieg co kilka miesięcy." },
  ],
};

/** Mezoterapia pod oczy — treść ze starej podstrony …/mezoterapia-iglowa-pod-oczy/ (12.2026). */
export const OCZY: Treatment = {
  slug: "mezoterapia-pod-oczy", cat: "Kosmetologia estetyczna", catHref: EST,
  name: "Mezoterapia", nameEm: "pod oczy",
  promise: "Jaśniejsze cienie, płytsze kurze łapki i nawilżona skóra pod oczami. Dobieramy jeden z trzech preparatów: Vitaran, Sunekos 200 albo RRS Eyes.",
  video: { title: "Mezoterapia pod oczy", poster: "/media/zabiegi/oczy/film.jpg", dur: "0:35" },
  facts: [
    { k: "Odczucia", v: "znieczulenie w razie potrzeby" },
    { k: "Seria", v: "pakiety 3 i 5" },
    { k: "Rekonwalescencja", v: "krótka" },
    { k: "Cena", v: "od 350 zł" },
  ],
  problemsLead: "Skóra pod oczami jest kilka razy cieńsza niż na policzkach, dlatego szybko pokazuje zmęczenie.",
  problems: [
    { name: "Cienie pod oczami", img: "/media/zabiegi/oczy/p-cienie.jpg", txt: "Ciemniejsza skóra, przez którą prześwitują naczynia." },
    { name: "Opuchnięte spojrzenie", img: "/media/zabiegi/oczy/p-opuchlizna.jpg", txt: "Zmęczony wygląd i obrzęk pod oczami." },
    { name: "Kurze łapki", img: "/media/zabiegi/oczy/p-zmarszczki.jpg", txt: "Drobne zmarszczki w kącikach oczu." },
    { name: "Cienka, sucha skóra", img: "/media/zabiegi/oczy/p-skora.jpg", txt: "Skóra, która straciła nawilżenie i elastyczność." },
  ],
  ba: [
    { img: "/media/zabiegi/oczy/ba-cienie.jpg", title: "Cienie pod oczami", tb: true },
    { img: "/media/zabiegi/oczy/ba-zmarszczki.jpg", title: "Kurze łapki", tb: true },
    { img: "/media/zabiegi/oczy/ba-oko.jpg", title: "Skóra pod okiem", tb: true },
    { img: "/media/zabiegi/oczy/ba-spojrzenie.jpg", title: "Spojrzenie" },
  ],
  how: {
    art: "needle", variant: "eyes",
    intro: "Mikrodawki preparatu podajemy cienką igłą w skórę pod oczami i wokół nich.",
    lead: "Preparaty z kwasem hialuronowym, aminokwasami, peptydami albo polinukleotydami nawilżają i pogrubiają cienką skórę oraz poprawiają mikrokrążenie. Dzięki temu cienie są mniej widoczne, a drobne zmarszczki płytsze.",
    points: ["Trzy preparaty do wyboru", "Krótki i precyzyjny zabieg", "Efekt narasta w kolejnych dniach"],
  },
  visit: [
    { k: "Przed", title: "Analiza skóry", txt: "Oceniamy skórę i to, co powoduje cienie. Dobieramy preparat i w razie potrzeby znieczulamy okolicę oczu.", img: "/media/zabiegi/oczy/v-analiza.jpg" },
    { k: "Etap 1", title: "Mikronakłucia", txt: "Kosmetolog podaje preparat płytkimi, precyzyjnymi wkłuciami pod oczami i w kącikach oczu.", img: "/media/zabiegi/oczy/v-zabieg.jpg" },
    { k: "Etap 2", title: "Światło LED", txt: "Na koniec lampa LED wycisza skórę. Po zabiegu wracasz do swoich zajęć.", img: "/media/zabiegi/oczy/v-led.jpg" },
  ],
  series: {
    swatch: "shadow",
    note: "Najlepsze efekty daje seria. Pakiet 3 zabiegów jest tańszy o 10%, pakiet 5 zabiegów o 15%.",
    title: "Efekt buduje seria",
    steps: [
      { k: "Pierwszy zabieg", when: "start", txt: "Skóra pod oczami jest lepiej nawilżona.", lvl: 1 },
      { k: "Kolejne zabiegi", when: "kolejne tygodnie", txt: "Cienie jaśnieją, drobne zmarszczki są płytsze.", lvl: .55 },
      { k: "Koniec serii", when: "po pakiecie", txt: "Świeże, wypoczęte spojrzenie.", lvl: .2 },
    ],
    packs: [["Pakiet 3", "−10%"], ["Pakiet 5", "−15%"]],
  },
  device: {
    name: "Vitaran, Sunekos 200 i RRS Eyes", img: "/media/zabiegi/oczy/sprzet.jpg",
    txt: "Trzy preparaty do cienkiej skóry pod oczami. Wybieramy jeden na konsultacji, zależnie od tego, co powoduje cienie i jak wygląda skóra.",
    chips: ["Okolica oczu", "Cienka igła", "Preparat dobrany do skóry"],
    pair: [
      { name: "Vitaran", txt: "Polinukleotydy, czyli oczyszczone fragmenty DNA ryb łososiowatych. Wspierają regenerację i gęstość cienkiej skóry." },
      { name: "Sunekos 200", txt: "Kwas hialuronowy z sześcioma aminokwasami. Nawilża i pobudza skórę do odbudowy kolagenu i elastyny." },
      { name: "RRS Eyes", txt: "Kwas hialuronowy z antyoksydantami i składnikami poprawiającymi mikrokrążenie, stworzony z myślą o cieniach." },
    ],
  },
  safety: { no: EST_NO, prep: ["Przyjdź bez makijażu oczu", "Zdejmij soczewki kontaktowe przed zabiegiem", "Powiedz nam o lekach, zwłaszcza rozrzedzających krew", "Przez dobę po zabiegu bez makijażu oczu"] },
  price: {
    from: "od 350 zł", note: "Cena za zabieg zależy od preparatu. Pakiet 3 zabiegów taniej o 10%, pakiet 5 zabiegów taniej o 15%.",
    list: [["Vitaran", "450 zł"], ["Sunekos 200", "450 zł"], ["RRS Eyes", "350 zł"]],
  },
  knowledge: {
    lead: "Fakty z badań nad zabiegami w okolicy oczu.",
    list: [
      { stat: { v: "6 → 3", l: "tyle wynosiła średnia ocena cieni przed serią i miesiąc po niej" }, q: "Czy mezoterapia rozjaśnia cienie?", a: [
        "W badaniu kobiet w wieku 30–55 lat trzy zabiegi preparatem z kwasem hialuronowym i aminokwasami, co 15 dni, wyraźnie rozjaśniły cienie i spłyciły zmarszczki w okolicy oczu.",
      ], src: [{ label: "HA and amino acid mixture in the periorbital region, CCID 2023", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10084865/" }] },
      { stat: { v: "Polinukleotydy", l: "lepsza elastyczność i nawilżenie niż po samym kwasie hialuronowym" }, q: "Po co polinukleotydy?", a: [
        "W badaniu porównującym obie strony twarzy polinukleotydy dały lepszą poprawę elastyczności, nawilżenia i gładkości skóry pod oczami niż sam kwas hialuronowy.",
      ], src: [{ label: "Polynucleotide vs HA fillers, periocular split-face RCT, J Dermatol Treat 2022", href: "https://pubmed.ncbi.nlm.nih.gov/32248707/" }] },
      { stat: { v: "Kilka przyczyn", l: "cieni pod oczami, dlatego zaczynamy od oceny skóry" }, q: "Dlaczego cienie bywają uporczywe?", a: [
        "Cienie mogą wynikać z prześwitujących naczyń, przebarwień, cienkiej i wiotkiej skóry albo z budowy twarzy. Na konsultacji sprawdzamy przyczynę i mówimy szczerze, ile może zmienić mezoterapia.",
      ], src: [{ label: "Dark circles: causes and treatment options, PMC 2021", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7992473" }] },
    ],
  },
  related: [EST_REL.mezo, EST_REL.dermapen, EST_REL.foto],
  who: EST_WHO,
  faq: [
    { q: "Na czym polega mezoterapia pod oczy?", a: "To mikronakłucia, którymi podajemy pod oczy kwas hialuronowy, aminokwasy, peptydy albo polinukleotydy. Nawilżają, rozjaśniają i wygładzają skórę." },
    { q: "Który preparat wybrać?", a: "Dobieramy go na konsultacji. Vitaran wspiera regenerację cienkiej skóry, Sunekos 200 nawilża i pobudza kolagen, a RRS Eyes celuje w cienie i mikrokrążenie." },
    { q: "Czy zabieg boli?", a: "W razie potrzeby znieczulamy skórę miejscowo. Zabieg jest krótki i dobrze tolerowany." },
    { q: "Czy usuwa cienie pod oczami?", a: "Może je wyraźnie rozjaśnić i wygładzić drobne zmarszczki. Efekt zależy od przyczyny cieni, dlatego zaczynamy od oceny skóry." },
    { q: "Ile zabiegów potrzebuję?", a: "Najlepiej działa seria. Pakiet 3 zabiegów jest tańszy o 10%, pakiet 5 zabiegów o 15%." },
    { q: "Jak długo utrzymuje się efekt?", a: "Kilka miesięcy, zależnie od preparatu i skóry. Potem wystarczy zabieg przypominający." },
  ],
};

/** Dermapen 4.0 — treść ze starej podstrony …/mezoterapia-mikroiglowa/ (12.2026). */
export const DERMAPEN: Treatment = {
  slug: "dermapen", cat: "Kosmetologia estetyczna", catHref: EST,
  name: "Dermapen", nameEm: "4.0",
  promise: "Mniejsze pory, gładsze ślady po trądziku i jędrniejsza skóra. Mikronakłucia oryginalnym Dermapenem 4.0 pobudzają skórę do budowy nowego kolagenu.",
  video: { title: "Dermapen 4.0", poster: "/media/zabiegi/dermapen/film.jpg", dur: "0:38" },
  facts: [
    { k: "Odczucia", v: "znieczulenie miejscowe" },
    { k: "Zaczerwienienie", v: "do doby" },
    { k: "Seria", v: "pakiety 3 i 5" },
    { k: "Cena", v: "od 799 zł" },
  ],
  problemsLead: "Mikronakłucia pracują na strukturę skóry: wygładzają, zagęszczają i ujędrniają.",
  problems: [
    { name: "Ślady po trądziku", img: "/media/zabiegi/dermapen/p-blizny.jpg", txt: "Zanikowe blizny i nierówna powierzchnia skóry." },
    { name: "Rozszerzone pory", img: "/media/zabiegi/dermapen/p-pory.jpg", txt: "Widoczne pory i szorstka struktura skóry." },
    { name: "Zmarszczki i wiotkość", img: "/media/zabiegi/dermapen/p-zmarszczki.jpg", txt: "Drobne zmarszczki i skóra, która straciła jędrność." },
    { name: "Rozstępy", img: "/media/zabiegi/dermapen/p-rozstepy.jpg", txt: "Rozstępy i blizny na ciele." },
  ],
  ba: [
    { img: "/media/zabiegi/dermapen/ba-blizny.jpg", title: "Skóra po trądziku" },
    { img: "/media/zabiegi/dermapen/ba-twarz.jpg", title: "Struktura skóry", tb: true },
    { img: "/media/zabiegi/dermapen/ba-koloryt.jpg", title: "Zmarszczki przy oku", tb: true },
    { img: "/media/zabiegi/dermapen/ba-rozstepy.jpg", title: "Rozstępy na brzuchu", tb: true },
    { img: "/media/zabiegi/karbo/ba-rozstepy.jpg", title: "Rozstępy na pośladku" },
    { img: "/media/zabiegi/tradzik/ba-zapalny.jpg", title: "Trądzik zapalny" },
  ],
  how: {
    art: "needle", variant: "pen",
    intro: "Głowica Dermapen 4.0 robi w skórze setki mikrokanalików. Głębokość igieł ustawiamy do problemu i miejsca na twarzy.",
    lead: "Kontrolowane mikrouszkodzenia uruchamiają naprawę skóry i produkcję kolagenu, a przez kanaliki serum wnika znacznie głębiej. Skóra staje się gładsza, gęstsza i bardziej jednolita.",
    points: ["Znieczulenie miejscowe", "Zaczerwienienie mija zwykle w ciągu doby", "Efekt buduje się przez kolejne tygodnie"],
  },
  visit: [
    EST_CONSULT,
    { k: "Etap 1", title: "Serum na skórę", txt: "Na oczyszczoną i znieczuloną skórę nakładamy serum dobrane do problemu.", img: "/media/zabiegi/dermapen/v-serum.jpg" },
    { k: "Etap 2", title: "Mikronakłucia", txt: "Kosmetolog prowadzi Dermapen po skórze. Igły robią precyzyjne mikrokanaliki, a serum wnika w głąb.", img: "/media/zabiegi/dermapen/v-zabieg.jpg" },
  ],
  series: {
    kind: "depth",
    note: "Najlepsze efekty daje seria. Pakiet 3 zabiegów jest tańszy o 10%, pakiet 5 zabiegów o 15%.",
    title: "Jak głęboko pracują igły",
    labTitle: ["Jak głęboko", "pracują igły"],
    cycleNote: "Głębokość igieł dobieramy do problemu: płycej na koloryt i blask, głębiej na blizny. Sprawdź, co dzieje się przy każdej głębokości.",
    labNote: "Ilustracja poglądowa. Głębokość ustawia kosmetolog po ocenie skóry.",
    steps: [], packs: [],
    labSteps: [
      { k: "0,5 mm", title: "Koloryt i blask", txt: "Igły pracują płytko. Serum lepiej się wchłania, a skóra odzyskuje blask i wyrównany koloryt." },
      { k: "1,0 mm", title: "Pory i drobne zmarszczki", txt: "Mikrokanaliki sięgają skóry właściwej. Skóra zaczyna budować nowy kolagen, pory są mniej widoczne." },
      { k: "1,5 mm", title: "Ślady po trądziku", txt: "Głębsze kanaliki przebudowują zanikowe blizny. Na blizny w badaniach stosuje się igły 1,5–2 mm." },
      { k: "2,0 mm", title: "Głębsze blizny i rozstępy", txt: "Najgłębsza praca, na grubszej skórze i na ciele, np. na rozstępach." },
    ],
  },
  device: {
    name: "Dermapen 4.0", img: "/media/zabiegi/dermapen/sprzet.jpg",
    txt: "Oryginalne urządzenie do mikronakłuć. Głowica ze sterylnymi igłami pracuje szybko i równo, a głębokość ustawiamy do problemu i miejsca na twarzy.",
    chips: ["Sterylny kartridż na każdy zabieg", "Regulowana głębokość", "Twarz, szyja, dekolt"],
  },
  safety: {
    no: ["Aktywny trądzik i stany zapalne w miejscu zabiegu", "Opryszczka i infekcje skóry", "Skłonność do bliznowców", "Ciąża i karmienie piersią", "Izotretynoina w ostatnich 6 miesiącach", "Zaburzenia krzepnięcia"],
    prep: ["Na tydzień przed zabiegiem odstaw retinol i kwasy", "Przed zabiegiem bez opalania", "Przyjdź bez makijażu", "Po zabiegu przez dobę bez makijażu, potem codziennie filtr SPF"],
  },
  price: {
    from: "od 799 zł", note: "Pakiet 3 zabiegów taniej o 10%, pakiet 5 zabiegów taniej o 15%.",
    list: [["Twarz", "799 zł"], ["Twarz + szyja", "899 zł"], ["Twarz, szyja i dekolt", "999 zł"], ["Dermapen 4.0 + osocze PRP", "999 zł"]],
  },
  knowledge: {
    lead: "Fakty z badań nad mikronakłuwaniem.",
    list: [
      { stat: { v: "Więcej kolagenu", l: "typu I, III i VII w skórze po serii 6 zabiegów" }, q: "Czy mikronakłucia naprawdę budują kolagen?", a: [
        "W badaniu z oceną pod mikroskopem sześć zabiegów co dwa tygodnie zwiększyło ilość kolagenu typu I, III i VII oraz nowo powstałego kolagenu w skórze twarzy.",
      ], src: [{ label: "Multiple microneedling sessions for facial rejuvenation, CCID 2015", href: "https://pubmed.ncbi.nlm.nih.gov/26096653/" }] },
      { stat: { v: "1,5–2 mm", l: "głębokość igieł na blizny" }, q: "Dlaczego głębokość ma znaczenie?", a: [
        "Igły dobiera się do problemu i miejsca. Na blizny stosuje się dłuższe igły, 1,5–2 mm, a płycej pracuje się na koloryt i drobne zmarszczki.",
      ], src: [{ label: "Microneedling, StatPearls (NCBI)", href: "https://www.ncbi.nlm.nih.gov/books/NBK459344/" }] },
      { stat: { v: "Co 4 tygodnie", l: "typowy odstęp między zabiegami na blizny potrądzikowe" }, q: "Jak często robić zabiegi?", a: [
        "W przeglądzie badań nad bliznami potrądzikowymi najczęściej robiono trzy zabiegi w odstępie około 4 tygodni. Skóra potrzebuje czasu, żeby zbudować nowy kolagen.",
      ], src: [{ label: "Microneedling for acne scars: systematic review, PMC 2017", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5418754" }] },
      { stat: { v: "Bez przebarwień", l: "naskórek zostaje nienaruszony" }, q: "Czy to bezpieczne dla ciemniejszej karnacji?", a: [
        "Mikronakłucia nie usuwają naskórka, dlatego ryzyko przebarwień jest niskie. Blizna jest stopniowo zastępowana prawidłowym kolagenem.",
      ], src: [{ label: "Percutaneous collagen induction, Clin Dermatol 2008", href: "https://pubmed.ncbi.nlm.nih.gov/18472060/" }] },
    ],
  },
  related: [EST_REL.mezo, EST_REL.oczy, { name: "Usuwanie przebarwień", for: "Plamy po słońcu i trądziku", img: "/media/cards/peelingi-laser.jpg", href: "/laseroterapia/usuwanie-przebarwien" }],
  who: EST_WHO,
  faq: [
    { q: "Na czym polega zabieg Dermapen 4.0?", a: "To mikronakłucia, które robią w skórze mikrokanaliki. Pobudzają produkcję kolagenu i pomagają serum wniknąć głębiej." },
    { q: "Czy zabieg boli?", a: "Skórę znieczulamy miejscowo, więc zabieg jest komfortowy." },
    { q: "Na co pomaga?", a: "Na strukturę i jędrność skóry, ślady po trądziku, rozszerzone pory, drobne zmarszczki i rozstępy." },
    { q: "Czy skóra jest czerwona po zabiegu?", a: "Tak, przez kilka do kilkunastu godzin. Zaczerwienienie mija zwykle w ciągu doby." },
    { q: "Czym jest Dermapen z osoczem PRP?", a: "Zamiast serum podajemy przez mikrokanaliki osocze z Twojej krwi, bogate w czynniki wzrostu. Wspiera regenerację skóry." },
    { q: "Ile zabiegów potrzebuję?", a: "Najlepsze efekty daje seria, którą ustalamy na konsultacji. Pakiety 3 i 5 zabiegów są tańsze." },
    { q: "Jak długo utrzymuje się efekt?", a: "Nowy kolagen zostaje w skórze na długo, ale skóra dalej się starzeje. Żeby utrzymać efekt, warto raz na jakiś czas zrobić zabieg przypominający." },
  ],
};


/** Osocze i fibryna — jedna podstrona dla …/osocze-bogatoplytkowe/ i …/fibryna-bogatoplytkowa/ (12.2026):
    ten sam przebieg (pobranie krwi, wirowanie, podanie) i te same partie, różni się postać preparatu (płyn albo żel). */
export const OSOCZE: Treatment = {
  slug: "osocze-i-fibryna", cat: "Kosmetologia estetyczna", catHref: EST,
  name: "Osocze", nameEm: "i fibryna",
  promise: "Regeneracja skóry i włosów z Twojej własnej krwi. Osocze PRP i fibryna PRF niosą czynniki wzrostu, które pobudzają skórę do odnowy.",
  video: { title: "Osocze i fibryna", poster: "/media/zabiegi/osocze/film.jpg", dur: "0:36" },
  facts: [
    { k: "Preparat", v: "z Twojej krwi" },
    { k: "Odczucia", v: "znieczulenie w razie potrzeby" },
    { k: "Rekonwalescencja", v: "krótka" },
    { k: "Cena", v: "od 599 zł" },
  ],
  problemsLead: "Osocze i fibryna pracują tam, gdzie skóra potrzebuje regeneracji: na twarzy, pod oczami i na skórze głowy.",
  problems: [
    { name: "Zmęczona cera", img: "/media/zabiegi/osocze/p-twarz.jpg", txt: "Szara skóra bez blasku, która wolno się regeneruje." },
    { name: "Skóra pod oczami", img: "/media/zabiegi/osocze/p-oczy.jpg", txt: "Cienka skóra, cienie i drobne zmarszczki." },
    { name: "Zmarszczki wokół ust", img: "/media/zabiegi/osocze/p-bruzdy.jpg", txt: "Linie przy ustach i skóra, która traci jędrność." },
    { name: "Przerzedzone włosy", img: "/media/zabiegi/osocze/p-glowa.jpg", txt: "Wypadanie włosów i coraz rzadsze zakola." },
  ],
  ba: [
    { img: "/media/zabiegi/osocze/ba-twarz.jpg", title: "Twarz po serii" },
    { img: "/media/zabiegi/osocze/ba-bruzdy.jpg", title: "Okolice ust", tb: true },
    { img: "/media/zabiegi/mezo/ba-twarz2.jpg", title: "Koloryt twarzy" },
    { img: "/media/zabiegi/stym/ba-owal.jpg", title: "Usta i owal", tb: true },
    { img: "/media/zabiegi/oczy/ba-spojrzenie.jpg", title: "Spojrzenie" },
    { img: "/media/zabiegi/oczy/ba-cienie.jpg", title: "Cienie pod oczami", tb: true },
  ],
  how: {
    art: "needle", variant: "prp",
    intro: "Pobieramy trochę Twojej krwi i odwirowujemy ją. Powstaje osocze albo fibryna z dużą ilością płytek krwi. Ten preparat podajemy w skórę.",
    lead: "Płytki uwalniają czynniki wzrostu. To sygnał dla skóry, żeby się regenerowała, budowała kolagen i była lepiej ukrwiona. Fibryna ma postać żelu, więc oddaje czynniki wzrostu dłużej.",
    points: ["Preparat z Twojej krwi, bez ryzyka uczulenia", "Twarz, szyja, dekolt, okolice oczu i skóra głowy", "Efekt narasta w kolejnych tygodniach"],
  },
  visit: [
    { k: "Przed", title: "Konsultacja", txt: "Oceniamy skórę albo skórę głowy i wybieramy osocze lub fibrynę. Sprawdzamy przeciwwskazania.", img: "/media/zabiegi/osocze/v-analiza.jpg" },
    { k: "Etap 1", title: "Podanie", txt: "Krew odwirowujemy na miejscu. Gotowy preparat podajemy mikronakłuciami w skórę twarzy albo głowy.", img: "/media/zabiegi/osocze/v-zabieg.jpg" },
    { k: "Etap 2", title: "Światło LED", txt: "Na koniec lampa LED wycisza skórę. Po zabiegu wracasz do swoich zajęć.", img: "/media/zabiegi/osocze/v-led.jpg" },
  ],
  series: {
    kind: "blood",
    note: "Najlepsze efekty daje seria. Pakiet 3 zabiegów jest tańszy o 10%, pakiet 5 zabiegów o 15%.",
    title: "Z Twojej krwi do skóry",
    labTitle: ["Z Twojej krwi", "do skóry"],
    cycleNote: "Osocze i fibrynę przygotowujemy na miejscu, w czasie jednej wizyty. Zobacz, co dzieje się z krwią krok po kroku.",
    labNote: "Ilustracja poglądowa. Osocze czy fibrynę dobieramy na konsultacji.",
    steps: [], packs: [],
    labSteps: [
      { k: "Pobranie", title: "Pobieramy trochę Twojej krwi", txt: "Krew pobieramy z żyły, jak przy zwykłym badaniu. Trafia do sterylnych, jednorazowych probówek." },
      { k: "Wirowanie", title: "Wirówka rozdziela krew", txt: "Krew rozdziela się na warstwy. Na dole zostają czerwone krwinki, na górze złocisty płyn pełen płytek krwi." },
      { k: "PRP czy PRF", title: "Płyn albo żel", txt: "Osocze PRP jest płynne. Fibrynę PRF przygotowujemy bez środka przeciwkrzepliwego, więc ścina się w żel i oddaje czynniki wzrostu dłużej." },
      { k: "Podanie", title: "Czynniki wzrostu w skórze", txt: "Preparat podajemy mikronakłuciami. Płytki uwalniają czynniki wzrostu, a skóra zaczyna się regenerować i budować kolagen." },
    ],
  },
  device: {
    name: "Osocze PRP i fibryna PRF", img: "/media/zabiegi/osocze/sprzet.jpg",
    txt: "Oba preparaty powstają z Twojej krwi w sterylnych probówkach. Od probówki i sposobu wirowania zależy, czy dostaniesz płynne osocze, czy żel fibryny.",
    chips: ["Sterylne, jednorazowe probówki", "Twoja własna krew", "Twarz, oczy, skóra głowy"],
    pair: [
      { name: "Osocze PRP", txt: "Płynny koncentrat płytek krwi. Dobrze rozprowadza się w skórze i sprawdza się na twarzy, szyi, dekolcie i skórze głowy." },
      { name: "Fibryna PRF", txt: "Żel bez dodatków, który oddaje czynniki wzrostu dłużej. Polecamy go szczególnie pod oczy, gdzie skóra jest najcieńsza." },
    ],
  },
  safety: {
    no: ["Ciąża i karmienie piersią", "Choroby krwi i zaburzenia krzepnięcia", "Leki przeciwzakrzepowe", "Infekcje, gorączka i stany zapalne w miejscu zabiegu", "Choroby nowotworowe"],
    prep: ["Dzień przed zabiegiem pij dużo wody", "Przyjdź po lekkim posiłku", "Powiedz nam o lekach, zwłaszcza rozrzedzających krew", "Przez dobę po zabiegu bez makijażu, sauny i basenu"],
  },
  price: {
    from: "od 599 zł", note: "Pakiet 3 zabiegów taniej o 10%, pakiet 5 zabiegów taniej o 15%.",
    list: [["Skóra głowy", "od 599 zł"], ["Twarz", "799 zł"], ["Twarz + szyja", "899 zł"], ["Twarz, szyja i dekolt", "999 zł"]],
    packs: { options: [
      { label: "Osocze PRP", rows: [
        { label: "Skóra głowy", price: "599 zł" }, { label: "Twarz", price: "799 zł" }, { label: "Twarz + szyja", price: "899 zł" },
        { label: "Twarz, szyja i dekolt", price: "999 zł" }, { label: "Dermapen 4.0 + osocze", sub: "mikronakłucia z osoczem", price: "999 zł" },
      ] },
      { label: "Fibryna PRF", rows: [
        { label: "Skóra głowy", price: "699 zł" }, { label: "Twarz", price: "799 zł" }, { label: "Twarz + szyja", price: "899 zł" },
        { label: "Twarz, szyja i dekolt", price: "999 zł" }, { label: "Plasma Complex Premium", sub: "3 probówki: I-PRF i S-PRF", price: "1199 zł" },
      ] },
    ] },
  },
  knowledge: {
    lead: "Fakty z badań nad osoczem i fibryną.",
    list: [
      { stat: { v: "6 miesięcy", l: "po tylu badanie z placebo wykazało gładszą skórę po osoczu" }, q: "Czy osocze naprawdę działa?", a: [
        "W randomizowanym badaniu osocze podano w jeden policzek, a sól fizjologiczną w drugi. Pół roku później skóra po stronie osocza miała wyraźnie lepszą strukturę.",
      ], src: [{ label: "PRP for photoaged facial skin, RCT, JAMA Dermatol 2018", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6583756" }] },
      { stat: { v: "Struktura skóry", l: "na nią osocze działa w badaniach najlepiej" }, q: "Czego się spodziewać?", a: [
        "Przegląd badań pokazuje, że osocze najwyraźniej poprawia strukturę i wygląd skóry twarzy. Korzyść mogą odnieść też drobne zmarszczki i przebarwienia wokół oczu.",
      ], src: [{ label: "Safety and effectiveness of PRP for skin aging, Arch Dermatol Res 2020", href: "https://pubmed.ncbi.nlm.nih.gov/31628542/" }] },
      { stat: { v: "Druga generacja", l: "fibryna to rozwinięcie osocza, w postaci żelu" }, q: "Czym fibryna różni się od osocza?", a: [
        "Fibrynę przygotowuje się podobnie jak osocze, ale bez środka przeciwkrzepliwego. Tworzy żel, z którego czynniki wzrostu uwalniają się stopniowo. Oba preparaty są bezpieczne i dobrze tolerowane.",
      ], src: [{ label: "Autologous platelet concentrates for facial rejuvenation, PMC 2022", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9444188" }] },
    ],
  },
  related: [EST_REL.stym, EST_REL.dermapen, EST_REL.oczy],
  who: EST_WHO,
  faq: [
    { q: "Czym różni się osocze od fibryny?", a: "Oba preparaty powstają z Twojej krwi. Osocze PRP jest płynne, a fibryna PRF ma postać żelu i oddaje czynniki wzrostu dłużej. Na konsultacji doradzimy, który wybrać." },
    { q: "Czy zabieg boli?", a: "Pobranie krwi wygląda jak przy zwykłym badaniu. Skórę w razie potrzeby znieczulamy, więc zabieg jest dobrze tolerowany." },
    { q: "Czy preparat może uczulić?", a: "Nie. Osocze i fibryna powstają z Twojej własnej krwi, więc ryzyko uczulenia praktycznie nie istnieje." },
    { q: "Czy osocze pomaga na wypadanie włosów?", a: "Tak. W badaniach osocze zwiększało gęstość włosów przy łysieniu androgenowym. Najlepiej zacząć, zanim mieszki włosowe zanikną." },
    { q: "Ile zabiegów potrzebuję?", a: "Najlepsze efekty daje seria. Pakiet 3 zabiegów jest tańszy o 10%, pakiet 5 zabiegów o 15%." },
    { q: "Jak długo utrzymuje się efekt?", a: "Efekt narasta przez kilka tygodni po zabiegu i utrzymuje się kilka miesięcy. Potem warto zrobić zabieg przypominający." },
  ],
};

/** Stymulatory tkankowe — treść ze starej podstrony …/stymulatory-tkankowe/ (12.2026): preparaty i ceny. */
export const STYMULATORY: Treatment = {
  slug: "stymulatory-tkankowe", cat: "Kosmetologia estetyczna", catHref: EST,
  name: "Stymulatory", nameEm: "tkankowe",
  promise: "Jędrniejsza, gęstsza i nawilżona skóra bez zmiany rysów twarzy. Profhilo, Sunekos czy Nucleofill pobudzają skórę do budowy własnego kolagenu.",
  video: { title: "Stymulatory tkankowe", poster: "/media/zabiegi/stym/film.jpg", dur: "0:32" },
  facts: [
    { k: "Efekt", v: "naturalny, bez zmiany rysów" },
    { k: "Odczucia", v: "kilka szybkich wkłuć" },
    { k: "Rekonwalescencja", v: "krótka" },
    { k: "Cena", v: "od 650 zł" },
  ],
  problemsLead: "Stymulator nie wypełnia zmarszczek. Poprawia jakość całej skóry, więc twarz wygląda świeżo i naturalnie.",
  problems: [
    { name: "Utrata jędrności", img: "/media/zabiegi/stym/p-wiotkosc.jpg", txt: "Skóra wiotczeje i traci napięcie." },
    { name: "Zmarszczki na czole", img: "/media/zabiegi/stym/p-zmarszczki.jpg", txt: "Linie, które pogłębiają się z wiekiem." },
    { name: "Okolice ust", img: "/media/zabiegi/stym/p-owal.jpg", txt: "Drobne zmarszczki i cienka skóra wokół ust." },
    { name: "Wrażliwa, zmęczona skóra", img: "/media/zabiegi/stym/p-cera.jpg", txt: "Zaczerwieniona skóra z osłabioną barierą." },
  ],
  ba: [
    { img: "/media/zabiegi/stym/ba-czolo.jpg", title: "Czoło i koloryt" },
    { img: "/media/zabiegi/stym/ba-owal.jpg", title: "Okolice ust", tb: true },
    { img: "/media/zabiegi/oczy/ba-cienie.jpg", title: "Cienie pod oczami", tb: true },
    { img: "/media/zabiegi/osocze/ba-bruzdy.jpg", title: "Policzek i bruzdy", tb: true },
    { img: "/media/zabiegi/osocze/ba-twarz.jpg", title: "Twarz po serii" },
    { img: "/media/zabiegi/oczy/ba-zmarszczki.jpg", title: "Kurze łapki", tb: true },
  ],
  how: {
    art: "needle", variant: "stim",
    intro: "Preparat podajemy w kilku lub kilkunastu punktach. Rozchodzi się w skórze jak kropla atramentu w bibule.",
    lead: "Stymulator dostarcza skórze kwas hialuronowy, aminokwasy albo polinukleotydy i pobudza fibroblasty, komórki, które produkują kolagen i elastynę. Skóra gęstnieje, napina się i lepiej trzyma wodę.",
    points: ["Profhilo, Sunekos, Nucleofill i inne", "Twarz, szyja, dekolt i dłonie", "Efekt narasta przez kilka tygodni"],
  },
  visit: [
    { k: "Przed", title: "Plan punktów", txt: "Oceniamy skórę, dobieramy preparat i zaznaczamy punkty, w które go podamy.", img: "/media/zabiegi/stym/v-plan.jpg" },
    { k: "Etap 1", title: "Podanie preparatu", txt: "Kilka szybkich wkłuć cienką igłą. Preparat sam rozchodzi się w skórze.", img: "/media/zabiegi/stym/v-zabieg.jpg" },
    { k: "Etap 2", title: "Po zabiegu", txt: "Drobne grudki w miejscach wkłuć znikają zwykle w ciągu doby. Wracasz do swoich zajęć.", img: "/media/zabiegi/stym/v-po.jpg" },
  ],
  series: {
    kind: "stim",
    note: "Zwykle zalecamy 2–4 zabiegi co kilka tygodni. Liczbę dobieramy do preparatu i skóry.",
    title: "Stymulator, nie wypełniacz",
    labTitle: ["Stymulator,", "nie wypełniacz"],
    cycleNote: "Wypełniacz i stymulator działają zupełnie inaczej. Zobacz, czym się różnią i co dzieje się w skórze po serii.",
    labNote: "Ilustracja poglądowa. Preparat dobieramy na konsultacji.",
    steps: [], packs: [],
    labSteps: [
      { k: "Wypełniacz", title: "Unosi jedno miejsce", txt: "Wypełniacz to gęsty żel, który podnosi konkretną zmarszczkę albo dodaje objętości. Działa od razu, ale tylko tam, gdzie go podano." },
      { k: "Stymulator", title: "Budzi komórki skóry", txt: "Stymulator jest płynny i rozchodzi się szeroko. Pobudza fibroblasty, które zaczynają produkować kolagen i elastynę." },
      { k: "Po serii", title: "Gęstsza skóra wszędzie", txt: "Po kilku tygodniach skóra jest gęstsza, jędrniejsza i lepiej nawilżona na całej powierzchni. Rysy twarzy się nie zmieniają." },
    ],
  },
  device: {
    name: "Profhilo, Sunekos i Nucleofill", img: "/media/zabiegi/stym/sprzet.jpg",
    txt: "Pracujemy na sprawdzonych preparatach. Każdy działa trochę inaczej, dlatego wybieramy go po ocenie skóry.",
    chips: ["Preparat dobrany do skóry", "Cienka igła", "Twarz, szyja, dekolt, dłonie"],
    pair: [
      { name: "Profhilo", txt: "Bardzo duże stężenie kwasu hialuronowego w dwóch formach. Rozpływa się w skórze z kilku punktów, nawilża ją i napina." },
      { name: "Sunekos", txt: "Kwas hialuronowy z aminokwasami, z których skóra buduje kolagen i elastynę. Dobry także pod oczy." },
      { name: "Nucleofill", txt: "Polinukleotydy, które wspierają regenerację skóry. Sprawdzają się przy cienkiej, zmęczonej i wrażliwej skórze." },
    ],
  },
  safety: { no: EST_NO, prep: ["Powiedz nam o lekach, zwłaszcza rozrzedzających krew", "Przyjdź bez makijażu", "Przez dobę po zabiegu bez makijażu, sauny i basenu", "Nie masuj miejsc wkłuć przez kilka dni"] },
  price: {
    from: "od 650 zł", note: "Cena za zabieg zależy od preparatu. Serię dobieramy na konsultacji.",
    list: [["Sunekos 200", "650 zł"], ["Profhilo", "1100 zł"], ["Nucleofill Strong", "1150 zł"]],
    packs: { options: [
      { label: "Preparaty", rows: [
        { label: "Profhilo", price: "1100 zł" }, { label: "Nucleofill Strong", price: "1150 zł" }, { label: "Sunekos 1200", price: "950 zł" },
        { label: "Sisthaema Hevo", price: "950 zł" }, { label: "Mono Derma Fillagen", price: "800 zł" }, { label: "Electri", price: "750 zł" },
        { label: "Linerase", price: "750 zł" }, { label: "Sunekos Performa", price: "699 zł" }, { label: "Sunekos 200", price: "650 zł" },
        { label: "Ejal 40", price: "650 zł" }, { label: "Phormae", price: "650 zł" },
      ] },
    ] },
  },
  knowledge: {
    lead: "Fakty z badań nad stymulatorami tkankowymi.",
    list: [
      { stat: { v: "2 zabiegi", l: "wystarczyły w badaniu, żeby poprawić jędrność skóry szyi" }, q: "Ile zabiegów potrzeba?", a: [
        "W badaniu z udziałem 25 osób w wieku 40–65 lat dwa zabiegi Profhilo w odstępie miesiąca bezpiecznie poprawiły szorstkość i wiotkość skóry szyi.",
      ], src: [{ label: "Hybrid HA complexes for neck skin laxity, PMC 2022", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9509274" }] },
      { stat: { v: "Dwie formy", l: "kwasu hialuronowego w Profhilo: długi i krótki łańcuch" }, q: "Dlaczego Profhilo nie zmienia rysów?", a: [
        "Profhilo łączy kwas hialuronowy o dużej i małej masie cząsteczkowej. Nie tworzy wypełnienia, tylko nawilża skórę i poprawia jej elastyczność.",
      ], src: [{ label: "High and low molecular weight HA hybrid complexes, Eplasty 2015", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4602392" }] },
      { stat: { v: "Polinukleotydy", l: "gładsza skóra i płytsze zmarszczki w przeglądzie badań" }, q: "Co dają polinukleotydy?", a: [
        "Polinukleotydy pochodzą z oczyszczonego DNA ryb łososiowatych. Przegląd badań pokazuje, że poprawiają strukturę skóry i spłycają zmarszczki przy niewielu skutkach ubocznych.",
      ], src: [{ label: "Effectiveness of polynucleotides in esthetic medicine, J Cosmet Dermatol 2024", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11845969/" }] },
    ],
  },
  related: [EST_REL.osocze, EST_REL.tropo, EST_REL.mezo],
  who: EST_WHO,
  faq: [
    { q: "Czym różni się stymulator od wypełniacza?", a: "Wypełniacz unosi jedną zmarszczkę albo dodaje objętości. Stymulator rozchodzi się w skórze i pobudza ją do produkcji kolagenu, więc poprawia jakość całej skóry, bez zmiany rysów." },
    { q: "Który preparat wybrać?", a: "Dobieramy go na konsultacji. Profhilo mocno nawilża i napina, Sunekos dostarcza aminokwasy, a Nucleofill wspiera regenerację cienkiej i wrażliwej skóry." },
    { q: "Czy zabieg boli?", a: "To kilka szybkich wkłuć cienką igłą. Większość osób znosi je bardzo dobrze." },
    { q: "Kiedy widać efekt?", a: "Pierwsze nawilżenie widać po kilku dniach. Pełny efekt narasta przez kilka tygodni, bo tyle skóra potrzebuje na nowy kolagen." },
    { q: "Ile zabiegów potrzebuję?", a: "Zwykle 2–4 zabiegi co kilka tygodni, zależnie od preparatu i skóry." },
    { q: "Jak długo utrzymuje się efekt?", a: "Zwykle kilka miesięcy. Żeby go podtrzymać, wystarczy zabieg przypominający." },
  ],
};

/** Tropokolagen Guna — treść ze starej podstrony …/tropokolagen-guna/ (12.2026). Brak osobnego filmu: kadr z zabiegu. */
export const TROPOKOLAGEN: Treatment = {
  slug: "tropokolagen-guna", cat: "Kosmetologia estetyczna", catHref: EST,
  name: "Tropokolagen", nameEm: "Guna",
  promise: "Gęstsza skóra i płytsze drobne zmarszczki. Kolagen w ampułkach wzmacnia rusztowanie cienkiej skóry twarzy, szyi, dekoltu i okolic oczu.",
  video: { title: "", poster: "/media/zabiegi/tropo/film.jpg", dur: "" },
  facts: [
    { k: "Preparat", v: "kolagen typu I" },
    { k: "Odczucia", v: "delikatne mikrowkłucia" },
    { k: "Rekonwalescencja", v: "bez przerwy" },
    { k: "Cena", v: "od 400 zł" },
  ],
  problemsLead: "Tropokolagen pomaga tam, gdzie skóra jest cienka i traci rusztowanie.",
  problems: [
    { name: "Cienka, zmęczona skóra", img: "/media/zabiegi/tropo/p-skora.jpg", txt: "Skóra, która straciła gęstość i blask." },
    { name: "Kurze łapki", img: "/media/zabiegi/tropo/p-oczy.jpg", txt: "Drobne zmarszczki w kącikach oczu." },
    { name: "Zmarszczki na czole", img: "/media/zabiegi/tropo/p-czolo.jpg", txt: "Poziome linie mimiczne." },
    { name: "Okolice ust", img: "/media/zabiegi/tropo/p-usta.jpg", txt: "Cienka skóra i drobne linie wokół ust." },
  ],
  ba: [
    { img: "/media/zabiegi/tropo/ba-twarz.jpg", title: "Skóra twarzy" },
    { img: "/media/zabiegi/tropo/ba-czolo.jpg", title: "Czoło" },
    { img: "/media/zabiegi/karbo/ba-rozstepy.jpg", title: "Rozstępy na pośladku" },
    { img: "/media/zabiegi/oczy/ba-oko.jpg", title: "Skóra pod okiem", tb: true },
  ],
  how: {
    art: "needle", variant: "coll",
    intro: "Ampułkę kolagenu podajemy delikatnymi mikrowkłuciami w skórę twarzy, szyi, dekoltu albo okolic oczu.",
    lead: "Kolagen typu I to główny budulec skóry właściwej. Podany w skórę wzmacnia jej rusztowanie i pomaga ją odbudować, a skóra staje się gęstsza i bardziej sprężysta.",
    points: ["Kolagen typu I w ampułkach", "Twarz, szyja, dekolt i okolice oczu", "Po zabiegu wracasz do swoich zajęć"],
  },
  visit: [
    EST_CONSULT,
    { k: "Etap 1", title: "Mikrowkłucia", txt: "Kosmetolog podaje kolagen płytkimi, delikatnymi wkłuciami. Liczbę ampułek dobieramy do partii.", img: "/media/zabiegi/tropo/v-zabieg.jpg" },
    { k: "Etap 2", title: "Po zabiegu", txt: "Drobne ślady po wkłuciach znikają zwykle w ciągu doby. Wracasz do swoich zajęć.", img: "/media/zabiegi/tropo/v-po.jpg" },
  ],
  series: {
    swatch: "lines",
    note: "Najlepsze efekty daje seria zabiegów, którą ustalamy na konsultacji.",
    title: "Efekt buduje seria",
    steps: [
      { k: "Pierwszy zabieg", when: "start", txt: "Kolagen trafia w skórę i wzmacnia jej rusztowanie.", lvl: 1 },
      { k: "Kolejne zabiegi", when: "co kilka tygodni", txt: "Skóra gęstnieje, drobne zmarszczki są płytsze.", lvl: .55 },
      { k: "Koniec serii", when: "po kilku zabiegach", txt: "Sprężysta, wygładzona skóra.", lvl: .2 },
    ],
    packs: [],
  },
  device: {
    name: "Ampułki kolagenu Guna", img: "/media/zabiegi/tropo/sprzet.jpg",
    txt: "Wyrób medyczny włoskiej firmy Guna. W ampułce jest kolagen typu I, który wzmacnia strukturę cienkiej skóry.",
    chips: ["Kolagen typu I", "Cienka igła", "Twarz, szyja, dekolt, oczy"],
  },
  safety: { no: [...EST_NO.slice(0, 4), "Uczulenie na kolagen"], prep: ["Powiedz nam o lekach, zwłaszcza rozrzedzających krew", "Przyjdź bez makijażu", "Przez dobę po zabiegu bez makijażu, sauny i basenu"] },
  price: {
    from: "od 400 zł", note: "Cena zależy od liczby ampułek, którą dobieramy do partii.",
    list: [["1 ampułka", "400 zł"], ["2 ampułki", "700 zł"], ["3 ampułki", "900 zł"], ["4 ampułki", "1160 zł"]],
  },
  knowledge: {
    lead: "Fakty z badań nad kolagenem podawanym w skórę.",
    list: [
      { stat: { v: "3 zabiegi", l: "co 4 tygodnie w badaniu z grupą kontrolną" }, q: "Czy kolagen w skórę działa?", a: [
        "W randomizowanym badaniu wieloośrodkowym trzy zabiegi kolagenem co cztery tygodnie wyraźniej poprawiły koloryt, drobne zmarszczki i szorstkość skóry niż w grupie kontrolnej.",
      ], src: [{ label: "Collagen filler for intradermal injection, RCT, Aesthetic Plast Surg 2025", href: "https://pubmed.ncbi.nlm.nih.gov/40425884/" }] },
      { stat: { v: "Dobra tolerancja", l: "bez poważnych działań niepożądanych w badaniu" }, q: "Czy to bezpieczne?", a: [
        "W badaniu nie było poważnych działań niepożądanych związanych z preparatem. Na konsultacji sprawdzamy, czy nie masz uczulenia na kolagen.",
      ], src: [{ label: "Collagen filler for intradermal injection, RCT, Aesthetic Plast Surg 2025", href: "https://pubmed.ncbi.nlm.nih.gov/40425884/" }] },
    ],
  },
  related: [EST_REL.stym, EST_REL.oczy, EST_REL.mezo],
  who: EST_WHO,
  faq: [
    { q: "Czym jest Tropokolagen Guna?", a: "To kolagen typu I w ampułkach, wyrób medyczny włoskiej firmy Guna. Podany w skórę wzmacnia jej rusztowanie." },
    { q: "Czy zabieg boli?", a: "Wkłucia są płytkie i delikatne. Większość osób znosi je bardzo dobrze." },
    { q: "Jakie partie można zrobić?", a: "Twarz, okolice oczu, szyję i dekolt. Liczbę ampułek dobieramy do partii." },
    { q: "Ile zabiegów potrzebuję?", a: "Najlepsze efekty daje seria, którą ustalamy na konsultacji." },
    { q: "Jak długo utrzymuje się efekt?", a: "Kilka miesięcy. Żeby podtrzymać efekt, warto powtórzyć zabieg przypominający." },
  ],
};


/** RF mikroigłowa — treść ze starej podstrony …/radiofrekwencja-mikroiglowa/ (12.2026). Strona nie podaje modelu urządzenia. */
export const RF: Treatment = {
  slug: "radiofrekwencja-mikroiglowa", cat: "Kosmetologia estetyczna", catHref: EST,
  name: "RF", nameEm: "mikroigłowa",
  promise: "Mikroigły wprowadzają ciepło fal radiowych głęboko w skórę. Skóra się napina, gęstnieje i wygładza, a blizny, rozstępy i pory są mniej widoczne.",
  video: { title: "RF mikroigłowa", poster: "/media/zabiegi/rf/film.jpg", dur: "0:34" },
  facts: [
    { k: "Odczucia", v: "znieczulenie miejscowe" },
    { k: "Zaczerwienienie", v: "do doby" },
    { k: "Seria", v: "pakiet 3 zabiegów" },
    { k: "Cena", v: "od 799 zł" },
  ],
  problemsLead: "RF mikroigłowa działa głębiej niż same mikronakłucia, dlatego sprawdza się przy wiotkiej skórze i bliznach.",
  problems: [
    { name: "Wiotka skóra", img: "/media/zabiegi/rf/p-wiotkosc.jpg", txt: "Owal traci kontur, skóra napięcie." },
    { name: "Zmarszczki", img: "/media/zabiegi/rf/p-zmarszczki.jpg", txt: "Linie na czole i wokół oczu." },
    { name: "Pory i blizny", img: "/media/zabiegi/rf/p-pory.jpg", txt: "Rozszerzone pory i ślady po trądziku." },
    { name: "Szyja i dekolt", img: "/media/zabiegi/rf/p-szyja.jpg", txt: "Cienka skóra, która szybko wiotczeje." },
  ],
  ba: [
    { img: "/media/zabiegi/rf/ba-twarz.jpg", title: "Skóra twarzy" },
    { img: "/media/zabiegi/rf/ba-czolo.jpg", title: "Czoło", tb: true },
    { img: "/media/zabiegi/dermapen/ba-twarz.jpg", title: "Struktura skóry", tb: true },
    { img: "/media/zabiegi/tropo/ba-twarz.jpg", title: "Cała twarz" },
  ],
  how: {
    art: "needle", variant: "rf",
    intro: "Głowica wprowadza w skórę cienkie mikroigły, a na ich końcach uwalnia energię fal radiowych.",
    lead: "Ciepło trafia w głębsze warstwy skóry, a naskórek zostaje prawie nietknięty. Włókna kolagenu się obkurczają, a skóra zaczyna budować nowy kolagen i elastynę. Głębokość i moc dobieramy do miejsca i problemu.",
    points: ["Twarz, szyja, dekolt, brzuch i uda", "Mocniejszy efekt niż same mikronakłucia", "Efekt narasta przez kolejne tygodnie"],
  },
  visit: [
    { k: "Przed", title: "Przygotowanie", txt: "Oczyszczamy skórę i znieczulamy ją kremem. Ustawiamy głębokość igieł i moc.", img: "/media/zabiegi/rf/v-przygotowanie.jpg" },
    { k: "Etap 1", title: "Mikroigły z RF", txt: "Kosmetolog przykłada głowicę do kolejnych miejsc. Igły wchodzą w skórę i oddają ciepło.", img: "/media/zabiegi/rf/v-zabieg.jpg" },
    { k: "Etap 2", title: "Kolejne partie", txt: "Głowica przechodzi po twarzy, szyi albo dekolcie. Skóra jest potem zaczerwieniona, zwykle do doby.", img: "/media/zabiegi/rf/v-szyja.jpg" },
  ],
  series: {
    swatch: "lines",
    note: "Najlepsze efekty daje seria. W pakiecie 3 zabiegów płacisz do 25% mniej.",
    title: "Efekt buduje seria",
    steps: [
      { k: "Pierwszy zabieg", when: "start", txt: "Skóra jest napięta, w głębi rusza produkcja kolagenu.", lvl: 1 },
      { k: "Kolejne zabiegi", when: "co kilka tygodni", txt: "Skóra gęstnieje, pory i blizny są płytsze.", lvl: .55 },
      { k: "Koniec serii", when: "po pakiecie", txt: "Jędrna, wygładzona skóra i wyraźniejszy owal.", lvl: .2 },
    ],
    packs: [["Pakiet 3", "do −25%"]],
  },
  device: {
    name: "Głowica z mikroigłami RF", img: "/media/zabiegi/rf/sprzet.jpg",
    txt: "Głowica łączy mikronakłucia z energią fal radiowych. Igły oddają ciepło dopiero w głębi skóry, dlatego zabieg mocno działa, a skóra szybko wraca do siebie.",
    chips: ["Regulowana głębokość igieł", "Znieczulenie miejscowe", "Twarz i ciało"],
    pair: [
      { name: "RF mikroigłowa", txt: "Sam zabieg: napięcie, gęstość i wygładzenie skóry." },
      { name: "Z osoczem", txt: "Po zabiegu podajemy osocze z Twojej krwi, które wspiera regenerację." },
      { name: "Z egzosomami", txt: "Egzosomy nakładamy na skórę zaraz po mikronakłuciach, żeby przyspieszyć odnowę." },
    ],
  },
  safety: {
    no: ["Ciąża i karmienie piersią", "Rozrusznik serca i metalowe implanty w miejscu zabiegu", "Aktywny trądzik, opryszczka i stany zapalne", "Skłonność do bliznowców", "Izotretynoina w ostatnich 6 miesiącach", "Zaburzenia krzepnięcia"],
    prep: ["Przed zabiegiem bez opalania", "Na tydzień przed zabiegiem odstaw retinol i kwasy", "Przyjdź bez makijażu", "Po zabiegu przez dobę bez makijażu, potem codziennie filtr SPF"],
  },
  price: {
    from: "od 799 zł", note: "Cena zależy od partii. Zabieg możesz połączyć z osoczem albo egzosomami.",
    list: [["Twarz", "799 zł"], ["Twarz + szyja", "899 zł"], ["Twarz, szyja i dekolt", "999 zł"]],
    packs: { options: [
      { label: "Twarz", rows: [
        { label: "Twarz", price: "799 zł" }, { label: "Twarz + szyja", price: "899 zł" }, { label: "Twarz, szyja i dekolt", price: "999 zł" },
        { label: "Twarz + osocze", price: "999 zł" }, { label: "Twarz, szyja, dekolt + osocze", price: "1299 zł" },
      ] },
      { label: "Pakiet 3", sub: "Trzy zabiegi w cenie niższej o 20–25%.", rows: [
        { label: "Twarz", sub: "zamiast 2397 zł", price: "1800 zł" }, { label: "Twarz + szyja", sub: "zamiast 2697 zł", price: "2100 zł" }, { label: "Twarz, szyja i dekolt", sub: "zamiast 3000 zł", price: "2400 zł" },
      ] },
      { label: "Z egzosomami", rows: [
        { label: "Twarz", sub: "zamiast 1000 zł", price: "799 zł" }, { label: "Twarz + szyja", sub: "zamiast 1200 zł", price: "899 zł" }, { label: "Twarz, szyja i dekolt", sub: "zamiast 1400 zł", price: "999 zł" },
      ] },
      { label: "Ciało", rows: [
        { label: "Brzuch", sub: "blizny, rozstępy, wiotkość", price: "799 zł" }, { label: "Pośladki", sub: "blizny i rozstępy", price: "899 zł" }, { label: "Uda + pośladki", price: "999 zł" },
      ] },
    ] },
  },
  knowledge: {
    lead: "Fakty z badań nad radiofrekwencją mikroigłową.",
    list: [
      { stat: { v: "Więcej kolagenu", l: "typu I w skórze po zabiegach, potwierdzone pod mikroskopem" }, q: "Czy skóra naprawdę buduje kolagen?", a: [
        "W badaniu z oceną pod mikroskopem po serii zabiegów włókna kolagenu były lepiej ułożone, a kolagenu typu I było wyraźnie więcej. Skóra była napięta i gładsza.",
      ], src: [{ label: "Microneedle and sublative fractional RF for photoaging, PMC 2025", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11965193/" }] },
      { stat: { v: "Okolice oczu", l: "zmarszczki płytsze także długo po zabiegach" }, q: "Czy działa na zmarszczki wokół oczu?", a: [
        "W badaniu RF mikroigłowa dała wyraźną i długotrwałą poprawę zmarszczek wokół oczu, ocenianą obiektywnymi pomiarami.",
      ], src: [{ label: "Periorbital rejuvenation with microneedle fractional RF, Ann Dermatol 2023", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10579575" }] },
      { stat: { v: "Bez przerwy", l: "w codziennych zajęciach po zabiegu" }, q: "Czy trzeba brać wolne?", a: [
        "W badaniu zabiegi poprawiły strukturę skóry i zmarszczki, a uczestnicy wracali do swoich zajęć od razu. Zaczerwienienie mija zwykle w ciągu doby.",
      ], src: [{ label: "Fractional RF with 1-mm electrode pins, PMC 2021", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9290934" }] },
    ],
  },
  related: [EST_REL.dermapen, EST_REL.osocze, EST_REL.stym],
  who: EST_WHO,
  faq: [
    { q: "Na czym polega zabieg?", a: "Mikroigły wprowadzają fale radiowe w głębsze warstwy skóry. Ciepło pobudza produkcję kolagenu i ujędrnia skórę." },
    { q: "Czy zabieg boli?", a: "Nie, skórę znieczulamy miejscowo kremem." },
    { q: "Czym różni się od Dermapena?", a: "Dermapen robi same mikronakłucia. W RF mikroigłowej igły dodatkowo oddają ciepło w głębi skóry, więc efekt napięcia jest mocniejszy." },
    { q: "Na co pomaga?", a: "Na wiotką skórę, zmarszczki, rozszerzone pory, blizny i rozstępy." },
    { q: "Czy skóra jest czerwona po zabiegu?", a: "Tak, zwykle przez kilka godzin, najdłużej do doby." },
    { q: "Ile zabiegów potrzebuję?", a: "Najlepiej działa seria. W pakiecie 3 zabiegów płacisz do 25% mniej." },
    { q: "Jak długo utrzymuje się efekt?", a: "Nowy kolagen zostaje w skórze na długo, ale skóra dalej się starzeje. Żeby utrzymać efekt, warto raz na jakiś czas zrobić zabieg przypominający." },
  ],
};

/** Usuwanie blizn ScarINK — autorska metoda salonu, treść ze starej podstrony …/usuwanie-blizn-scarink/ (12.2026).
    Brak zdjęć przed i po w materiałach: sekcja efektów się nie wyświetla. */
export const SCARINK: Treatment = {
  slug: "usuwanie-blizn-scarink", cat: "Kosmetologia estetyczna", catHref: EST,
  name: "Usuwanie blizn", nameEm: "ScarINK",
  promise: "Autorska metoda Privé na blizny i rozstępy. Cienkie igły pracują tylko w bliźnie, bez ciepła, i pobudzają skórę do jej przebudowy.",
  video: { title: "Usuwanie blizn ScarINK", poster: "/media/zabiegi/scar/film.jpg", dur: "0:46" },
  facts: [
    { k: "Metoda", v: "punktowo, bez ciepła" },
    { k: "Rekonwalescencja", v: "2–3 dni" },
    { k: "Partie", v: "twarz i ciało" },
    { k: "Cena", v: "od 200 zł" },
  ],
  problemsLead: "ScarINK pomaga przy bliznach różnego pochodzenia i przy rozstępach, także tych sprzed lat.",
  problems: [
    { name: "Rozstępy", img: "/media/zabiegi/scar/p-rozstepy.jpg", txt: "Dojrzałe, jasne rozstępy na brzuchu, udach i biodrach." },
    { name: "Blizny na ciele", img: "/media/zabiegi/scar/p-cialo.jpg", txt: "Pooperacyjne, po cesarskim cięciu, pourazowe i pooparzeniowe." },
    { name: "Blizny na twarzy", img: "/media/zabiegi/scar/p-twarz.jpg", txt: "Potrądzikowe i po ospie." },
    { name: "Stare blizny", img: "/media/zabiegi/scar/p-skora.jpg", txt: "Także wieloletnie, po tatuażu i makijażu permanentnym." },
  ],
  ba: [
    { img: "/media/zabiegi/scarink/ba-czolo.jpg", title: "Blizna na czole", tb: true },
    { img: "/media/zabiegi/scarink/ba-nos.jpg", title: "Czoło i okolice oczu", tb: true },
    { img: "/media/zabiegi/scarink/ba-policzek.jpg", title: "Policzek i skroń" },
    { img: "/media/zabiegi/scarink/ba-oko.jpg", title: "Blizny przy oku", tb: true },
    { img: "/media/zabiegi/scarink/ba-potradzikowe.jpg", title: "Blizny potrądzikowe", tb: true },
    { img: "/media/zabiegi/scarink/ba-policzek2.jpg", title: "Blizny na policzku", tb: true },
  ],
  how: {
    art: "needle", variant: "scar",
    intro: "Kosmetolog nakłuwa cienkimi igłami tylko bliznę albo rozstęp. Zdrowa skóra wokół zostaje nietknięta.",
    lead: "Nakłucia rozluźniają sztywne pasma tkanki bliznowatej i uruchamiają naprawę. Skóra wytwarza nowy kolagen i elastynę, więc blizna staje się bardziej płaska, miękka i podobna do skóry wokół. Zabiegi uzupełniają techniki manualne i pielęgnacja domowa.",
    points: ["Tylko na bliźnie, bez ciepła", "Niskie ryzyko przebarwień", "Twarz, szyja, dekolt i całe ciało"],
  },
  visit: [
    { k: "Przed", title: "Ocena blizny", txt: "Kosmetolog ocenia bliznę, jej wiek i rodzaj, i układa plan zabiegów.", img: "/media/zabiegi/scar/v-plan.jpg" },
    { k: "Etap 1", title: "Punktowe nakłucia", txt: "Cienkie igły pracują tylko w obrębie blizny. Przy zrostach dochodzą techniki manualne.", img: "/media/zabiegi/scar/v-zabieg.jpg" },
    { k: "Etap 2", title: "Po zabiegu", txt: "Przez 2–3 dni skóra może być zaczerwieniona i lekko podrażniona. Do domu dostajesz produkt do pielęgnacji.", img: "/media/zabiegi/scar/v-po.jpg" },
  ],
  series: {
    swatch: "scar",
    note: "Liczbę zabiegów ustalamy po ocenie blizny. Pomagamy także przy bliznach sprzed wielu lat.",
    title: "Efekt buduje seria",
    steps: [
      { k: "Pierwszy zabieg", when: "start", txt: "Sztywne pasma blizny się rozluźniają.", lvl: 1 },
      { k: "Kolejne zabiegi", when: "co kilka tygodni", txt: "Blizna spłaszcza się, mięknie i jaśnieje.", lvl: .55 },
      { k: "Koniec serii", when: "po planie", txt: "Blizna mniej widoczna i bliższa kolorem skórze.", lvl: .2 },
    ],
    packs: [],
  },
  device: {
    name: "Metoda ScarINK", img: "/media/zabiegi/scar/sprzet.jpg",
    txt: "Autorska metoda Privé. Łączy nakłuwanie cienkimi igłami, techniki manualne i pielęgnację w domu. Działamy tylko na bliźnie i bez ciepła, więc zdrowa skóra wokół się nie podrażnia.",
    chips: ["Punktowo, tylko blizna", "Bez ciepła", "Twarz i ciało"],
    pair: [
      { name: "Nakłucia", txt: "Cienkie igły w specjalistycznym urządzeniu przebudowują tkankę blizny." },
      { name: "Techniki manualne", txt: "Rozluźniają zrosty, gdy blizna ciągnie skórę." },
      { name: "Pielęgnacja domowa", txt: "Produkt, który wspiera regenerację między zabiegami." },
    ],
  },
  safety: {
    no: ["Ciąża i karmienie piersią", "Choroby nowotworowe i autoimmunologiczne", "Skłonność do bliznowców", "Aktywne infekcje skóry", "Stany zapalne w miejscu zabiegu"],
    prep: ["Przed zabiegiem bez opalania", "Przyjdź bez makijażu i balsamu na miejscu zabiegu", "Po zabiegu stosuj produkt do pielęgnacji domowej", "Chroń bliznę filtrem SPF"],
  },
  price: {
    from: "od 200 zł", note: "Cena zależy od rodzaju i wielkości blizny. Przy pierwszym zabiegu doliczamy jednorazowo 150 zł za produkt do pielęgnacji domowej.",
    list: [["Mała blizna", "200–300 zł"], ["Duża blizna", "400–500 zł"], ["Rozstępy", "450–550 zł"]],
    packs: { options: [
      { label: "Blizny", rows: [
        { label: "Pojedyncza mała blizna", price: "200–300 zł" }, { label: "Pojedyncza duża blizna", price: "400–500 zł" },
        { label: "Blizny pooperacyjne", price: "400–500 zł" }, { label: "Blizny potrądzikowe", sub: "twarz", price: "450–500 zł" },
      ] },
      { label: "Rozstępy i inne", rows: [
        { label: "Rozstępy", price: "450–550 zł" }, { label: "Blizna po blefaroplastyce", price: "300 zł" },
        { label: "Blizna po cesarskim cięciu", price: "300–400 zł" }, { label: "Blizny po samookaleczeniu", price: "400–500 zł" },
      ] },
    ] },
  },
  knowledge: {
    lead: "Fakty z badań nad nakłuwaniem blizn.",
    list: [
      { stat: { v: "23,7 → 11,7", l: "o tyle spadła średnia ocena wyglądu blizn pooperacyjnych w skali POSAS" }, q: "Czy nakłuwanie naprawdę pomaga bliznom?", a: [
        "W badaniu kobiet z bliznami po zabiegach chirurgicznych ocena wyglądu blizn spadła średnio o połowę. Lepiej wypadły blizny, które zaczęto opracowywać wcześniej.",
      ], src: [{ label: "Microneedling outcomes in early postsurgical scars, Plast Reconstr Surg 2022", href: "https://www.plasticsurgery.org/news/press-releases/microneedling-improves-appearance-of-surgical-scars-especially-if-performed-early" }] },
      { stat: { v: "Nowe naczynia", l: "i nowy kolagen w miejscu sztywnych pasm blizny" }, q: "Co dzieje się w bliźnie?", a: [
        "Igły rozbijają sztywne pasma blizny, a w ich miejscu powstają nowe naczynia i kolagen. Blizna jest stopniowo przebudowywana.",
      ], src: [{ label: "Microneedling, StatPearls (NCBI)", href: "https://www.ncbi.nlm.nih.gov/books/NBK459344/" }] },
      { stat: { v: "Grubszy naskórek", l: "i lepiej ułożony kolagen po nakłuwaniu" }, q: "Dlaczego blizna robi się bardziej podobna do skóry?", a: [
        "Przegląd badań pokazuje, że po nakłuwaniu kolagen w bliźnie układa się bardziej naturalnie, a naskórek staje się grubszy.",
      ], src: [{ label: "Percutaneous collagen induction for non-atrophic scars, PMC 2019", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6880027" }] },
    ],
  },
  related: [EST_REL.rf, EST_REL.dermapen, EST_REL.karbo],
  who: EST_WHO,
  faq: [
    { q: "Na jakie blizny pomaga?", a: "Na blizny pooperacyjne, także po cesarskim cięciu i mastektomii, pourazowe, pooparzeniowe, potrądzikowe i po ospie. Także na dojrzałe rozstępy i ślady po usuwaniu tatuażu i makijażu permanentnego." },
    { q: "Czym różni się od lasera i Dermapena?", a: "Działa punktowo i bez ciepła, tylko na bliźnie. Dzięki temu zdrowa skóra się nie podrażnia, a ryzyko przebarwień jest niskie." },
    { q: "Czy pomaga na rozstępy?", a: "Tak. Przy dojrzałych, jasnych rozstępach poprawia gęstość, napięcie i elastyczność skóry, a rozstępy są mniej widoczne." },
    { q: "Jak wygląda rekonwalescencja?", a: "Zwykle 2–3 dni lekkiego zaczerwienia i podrażnienia. To naturalna reakcja skóry." },
    { q: "Ile zabiegów potrzebuję?", a: "Ustalamy to po ocenie blizny. Zależy od jej rodzaju, wielkości i tego, jak skóra się regeneruje. Pomagamy także przy bliznach sprzed lat." },
    { q: "Jak długo utrzymuje się efekt?", a: "Przebudowana blizna już nie wraca do poprzedniego wyglądu. Efekt jest trwały." },
  ],
};

/** Lipoliza iniekcyjna — treść ze starej podstrony …/lipoliza-iniekcyjna/ (12.2026). Strona nie podaje nazwy preparatu.
    Brak własnych zdjęć przed i po oraz filmu: zdjęcia ciała to zdjęcia „przed” z materiałów, kadry z wkłuć w brzuch. */
export const LIPOLIZA: Treatment = {
  slug: "lipoliza-iniekcyjna", cat: "Kosmetologia estetyczna", catHref: EST,
  name: "Lipoliza", nameEm: "iniekcyjna",
  promise: "Mniej tłuszczu tam, gdzie nie pomagają dieta i ćwiczenia: pod brodą, na brzuchu, udach i ramionach. Bez skalpela, kilkoma wkłuciami.",
  video: { title: "", poster: "/media/zabiegi/lipo/film.jpg", dur: "" },
  facts: [
    { k: "Odczucia", v: "lekkie pieczenie, szybko mija" },
    { k: "Obrzęk", v: "kilka dni" },
    { k: "Efekt", v: "narasta tygodniami" },
    { k: "Cena", v: "od 350 zł" },
  ],
  problemsLead: "Lipoliza działa miejscowo: na drugi podbródek i na małe partie tłuszczu, które nie znikają mimo diety.",
  problems: [
    { name: "Brzuch", img: "/media/zabiegi/lipo/p-brzuch.jpg", txt: "Tłuszcz na podbrzuszu, oporny na ćwiczenia." },
    { name: "Boczki", img: "/media/zabiegi/lipo/p-boczki.jpg", txt: "Wałeczki nad biodrami." },
    { name: "Uda", img: "/media/zabiegi/lipo/p-uda.jpg", txt: "Tłuszcz po wewnętrznej i zewnętrznej stronie ud." },
    { name: "Pośladki", img: "/media/zabiegi/lipo/p-posladki.jpg", txt: "Fałdy pod pośladkami." },
  ],
  ba: [
    { img: "/media/zabiegi/lipo/ba-posladki.jpg", title: "Pośladki", tb: true },
    { img: "/media/zabiegi/lipo/ba-uda.jpg", title: "Uda", tb: true },
    { img: "/media/zabiegi/lipo/ba-brzuch-uda.jpg", title: "Brzuch i uda" },
    { img: "/media/zabiegi/lipo/ba-posladki-uda.jpg", title: "Pośladki i uda" },
    { img: "/media/zabiegi/fala/ba-tyl.jpg", title: "Uda i pośladki" },
    { img: "/media/zabiegi/cavi/ba-brzuch2.jpg", title: "Talia" },
  ],
  how: {
    art: "needle", variant: "lipo",
    intro: "Kosmetolog podaje preparat lipolityczny cienką igłą prosto w tkankę tłuszczową.",
    lead: "Preparat rozpuszcza błony komórek tłuszczowych w miejscu podania. Uwolniony tłuszcz organizm usuwa sam, przez naturalną przemianę materii. Efekt widać stopniowo, w kolejnych tygodniach.",
    points: ["Podbródek, brzuch, uda, pośladki i ramiona", "Bez skalpela i bez długiej przerwy", "Efekt narasta przez kilka tygodni"],
  },
  visit: [
    { k: "Przed", title: "Konsultacja", txt: "Oceniamy miejsce, zaznaczamy punkty wkłuć i ustalamy, ile preparatu potrzeba.", img: "/media/zabiegi/lipo/v-plan.jpg" },
    { k: "Etap 1", title: "Wkłucia", txt: "Preparat podajemy cienką igłą. Możesz poczuć lekkie pieczenie albo rozpieranie, które szybko mija.", img: "/media/zabiegi/lipo/v-zabieg.jpg" },
    { k: "Etap 2", title: "Po zabiegu", txt: "Może pojawić się obrzęk i zaczerwienienie. Mijają w ciągu kilku dni.", img: "/media/zabiegi/lipo/v-po.jpg" },
  ],
  series: {
    swatch: "fat",
    note: "Najlepsze efekty daje seria zabiegów w odstępach, którą ustalamy na konsultacji.",
    title: "Efekt buduje seria",
    steps: [
      { k: "Pierwszy zabieg", when: "start", txt: "Preparat rozpuszcza pierwsze komórki tłuszczowe.", lvl: 1 },
      { k: "Kolejne zabiegi", when: "co kilka tygodni", txt: "Organizm usuwa tłuszcz, obwód się zmniejsza.", lvl: .55 },
      { k: "Koniec serii", when: "po planie", txt: "Smuklejszy kontur w wybranym miejscu.", lvl: .15 },
    ],
    packs: [],
  },
  device: {
    name: "Preparat lipolityczny", img: "/media/zabiegi/lipo/sprzet.jpg",
    txt: "Profesjonalny preparat, który rozpuszcza komórki tłuszczowe w miejscu podania. Ilość dobieramy do partii i liczymy w mililitrach.",
    chips: ["Ilość dobrana do partii", "Cienka igła", "Twarz i ciało"],
  },
  safety: {
    no: ["Ciąża i karmienie piersią", "Choroby wątroby i nerek", "Cukrzyca i choroby tarczycy", "Zaburzenia krzepnięcia i leki przeciwzakrzepowe", "Stany zapalne i infekcje w miejscu zabiegu", "Uczulenie na składniki preparatu"],
    prep: ["Pij więcej wody w dniu zabiegu i po nim", "Przyjdź w wygodnym ubraniu", "Przez kilka dni bez sauny i masażu w miejscu zabiegu", "Ruch wspiera usuwanie tłuszczu"],
  },
  price: {
    from: "od 350 zł", note: "Cena zależy od partii i ilości preparatu. Podbródek to jedna stała cena.",
    list: [["Podbródek", "350 zł"], ["5 ml", "350 zł"], ["10 ml", "600 zł"], ["15 ml", "750 zł"]],
    packs: { options: [
      { label: "Ilość preparatu", sub: "Na brzuch, boczki, uda, pośladki i ramiona.", rows: [
        { label: "Podbródek", price: "350 zł" }, { label: "5 ml", price: "350 zł" }, { label: "10 ml", price: "600 zł" }, { label: "15 ml", price: "750 zł" },
        { label: "20 ml", price: "900 zł" }, { label: "25 ml", price: "1050 zł" }, { label: "30 ml", price: "1200 zł" },
      ] },
    ] },
  },
  knowledge: {
    lead: "Fakty z badań nad lipolizą preparatem z kwasem deoksycholowym, jednym z najlepiej zbadanych.",
    list: [
      { stat: { v: "66,5%", l: "osób z wyraźną poprawą podbródka, przy 22,2% w grupie placebo" }, q: "Czy lipoliza działa?", a: [
        "W dużym badaniu z placebo dwie trzecie osób po zabiegach miało wyraźnie mniej tłuszczu pod brodą, potwierdzone także rezonansem magnetycznym.",
      ], src: [{ label: "ATX-101 for submental fat, REFINE-2 RCT, J Am Acad Dermatol 2016", href: "https://pubmed.ncbi.nlm.nih.gov/27430612/" }] },
      { stat: { v: "Do 4 zabiegów", l: "co około 4 tygodnie w badaniach" }, q: "Ile zabiegów potrzeba?", a: [
        "W badaniach zabiegi powtarzano co około 28 dni, najwyżej cztery razy. Liczbę dobieramy do partii i efektu.",
      ], src: [{ label: "ATX-101 phase III RCT, Br J Dermatol 2014", href: "https://pubmed.ncbi.nlm.nih.gov/24147933/" }] },
      { stat: { v: "3 lata", l: "po zabiegach efekt utrzymywał się u większości osób" }, q: "Czy tłuszcz wraca?", a: [
        "Rozpuszczone komórki tłuszczowe nie odrastają. W obserwacji po badaniach poprawa konturu podbródka utrzymywała się do trzech lat.",
      ], src: [{ label: "Submental contour up to 3 years after ATX-101, PMC 2021", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8520020" }] },
    ],
  },
  related: [EST_REL.rf, EST_REL.karbo, BODY_REL.cavi],
  who: EST_WHO,
  faq: [
    { q: "Na czym polega zabieg?", a: "Podajemy pod skórę preparat, który rozpuszcza komórki tłuszczowe. Uwolniony tłuszcz organizm usuwa sam." },
    { q: "Gdzie można go wykonać?", a: "Najczęściej na podbródku, brzuchu, udach, pośladkach i ramionach, czyli tam, gdzie tłuszcz nie znika mimo diety i ćwiczeń." },
    { q: "Czy zabieg boli?", a: "Możesz poczuć lekkie pieczenie albo rozpieranie, które szybko mija. W razie potrzeby znieczulamy skórę." },
    { q: "Czy potrzebna jest rekonwalescencja?", a: "Nie. Obrzęk i zaczerwienienie mijają w ciągu kilku dni." },
    { q: "Ile zabiegów potrzebuję?", a: "Najlepsze efekty daje seria w odstępach. Liczbę ustalamy na konsultacji." },
    { q: "Jak długo utrzymuje się efekt?", a: "Komórki tłuszczowe usunięte przez zabieg nie odrastają, więc efekt jest trwały. Pozostałe komórki mogą jednak urosnąć, gdy przybierzesz na wadze." },
  ],
};

/** Karboksyterapia twarzy (Julie) — treść ze starej podstrony …/kosmetologia-estetyczna/karboksyterapia/ (12.2026).
    Karboksyterapia ciała ma osobną podstronę w modelowaniu sylwetki. */
export const KARBO_TWARZ: Treatment = {
  slug: "karboksyterapia", cat: "Kosmetologia estetyczna", catHref: EST,
  name: "Karboksyterapia", nameEm: "twarzy",
  promise: "Jaśniejsze cienie pod oczami, lepiej ukrwiona skóra i mocniejsze włosy. Urządzenie Julie podaje pod skórę niewielką ilość medycznego CO₂.",
  video: { title: "Karboksyterapia twarzy", poster: "/media/zabiegi/karbof/film.jpg", dur: "0:25" },
  facts: [
    { k: "Odczucia", v: "lekkie rozpieranie" },
    { k: "Rekonwalescencja", v: "bez przerwy" },
    { k: "Pakiet 8 zabiegów", v: "−30%" },
    { k: "Cena", v: "od 220 zł" },
  ],
  problemsLead: "CO₂ poprawia ukrwienie i dotlenienie skóry, dlatego najlepiej działa tam, gdzie skóra jest zmęczona i cienka.",
  problems: [
    { name: "Cienie pod oczami", img: "/media/zabiegi/karbof/p-cienie.jpg", txt: "Ciemna skóra i opuchnięte spojrzenie." },
    { name: "Szara cera", img: "/media/zabiegi/karbof/p-cera.jpg", txt: "Zmęczona skóra bez blasku." },
    { name: "Wiotka skóra", img: "/media/zabiegi/karbof/p-wiotkosc.jpg", txt: "Twarz, szyja i dekolt tracą jędrność." },
    { name: "Wypadające włosy", img: "/media/zabiegi/karbof/p-glowa.jpg", txt: "Słabe ukrwienie skóry głowy." },
  ],
  ba: [
    { img: "/media/zabiegi/karbof/ba-twarz.jpg", title: "Twarz po serii" },
    { img: "/media/zabiegi/oczy/ba-zmarszczki.jpg", title: "Kurze łapki", tb: true },
    { img: "/media/zabiegi/cyj/ba-glowa.jpg", title: "Linia włosów", tb: true },
  ],
  how: {
    art: "needle", variant: "co2",
    intro: "Cienką igłą podajemy pod skórę niewielką ilość medycznego dwutlenku węgla.",
    lead: "Organizm odbiera CO₂ jako sygnał, że tkankom brakuje tlenu. Naczynia się rozszerzają, do skóry napływa więcej krwi i tlenu, a skóra zaczyna się regenerować i budować kolagen.",
    points: ["Okolice oczu, twarz, szyja, dekolt, dłonie", "Także skóra głowy przy wypadaniu włosów", "Po zabiegu wracasz do swoich zajęć"],
  },
  visit: [
    { k: "Przed", title: "Konsultacja", txt: "Rozmawiamy o celu, oceniamy skórę i ustalamy partie oraz liczbę zabiegów.", img: "/media/zabiegi/karbof/v-konsultacja.jpg" },
    { k: "Etap 1", title: "Podanie CO₂", txt: "Kosmetolog podaje gaz cienką igłą. Czujesz lekkie rozpieranie albo mrowienie, które szybko mija.", img: "/media/zabiegi/karbof/v-zabieg.jpg" },
    { k: "Etap 2", title: "Światło LED", txt: "Na koniec lampa LED wycisza skórę. Wracasz do swoich zajęć od razu.", img: "/media/zabiegi/karbof/v-led.jpg" },
  ],
  series: {
    swatch: "shadow",
    note: "Efekt buduje seria, którą ustalamy na konsultacji. Pakiet 8 zabiegów jest tańszy o 30%.",
    title: "Efekt buduje seria",
    steps: [
      { k: "Pierwsze zabiegi", when: "co tydzień", txt: "Skóra jest lepiej ukrwiona i promienna.", lvl: 1 },
      { k: "Połowa serii", when: "kolejne tygodnie", txt: "Cienie jaśnieją, skóra jest jędrniejsza.", lvl: .55 },
      { k: "Koniec serii", when: "po pakiecie", txt: "Świeże spojrzenie i wypoczęta skóra.", lvl: .2 },
    ],
    packs: [["Pakiet 8", "−30%"]],
  },
  device: {
    name: "Julie", img: "/media/zabiegi/karbof/sprzet.jpg",
    txt: "Urządzenie do karboksyterapii, które precyzyjnie dawkuje medyczny CO₂. Przepływ i ilość gazu ustawiamy osobno dla każdej partii.",
    chips: ["Medyczny CO₂", "Precyzyjne dawkowanie", "Twarz, oczy, skóra głowy"],
  },
  safety: {
    no: ["Ciąża i karmienie piersią", "Zapalenie żył i zakrzepica", "Niewyrównane nadciśnienie, ciężkie choroby serca i płuc", "Padaczka", "Infekcje i stany zapalne w miejscu zabiegu"],
    prep: ["Przyjdź bez makijażu", "Powiedz nam o lekach, zwłaszcza rozrzedzających krew", "Przez dobę po zabiegu bez sauny i basenu"],
  },
  price: {
    from: "od 220 zł", note: "Pakiet 8 zabiegów jest tańszy o 30%.",
    list: [["Okolice oczu", "220 zł"], ["Twarz", "279 zł"], ["Skóra głowy", "279 zł"], ["Dłonie", "279 zł"], ["Twarz + szyja", "349 zł"], ["Szyja + dekolt", "349 zł"]],
  },
  knowledge: {
    lead: "Fakty z badań nad karboksyterapią okolic oczu.",
    list: [
      { stat: { v: "4 tygodnie", l: "tyle trwała seria, po której cienie wyraźnie zjaśniały" }, q: "Czy karboksyterapia rozjaśnia cienie?", a: [
        "W badaniu 20 osób z cieniami pod oczami zabiegi raz w tygodniu przez 4 tygodnie wyraźnie zmniejszyły przebarwienie w całej okolicy oczu.",
      ], src: [{ label: "Carboxytherapy for periorbital hyperpigmentation, PMC 2024", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10938787/" }] },
      { stat: { v: "Cienie naczyniowe", l: "najlepiej reagują na karboksyterapię" }, q: "Na jakie cienie działa najlepiej?", a: [
        "Polskie badanie pokazało, że karboksyterapia szczególnie dobrze zmniejsza cienie naczyniowe, czyli takie, przez które prześwitują naczynia.",
      ], src: [{ label: "Carboxytherapy and vascular dark circles, CCID 2024", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11348931" }] },
      { stat: { v: "Dobra tolerancja", l: "i zadowolenie osób po serii zabiegów" }, q: "Czy to bezpieczne?", a: [
        "W badaniu 27 osób karboksyterapia okazała się skuteczna na cienie pod oczami, z dobrym profilem bezpieczeństwa.",
      ], src: [{ label: "Carboxytherapy in periorbital dark circles, J Cosmet Dermatol 2024", href: "https://pubmed.ncbi.nlm.nih.gov/38831554/" }] },
    ],
  },
  related: [EST_REL.oczy, EST_REL.osocze, BODY_REL.karbo],
  who: EST_WHO,
  faq: [
    { q: "Na czym polega zabieg?", a: "Podajemy pod skórę niewielką ilość medycznego CO₂. Pobudza mikrokrążenie i produkcję kolagenu." },
    { q: "Czy zabieg boli?", a: "Czujesz lekkie rozpieranie albo mrowienie, które szybko mija." },
    { q: "Na jakie problemy pomaga?", a: "Na cienie i opuchliznę pod oczami, wiotką skórę twarzy, szyi i dekoltu, a także na wypadanie włosów." },
    { q: "Czym różni się od karboksyterapii ciała?", a: "To ta sama metoda. Na twarzy pracujemy na mniejszych dawkach i na okolicach oczu, szyi i skórze głowy. Karboksyterapię ciała na cellulit i rozstępy opisujemy w dziale modelowania sylwetki." },
    { q: "Ile zabiegów potrzebuję?", a: "Efekt buduje seria, którą ustalamy na konsultacji. Pakiet 8 zabiegów jest tańszy o 30%." },
    { q: "Jak długo utrzymuje się efekt?", a: "Kilka miesięcy, zależnie od skóry i trybu życia. Potem warto zrobić kilka zabiegów przypominających." },
  ],
};


/* ── Peelingi chemiczne ──
   Treść ze starych podstron prive-club.pl/peelingi-chemiczne/… (12.2026). Każdy peeling to osobna podstrona (sprzedawane pod nazwą produktu);
   BioRePeel z mikronakłuwaniem to wariant BioRePeel (przełącznik w cenniku). */
const PL = "/peelingi-chemiczne";
const PEEL_NO = ["Ciąża i karmienie piersią", "Opryszczka, rany i stany zapalne w miejscu zabiegu", "Świeża opalenizna", "Izotretynoina w ostatnich 6 miesiącach", "Uczulenie na składniki preparatu"];
const PEEL_WHO = { name: "Zespół Privé", role: "Magistrowie kosmetologii", img: "/media/team/julia.jpg" };
const PEEL_REL = {
  biore: { name: "BioRePeel", for: "Trądzik, pory, blask", img: "/media/zabiegi/biore/v-peeling.jpg", href: `${PL}/biorepeel` },
  prx: { name: "PRX-T33", for: "Jędrność bez łuszczenia", img: "/media/zabiegi/prx/v-zabieg.jpg", href: `${PL}/prx-t33` },
  pqage: { name: "PQAge", for: "Pierwsze zmarszczki, koloryt", img: "/media/zabiegi/pqage/v-zabieg.jpg", href: `${PL}/pqage` },
  jess: { name: "Peeling Jessnera", for: "Trądzik, blizny, przebarwienia", img: "/media/zabiegi/jessner/v-peeling.jpg", href: `${PL}/peeling-jessnera` },
  mangop: { name: "MangoPeel", for: "Blask i wyrównany koloryt", img: "/media/zabiegi/mangop/v-peeling.jpg", href: `${PL}/mangopeel` },
  mangol: { name: "MangoLift", for: "Jędrność i blask", img: "/media/zabiegi/mangol/v-serum.jpg", href: `${PL}/mangolift` },
  dynia: { name: "Zabieg dyniowy", for: "Zmęczona, odwodniona skóra", img: "/media/zabiegi/dynia/v-peeling.jpg", href: `${PL}/zabieg-dyniowy` },
  azel: { name: "AzelaicPeel", for: "Trądzik i trądzik różowaty", img: "/media/zabiegi/azel/v-maska.jpg", href: `${PL}/azelaicpeel` },
  hibi: { name: "Hibiscus Mandelic", for: "Cera wrażliwa i naczyniowa", img: "/media/zabiegi/hibi/v-peeling.jpg", href: `${PL}/hibiscus-mandelic` },
  retin: { name: "Retinol Stem Cell", for: "Zmarszczki i fotostarzenie", img: "/media/zabiegi/retin/v-peeling.jpg", href: `${PL}/retinol-stem-cell` },
  pca: { name: "Peelingi PCA Skin", for: "Trądzik, przebarwienia, blizny", img: "/media/zabiegi/pca/v-peeling.jpg", href: `${PL}/pca-skin` },
  feru: { name: "Ferulic Xpress", for: "Szara cera, fotostarzenie", img: "/media/zabiegi/feru/v-peeling.jpg", href: `${PL}/ferulic-xpress` },
};
const DQ_PRICE = { from: "od 370 zł", note: "Cena zależy od partii. Serię dobieramy na konsultacji.", list: [["Twarz", "370 zł"], ["Twarz + szyja", "400 zł"], ["Twarz, szyja i dekolt", "450 zł"]] as [string, string][] };
const DQ_DEVICE = (txt: string, chips: string[], img: string) => ({ name: "DermaQuest", img, txt, chips });
const DQ_SERIES = (swatch: "tone" | "lines", steps: [string, string][]): Treatment["series"] => ({
  swatch, note: "Efekt widać już po pierwszym zabiegu, a seria dobrana na konsultacji go utrwala.", title: "Efekt buduje seria",
  steps: [
    { k: "Pierwszy zabieg", when: "start", txt: steps[0][1] || "Skóra od razu gładsza i rozświetlona.", lvl: 1 },
    { k: "Kolejne zabiegi", when: steps[1][0], txt: steps[1][1], lvl: .55 },
    { k: "Koniec serii", when: steps[2][0], txt: steps[2][1], lvl: .2 },
  ],
  packs: [["Seria", "dobrana na konsultacji"]],
});
const PEEL_SER = (swatch: Treatment["series"]["swatch"], a: string, b: string, c: string, when = "co 2–4 tygodnie"): Treatment["series"] => ({
  swatch, note: "Efekt widać po pierwszym zabiegu. Liczbę zabiegów i odstępy ustalamy na konsultacji.", title: "Efekt buduje seria",
  steps: [{ k: "Pierwszy zabieg", when: "start", txt: a, lvl: 1 }, { k: "Kolejne zabiegi", when, txt: b, lvl: .55 }, { k: "Koniec serii", when: "po serii", txt: c, lvl: .2 }],
  packs: [["Seria", "dobrana na konsultacji"]],
});
const SAFE_PREP = ["Kilka dni przed zabiegiem odstaw retinoidy i kwasy", "Przyjdź bez makijażu", "Po zabiegu nawilżaj skórę i stosuj filtr SPF"];

/** BioRePeel — jedna podstrona dla …/biorepeel/ i …/biorepeel-mikronakluwanie/ (wariant z mikroigłami w cenniku i sprzęcie). */
export const BIOREPEEL: Treatment = {
  slug: "biorepeel", cat: "Pielęgnacja i peelingi", catHref: "/kosmetologia-pielegnacyjna",
  name: "Peeling", nameEm: "BioRePeel",
  promise: "Dwufazowy peeling, który jednocześnie złuszcza i biostymuluje skórę. Gładsza, rozświetlona cera bez widocznego łuszczenia. W mocniejszej wersji łączymy go z mikronakłuwaniem.",
  video: { title: "BioRePeel", poster: "/media/zabiegi/biore/film.jpg", dur: "0:30" },
  facts: [
    { k: "Odczucia", v: "lekkie mrowienie" },
    { k: "Łuszczenie", v: "zwykle niewidoczne" },
    { k: "Seria", v: "4–6 zabiegów" },
    { k: "Cena", v: "od 370 zł" },
  ],
  problemsLead: "BioRePeel to peeling, po którym nie trzeba się chować. Pracuje na najczęstsze problemy cery naraz.",
  problems: [
    { name: "Trądzik", img: "/media/zabiegi/biore/p-tradzik.jpg", txt: "Zmiany zapalne i zaskórniki." },
    { name: "Rozszerzone pory", img: "/media/zabiegi/biore/p-pory.jpg", txt: "Nierówna, szorstka struktura skóry." },
    { name: "Ślady po trądziku", img: "/media/zabiegi/biore/p-slady.jpg", txt: "Przebarwienia i płytkie blizny." },
    { name: "Szara cera", img: "/media/zabiegi/biore/p-cera.jpg", txt: "Zmęczona skóra bez blasku." },
  ],
  ba: [
    { img: "/media/zabiegi/biore/ba-tradzik.jpg", title: "Skóra trądzikowa" },
    { img: "/media/zabiegi/biore/ba-policzek.jpg", title: "Policzek", tb: true },
    { img: "/media/zabiegi/biore/ba-skora.jpg", title: "Struktura skóry" },
    { img: "/media/zabiegi/biore/ba-slady.jpg", title: "Ślady po trądziku" },
    { img: "/media/zabiegi/dermapen/ba-blizny.jpg", title: "Skóra po trądziku" },
    { img: "/media/zabiegi/tradzik/ba-zapalny.jpg", title: "Trądzik zapalny" },
  ],
  how: {
    art: "acid", variant: "bio",
    intro: "Preparat ma dwie fazy. Kwas TCA i kwasy owocowe złuszczają naskórek, a witaminy i aminokwasy pobudzają skórę do odnowy.",
    lead: "Złuszczanie jest tak kontrolowane, że skóra zwykle się nie łuszczy. W wersji z mikronakłuwaniem igły robią w skórze mikrokanaliki, więc składniki wnikają głębiej, a skóra buduje więcej kolagenu.",
    points: ["Twarz, szyja i dekolt", "Bez widocznego łuszczenia", "Można robić także latem"],
  },
  visit: [
    { k: "Przed", title: "Oczyszczanie", txt: "Oczyszczamy skórę i oceniamy, czy wystarczy sam peeling, czy dodać mikronakłuwanie.", img: "/media/zabiegi/biore/v-oczyszczanie.jpg" },
    { k: "Etap 1", title: "Peeling", txt: "Kosmetolog wmasowuje preparat. Po kilku minutach zmywa go i nakłada krem ochronny. Czujesz lekkie mrowienie.", img: "/media/zabiegi/biore/v-peeling.jpg" },
    { k: "Wariant", title: "Z mikronakłuwaniem", txt: "Na znieczuloną skórę nakładamy BioRePeel, a głowica z mikroigłami wprowadza go głębiej.", img: "/media/zabiegi/biore/v-mikro.jpg" },
  ],
  series: {
    swatch: "tone",
    note: "Rozświetlenie widać już po pierwszym zabiegu. Najlepsze efekty daje seria 4–6 zabiegów co 1–2 tygodnie.",
    title: "Efekt buduje seria",
    steps: [
      { k: "Pierwszy zabieg", when: "start", txt: "Skóra jest gładsza i rozświetlona.", lvl: 1 },
      { k: "Kolejne zabiegi", when: "co 1–2 tygodnie", txt: "Mniej zmian i zaskórników, pory się zwężają.", lvl: .55 },
      { k: "Koniec serii", when: "po 4–6 zabiegach", txt: "Wyrównany koloryt i czysta skóra.", lvl: .15 },
    ],
    packs: [["Seria", "4–6 zabiegów"]],
  },
  device: {
    name: "BioRePeel", img: "/media/zabiegi/biore/sprzet.jpg",
    txt: "Opatentowany, dwufazowy preparat z kwasem TCA. Łączy złuszczanie z biostymulacją, dlatego działa mocno, a skóra szybko wraca do siebie.",
    chips: ["Kwas TCA i kwasy owocowe", "Witaminy i aminokwasy", "Twarz, szyja, dekolt"],
    pair: [
      { name: "BioRePeel", txt: "Sam peeling: blask, oczyszczenie i wyrównany koloryt, bez przerwy w zajęciach." },
      { name: "Z mikronakłuwaniem", txt: "Mocniejszy efekt na strukturę skóry i blizny. Skóra jest zaczerwieniona zwykle do doby." },
    ],
  },
  safety: { no: PEEL_NO, prep: ["Kilka dni przed zabiegiem odstaw retinoidy i kwasy", "Przyjdź bez makijażu", "Przez pierwszą dobę skóra może być bardziej sucha: nawilżaj ją", "Codziennie stosuj filtr SPF"] },
  price: {
    from: "od 370 zł", note: "Cena zależy od partii i od tego, czy łączymy peeling z mikronakłuwaniem.",
    list: [["Twarz", "370 zł"], ["Twarz + szyja", "400 zł"], ["Twarz, szyja i dekolt", "450 zł"]],
    packs: { options: [
      { label: "BioRePeel", rows: [{ label: "Twarz", price: "370 zł" }, { label: "Twarz + szyja", price: "400 zł" }, { label: "Twarz, szyja i dekolt", price: "450 zł" }] },
      { label: "Z mikronakłuwaniem", sub: "Ze znieczuleniem miejscowym.", rows: [{ label: "Twarz", price: "370 zł" }, { label: "Twarz + szyja", price: "450 zł" }, { label: "Twarz, szyja i dekolt", price: "500 zł" }] },
    ] },
  },
  knowledge: {
    lead: "Fakty o peelingach z kwasem TCA.",
    list: [
      { stat: { v: "Dwie fazy", l: "kwas TCA w opatentowanej formule, która chroni powierzchnię skóry" }, q: "Czym BioRePeel różni się od klasycznego TCA?", a: [
        "BioRePeel to opatentowany, dwufazowy preparat na bazie kwasu TCA. Formuła pozwala bezpiecznie użyć kwasu tak, żeby skóra nie łuszczyła się jak po klasycznym peelingu.",
      ], src: [{ label: "BioRePeelCl3: biphasic TCA technology, PMFA Journal 2023", href: "https://www.thepmfajournal.com/media/32745/pmfaas23-hidi-maghalashvili.pdf" }] },
      { stat: { v: "Co 2 tygodnie", l: "zabiegi w badaniu peelingu TCA przy trądziku" }, q: "Czy TCA pomaga na trądzik?", a: [
        "W badaniu porównawczym peeling z kwasem TCA, robiony co dwa tygodnie przez 12 tygodni, skutecznie zmniejszał łagodny i umiarkowany trądzik.",
      ], src: [{ label: "25% TCA vs 30% salicylic acid peel in acne, PMC 2021", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8172016" }] },
      { stat: { v: "Trądzik, koloryt, blizny", l: "główne wskazania do peelingów chemicznych" }, q: "Na co działają peelingi?", a: [
        "Peelingi chemiczne zmniejszają zmiany trądzikowe, wyrównują koloryt i wygładzają drobne zmarszczki oraz płytkie blizny. Moc i rodzaj kwasu dobiera się do problemu.",
      ], src: [{ label: "Chemical peels: a review, J Clin Aesthet Dermatol 2018", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6122508" }] },
    ],
  },
  related: [PEEL_REL.prx, PEEL_REL.jess, { name: "Dermapen 4.0", for: "Pory, blizny, struktura skóry", img: "/media/cards/dermapen.jpg", href: "/kosmetologia-estetyczna/dermapen" }],
  who: PEEL_WHO,
  faq: [
    { q: "Czym jest BioRePeel?", a: "Dwufazowym peelingiem, który łączy złuszczanie z biostymulacją, bez intensywnego łuszczenia." },
    { q: "Czy skóra się łuszczy?", a: "Zwykle nie w widoczny sposób, dlatego mówi się o nim „peeling weekendowy”. Przez dobę skóra może być lekko zaczerwieniona i bardziej sucha." },
    { q: "Czym różni się wersja z mikronakłuwaniem?", a: "Mikroigły wprowadzają preparat głębiej i pobudzają produkcję kolagenu. Efekt na strukturę skóry i blizny jest mocniejszy, a skóra jest zaczerwieniona zwykle do doby." },
    { q: "Na jakie problemy pomaga?", a: "Na trądzik, przebarwienia, rozszerzone pory, drobne zmarszczki i szarą cerę." },
    { q: "Czy można go robić latem?", a: "Tak, z ochroną przeciwsłoneczną i bez świeżej opalenizny. Decyzję podejmuje kosmetolog." },
    { q: "Ile zabiegów potrzebuję?", a: "Zwykle 4–6 zabiegów co 1–2 tygodnie. Liczbę ustalamy na konsultacji." },
    { q: "Jak długo utrzymuje się efekt?", a: "Kilka miesięcy, zależnie od skóry i pielęgnacji w domu. Żeby go utrzymać, warto robić zabiegi przypominające." },
  ],
};

/** PRX-T33 — treść ze starej podstrony …/prx-t33/ (12.2026). */
export const PRXT33: Treatment = {
  slug: "prx-t33", cat: "Pielęgnacja i peelingi", catHref: "/kosmetologia-pielegnacyjna",
  name: "Biorewitalizacja", nameEm: "PRX-T33",
  promise: "Biorewitalizacja bez igieł i bez łuszczenia. Preparat wmasowujemy w skórę, a ona staje się jędrniejsza, napięta i rozświetlona od razu po zabiegu.",
  video: { title: "PRX-T33", poster: "/media/zabiegi/prx/film.jpg", dur: "0:22" },
  facts: [
    { k: "Igły", v: "bez igieł" },
    { k: "Łuszczenie", v: "bez łuszczenia" },
    { k: "Rekonwalescencja", v: "bez przerwy" },
    { k: "Cena", v: "od 370 zł" },
  ],
  problemsLead: "PRX-T33 działa w głębszych warstwach skóry, a powierzchnia zostaje nienaruszona. Nadaje się także do skóry wrażliwej.",
  problems: [
    { name: "Utrata jędrności", img: "/media/zabiegi/prx/p-jedrnosc.jpg", txt: "Skóra traci napięcie i sprężystość." },
    { name: "Nierówny koloryt", img: "/media/zabiegi/prx/p-koloryt.jpg", txt: "Szara cera i przebarwienia." },
    { name: "Drobne zmarszczki", img: "/media/zabiegi/prx/p-zmarszczki.jpg", txt: "Linie wokół oczu i ust." },
    { name: "Blizny", img: "/media/zabiegi/prx/p-blizny.jpg", txt: "Płytkie ślady po trądziku." },
  ],
  ba: [],
  how: {
    art: "acid", variant: "prx",
    intro: "Kosmetolog wmasowuje preparat w skórę warstwa po warstwie, aż się wchłonie. Nie ma nakłuwania ani łuszczenia.",
    lead: "Preparat łączy kwas TCA, nadtlenek wodoru i kwas kojowy. Nadtlenek łagodzi działanie kwasu na powierzchni, więc TCA może pracować głębiej i pobudzać skórę do produkcji kolagenu. Kwas kojowy rozjaśnia przebarwienia.",
    points: ["Bez igieł i bez łuszczenia", "Od razu wracasz do zajęć", "Przez cały rok, z ochroną SPF"],
  },
  visit: [
    { k: "Przed", title: "Konsultacja", txt: "Oceniamy skórę i ustalamy, ile zabiegów będzie potrzebnych.", img: "/media/zabiegi/prx/v-konsultacja.jpg" },
    { k: "Etap 1", title: "Wmasowanie", txt: "Kosmetolog wmasowuje preparat w oczyszczoną skórę, warstwa po warstwie, aż do wchłonięcia.", img: "/media/zabiegi/prx/v-zabieg.jpg" },
    { k: "Etap 2", title: "Po zabiegu", txt: "Skóra jest od razu napięta i rozświetlona. Możesz wrócić do swoich zajęć.", img: "/media/zabiegi/prx/v-po.jpg" },
  ],
  series: {
    swatch: "lines",
    note: "Najlepsze efekty daje seria dobrana na konsultacji. Za 4 zabiegi płacisz 10% mniej, za 5 zabiegów 15% mniej.",
    title: "Efekt buduje seria",
    steps: [
      { k: "Pierwszy zabieg", when: "start", txt: "Skóra od razu napięta i rozświetlona.", lvl: 1 },
      { k: "Kolejne zabiegi", when: "co tydzień", txt: "Skóra gęstnieje, koloryt się wyrównuje.", lvl: .55 },
      { k: "Koniec serii", when: "po pakiecie", txt: "Jędrna, gładka skóra z blaskiem.", lvl: .2 },
    ],
    packs: [["Pakiet 4", "−10%"], ["Pakiet 5", "−15%"]],
  },
  device: {
    name: "PRX-T33", img: "/media/zabiegi/prx/sprzet.jpg",
    txt: "Włoski preparat do biorewitalizacji. Nazwa mówi, co jest w środku: PRX to nadtlenek wodoru, a 33 to stężenie kwasu TCA.",
    chips: ["TCA 33%", "Nadtlenek wodoru", "Kwas kojowy"],
  },
  safety: { no: [...PEEL_NO.slice(0, 4), "Uczulenie na kwas kojowy"], prep: ["Przyjdź bez makijażu", "Kilka dni przed zabiegiem odstaw retinoidy i kwasy", "Codziennie stosuj filtr SPF"] },
  price: {
    from: "od 370 zł", note: "Za 4 zabiegi płacisz 10% mniej, za 5 zabiegów 15% mniej.",
    list: [["Twarz", "370 zł"], ["Twarz + szyja", "400 zł"], ["Twarz, szyja i dekolt", "450 zł"]],
  },
  knowledge: {
    lead: "Fakty z badań nad preparatem PRX-T33.",
    list: [
      { stat: { v: "4 zabiegi", l: "raz w tygodniu w badaniu skóry dojrzałej i zniszczonej słońcem" }, q: "Czy PRX-T33 naprawdę działa?", a: [
        "W badaniu kobiet w wieku 49–72 lat cztery zabiegi co tydzień szybko i wyraźnie poprawiły wygląd skóry, bez skutków ubocznych.",
      ], src: [{ label: "TCA-peroxide peel for chrono- and photodamage, PMC 2022", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8903233" }] },
      { stat: { v: "PRX + 33", l: "nadtlenek wodoru i 33% kwasu TCA, które wzajemnie się łagodzą" }, q: "Dlaczego skóra się nie łuszczy?", a: [
        "Nadtlenek wodoru i kwas TCA w tej formule wzajemnie się równoważą. Dzięki temu preparat działa w głębi skóry, a jej powierzchnia się nie złuszcza.",
      ], src: [{ label: "The peel that's not a peel, Dermatology Times", href: "https://dermatologytimes.com/view/the-peel-that-s-not-a-peel" }] },
    ],
  },
  related: [PEEL_REL.pqage, PEEL_REL.biore, { name: "Stymulatory tkankowe", for: "Jędrność i gęstość skóry", img: "/media/kategorie/estetyczna/stymulatory.jpg", href: "/kosmetologia-estetyczna/stymulatory-tkankowe" }],
  who: PEEL_WHO,
  faq: [
    { q: "Czym jest PRX-T33?", a: "Peelingiem biorewitalizującym, który wmasowuje się w skórę zamiast ją złuszczać. Zawiera kwas TCA, nadtlenek wodoru i kwas kojowy." },
    { q: "Czy skóra się łuszczy?", a: "Nie. Nie ma widocznego łuszczenia ani przerwy w codziennych zajęciach." },
    { q: "Czym różni się od klasycznego peelingu?", a: "Klasyczny peeling złuszcza naskórek. PRX-T33 działa w głębszych warstwach bez naruszania powierzchni, dlatego nie ma przestoju." },
    { q: "Na jakie problemy pomaga?", a: "Na utratę jędrności i napięcia, nierówny koloryt, drobne zmarszczki i blizny. Nadaje się także do skóry wrażliwej." },
    { q: "Czy można go robić latem?", a: "Tak, przez cały rok, z ochroną przeciwsłoneczną." },
    { q: "Ile zabiegów potrzebuję?", a: "Najlepiej działa seria dobrana na konsultacji. Za 4 zabiegi płacisz 10% mniej, za 5 zabiegów 15% mniej." },
    { q: "Jak długo utrzymuje się efekt?", a: "Napięcie widać od razu, a efekt serii utrzymuje się kilka miesięcy. Potem warto zrobić zabieg przypominający." },
  ],
};

/** PQAge — treść ze starej podstrony …/pqage/ (12.2026). Strona nie podaje składu. */
export const PQAGE: Treatment = {
  slug: "pqage", cat: "Pielęgnacja i peelingi", catHref: "/kosmetologia-pielegnacyjna",
  name: "Peeling", nameEm: "PQAge",
  promise: "Peeling na pierwsze oznaki starzenia. Delikatnie złuszcza naskórek i pobudza głębsze warstwy skóry, żeby wytwarzała więcej kolagenu i elastyny.",
  video: { title: "", poster: "/media/zabiegi/pqage/film.jpg", dur: "" },
  facts: [
    { k: "Łuszczenie", v: "bez intensywnego" },
    { k: "Rekonwalescencja", v: "bez przerwy" },
    { k: "Pakiety", v: "4 i 5 zabiegów" },
    { k: "Cena", v: "od 370 zł" },
  ],
  problemsLead: "PQAge sprawdza się, gdy skóra zaczyna tracić jędrność i blask, a zmarszczki dopiero się pojawiają.",
  problems: [
    { name: "Szara cera", img: "/media/zabiegi/pqage/p-cera.jpg", txt: "Skóra zmęczona i bez blasku." },
    { name: "Nierówny koloryt", img: "/media/zabiegi/pqage/p-koloryt.jpg", txt: "Przebarwienia i zaczerwienienia." },
    { name: "Drobne zmarszczki", img: "/media/zabiegi/pqage/p-zmarszczki.jpg", txt: "Pierwsze linie mimiczne." },
    { name: "Utrata jędrności", img: "/media/zabiegi/pqage/p-jedrnosc.jpg", txt: "Skóra mniej sprężysta niż kiedyś." },
  ],
  ba: [
    { img: "/media/zabiegi/pqage/ba-twarz.jpg", title: "Skóra twarzy", tb: true },
    { img: "/media/zabiegi/tropo/ba-twarz.jpg", title: "Cała twarz" },
    { img: "/media/zabiegi/ross/ba-policzki.jpg", title: "Rumień na policzkach" },
  ],
  how: {
    art: "acid", variant: "pq",
    intro: "Kosmetolog nakłada preparat, który jednocześnie delikatnie złuszcza naskórek i pobudza głębsze warstwy skóry.",
    lead: "Fibroblasty w skórze właściwej zaczynają produkować więcej kolagenu i elastyny. Skóra staje się jędrniejsza, gładsza, lepiej nawilżona, a koloryt się wyrównuje.",
    points: ["Efekt widać po pierwszym zabiegu", "Bez intensywnego łuszczenia", "Także wiosną i latem, z ochroną SPF"],
  },
  visit: [
    { k: "Przed", title: "Konsultacja", txt: "Rozmawiamy o tym, co chcesz poprawić, i oceniamy skórę.", img: "/media/zabiegi/pqage/v-konsultacja.jpg" },
    { k: "Etap 1", title: "Peeling", txt: "Na oczyszczoną skórę kosmetolog nakłada preparat PQAge. Skóra może być potem lekko zaczerwieniona.", img: "/media/zabiegi/pqage/v-zabieg.jpg" },
    { k: "Etap 2", title: "Efekt", txt: "Skóra jest od razu gładsza i świeższa. Wracasz do swoich zajęć.", img: "/media/zabiegi/pqage/v-efekt.jpg" },
  ],
  series: {
    swatch: "lines",
    note: "Najlepsze efekty daje seria dobrana na konsultacji. Za 4 zabiegi płacisz 10% mniej, za 5 zabiegów 15% mniej.",
    title: "Efekt buduje seria",
    steps: [
      { k: "Pierwszy zabieg", when: "start", txt: "Gładsza, świeższa skóra.", lvl: 1 },
      { k: "Kolejne zabiegi", when: "co tydzień", txt: "Lepsze nawilżenie, wyrównany koloryt.", lvl: .55 },
      { k: "Koniec serii", when: "po pakiecie", txt: "Jędrna skóra i płytsze drobne zmarszczki.", lvl: .2 },
    ],
    packs: [["Pakiet 4", "−10%"], ["Pakiet 5", "−15%"]],
  },
  device: {
    name: "PQAge", img: "/media/zabiegi/pqage/sprzet.jpg",
    txt: "Rewitalizujący peeling nowej generacji. Łączy delikatne złuszczanie z biostymulacją, więc działa jak peeling i zabieg odmładzający w jednym.",
    chips: ["Złuszczanie i biostymulacja", "Bez przerwy w zajęciach", "Cały rok, z ochroną SPF"],
  },
  safety: { no: PEEL_NO, prep: ["Przyjdź bez makijażu", "Kilka dni przed zabiegiem odstaw retinoidy i kwasy", "Codziennie stosuj filtr SPF"] },
  price: {
    from: "od 370 zł", note: "Za 4 zabiegi płacisz 10% mniej, za 5 zabiegów 15% mniej.",
    list: [["Twarz", "370 zł"], ["Twarz + szyja", "400 zł"], ["Twarz, szyja i dekolt", "450 zł"]],
  },
  knowledge: {
    lead: "Fakty z badań nad nowymi peelingami z kwasem TCA.",
    list: [
      { stat: { v: "3 miesiące", l: "po serii skóra wciąż była lepiej nawilżona niż w grupie placebo" }, q: "Czy nowe peelingi TCA działają na skórę dojrzałą?", a: [
        "W polskim badaniu z placebo kobiety po menopauzie miały cztery zabiegi raz w tygodniu peelingiem TCA z nadtlenkiem mocznika, koenzymem Q10 i kwasem kojowym. Skóra była lepiej nawilżona także trzy miesiące później.",
      ], src: [{ label: "TCA chemical peel in postmenopausal women, RCT, Postępy Dermatol Alergol 2025", href: "https://www.termedia.pl/TCA-chemical-peel-as-facial-anti-aging-therapy-for-postmenopausal-women-a-randomised-clinical-study,7,54993,0,0.html" }] },
      { stat: { v: "Bez przestoju", l: "nowe formuły TCA chronią powierzchnię skóry" }, q: "Dlaczego nie ma łuszczenia?", a: [
        "Klasyczne peelingi TCA wymagają kilku dni gojenia. Nowe formuły są łagodniejsze dla warstwy rogowej, a nadal pobudzają skórę do odnowy i produkcji elastyny.",
      ], src: [{ label: "TCA chemical peel in postmenopausal women, RCT, Postępy Dermatol Alergol 2025", href: "https://www.termedia.pl/TCA-chemical-peel-as-facial-anti-aging-therapy-for-r-npostmenopausal-women-a-randomised-clinical-study,7,54993,1,1.html" }] },
    ],
  },
  related: [PEEL_REL.prx, PEEL_REL.biore, { name: "Mezoterapia igłowa", for: "Nawilżenie twarzy, szyi i dekoltu", img: "/media/kategorie/estetyczna/mezo.jpg", href: "/kosmetologia-estetyczna/mezoterapia-iglowa" }],
  who: PEEL_WHO,
  faq: [
    { q: "Czym jest PQAge?", a: "Rewitalizującym peelingiem, który łączy delikatne złuszczanie z biostymulacją głębszych warstw skóry." },
    { q: "Na jakie problemy pomaga?", a: "Na pierwsze oznaki starzenia: drobne zmarszczki, utratę jędrności, nierówny koloryt i szarą cerę." },
    { q: "Czy skóra się łuszczy?", a: "Nie intensywnie. Może być lekko zaczerwieniona." },
    { q: "Czy można go robić latem?", a: "Tak, z ochroną przeciwsłoneczną." },
    { q: "Ile zabiegów potrzebuję?", a: "Efekt widać po jednym zabiegu, ale najlepsze rezultaty daje seria ustalona na konsultacji. Za 4 zabiegi płacisz 10% mniej, za 5 zabiegów 15% mniej." },
    { q: "Jak długo utrzymuje się efekt?", a: "Kilka miesięcy. Żeby go podtrzymać, warto robić zabiegi przypominające." },
  ],
};

/** Peeling Jessnera — treść ze starej podstrony …/peeling-jessnera/ (12.2026). */
export const JESSNER: Treatment = {
  slug: "peeling-jessnera", cat: "Pielęgnacja i peelingi", catHref: "/kosmetologia-pielegnacyjna",
  name: "Peeling", nameEm: "Jessnera",
  promise: "Klasyczny, średnio głęboki peeling na trądzik, ślady po nim i przebarwienia. Skóra łuszczy się kilka dni, a spod spodu wychodzi nowa, gładka warstwa.",
  video: { title: "Peeling Jessnera", poster: "/media/zabiegi/jessner/film.jpg", dur: "0:23" },
  facts: [
    { k: "Łuszczenie", v: "kilka dni" },
    { k: "Pora roku", v: "jesień i zima" },
    { k: "Partie", v: "twarz, dekolt, plecy" },
    { k: "Cena", v: "od 370 zł" },
  ],
  problemsLead: "Jessner mocno złuszcza i odnawia skórę, dlatego dobrze działa na problemy, które siedzą w naskórku.",
  problems: [
    { name: "Trądzik", img: "/media/zabiegi/jessner/p-tradzik.jpg", txt: "Zmiany zapalne i zaskórniki, także na plecach." },
    { name: "Blizny potrądzikowe", img: "/media/zabiegi/jessner/p-blizny.jpg", txt: "Nierówna powierzchnia skóry." },
    { name: "Przebarwienia", img: "/media/zabiegi/jessner/p-przebarwienia.jpg", txt: "Plamy po trądziku i po słońcu." },
    { name: "Oznaki starzenia", img: "/media/zabiegi/jessner/p-starzenie.jpg", txt: "Szorstka skóra i drobne zmarszczki." },
  ],
  ba: [
    { img: "/media/zabiegi/jessner/ba-policzki.jpg", title: "Skóra trądzikowa" },
    { img: "/media/zabiegi/tradzik/ba-zapalny.jpg", title: "Trądzik zapalny" },
    { img: "/media/zabiegi/fotoodmladzanie/ba-koloryt.jpg", title: "Koloryt i przebarwienia" },
    { img: "/media/zabiegi/dermapen/ba-blizny.jpg", title: "Skóra po trądziku" },
  ],
  how: {
    art: "acid", variant: "jess",
    intro: "Kosmetolog nakłada roztwór warstwami i obserwuje reakcję skóry. Liczba warstw decyduje o mocy peelingu.",
    lead: "Kwas salicylowy oczyszcza pory, kwas mlekowy złuszcza i nawilża, a rezorcyna wzmacnia działanie. W kolejnych dniach stary naskórek się łuszczy, a pod nim jest nowa, gładsza skóra.",
    points: ["Moc dobierana do skóry", "Łuszczenie przez kilka dni", "Najlepiej jesienią i zimą"],
  },
  visit: [
    { k: "Przed", title: "Analiza skóry", txt: "Oceniamy skórę i dobieramy moc peelingu, od powierzchownego po mocniejszy.", img: "/media/zabiegi/jessner/v-analiza.jpg" },
    { k: "Etap 1", title: "Warstwy roztworu", txt: "Na oczyszczoną skórę kosmetolog nakłada kolejne warstwy, kontrolując jej reakcję.", img: "/media/zabiegi/jessner/v-peeling.jpg" },
    { k: "Etap 2", title: "Kolejne dni", txt: "Przez kilka dni skóra się łuszczy. To naturalny etap odnowy, nie zdrapuj jej.", img: "/media/zabiegi/jessner/v-po.jpg" },
  ],
  series: {
    swatch: "tone",
    note: "Liczbę zabiegów i moc peelingu ustalamy na konsultacji, zależnie od problemu.",
    title: "Efekt buduje seria",
    steps: [
      { k: "Pierwszy zabieg", when: "start", txt: "Skóra łuszczy się kilka dni, potem jest gładsza.", lvl: 1 },
      { k: "Kolejne zabiegi", when: "po zagojeniu", txt: "Mniej zmian, przebarwienia jaśnieją.", lvl: .55 },
      { k: "Koniec serii", when: "po planie", txt: "Czysta skóra i wyrównany koloryt.", lvl: .15 },
    ],
    packs: [["Sezon", "jesień i zima"]],
  },
  device: {
    name: "Roztwór Jessnera", img: "/media/zabiegi/jessner/sprzet.jpg",
    txt: "Klasyczna mieszanka trzech składników w równych proporcjach. Jeden z najdłużej stosowanych i najlepiej poznanych peelingów chemicznych.",
    chips: ["Kwas salicylowy", "Kwas mlekowy", "Rezorcyna"],
  },
  safety: {
    no: [...PEEL_NO.slice(0, 4), "Uczulenie na kwas salicylowy (aspirynę)", "Skłonność do przebarwień pozapalnych"],
    prep: ["Kilka dni przed zabiegiem odstaw retinoidy i kwasy", "Przez kilka dni po zabiegu nie zdrapuj łuszczącej się skóry", "Nawilżaj skórę i codziennie stosuj filtr SPF", "Unikaj słońca przez kilka tygodni"],
  },
  price: {
    from: "od 370 zł", note: "Cena zależy od partii i mocy peelingu.",
    list: [["Twarz", "370 zł"], ["Twarz + szyja", "400 zł"], ["Twarz, szyja i dekolt", "450 zł"]],
    packs: { options: [
      { label: "Twarz i dekolt", rows: [{ label: "Twarz", price: "370 zł" }, { label: "Twarz + szyja", price: "400 zł" }, { label: "Twarz, szyja i dekolt", price: "450 zł" }] },
      { label: "Plecy", rows: [{ label: "Górna część pleców", price: "500 zł" }, { label: "Całe plecy", price: "600 zł" }] },
    ] },
  },
  knowledge: {
    lead: "Fakty o peelingu Jessnera.",
    list: [
      { stat: { v: "14 + 14 + 14", l: "procent kwasu salicylowego, mlekowego i rezorcyny w roztworze" }, q: "Co jest w roztworze Jessnera?", a: [
        "To gotowa mieszanka: po 14% kwasu salicylowego, kwasu mlekowego i rezorcyny. Przegląd badań pokazuje, że popularne peelingi, w tym Jessner, podobnie skutecznie i bezpiecznie działają na łagodny i umiarkowany trądzik.",
      ], src: [{ label: "Chemical peels for acne vulgaris: systematic review, BMJ Open 2018", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5931279/" }] },
      { stat: { v: "60%", l: "osób z wyraźną poprawą blizn po połączeniu Jessnera z TCA" }, q: "Czy pomaga na blizny potrądzikowe?", a: [
        "W badaniu peeling Jessnera z kwasem TCA dał wyraźną poprawę blizn potrądzikowych u 60% osób. Na głębsze blizny łączymy go z innymi zabiegami.",
      ], src: [{ label: "Modified Jessner's peel and 20% TCA for acne scars, PMC 2015", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4411592" }] },
    ],
  },
  related: [PEEL_REL.biore, PEEL_REL.prx, { name: "Trądzik", for: "Światło E-Light na zmiany zapalne", img: "/media/cards/peelingi-laser.jpg", href: "/laseroterapia/tradzik" }],
  who: PEEL_WHO,
  faq: [
    { q: "Czym jest peeling Jessnera?", a: "Klasycznym, średnio głębokim peelingiem chemicznym, który mocno złuszcza i odnawia skórę." },
    { q: "Na jakie problemy pomaga?", a: "Na trądzik, blizny potrądzikowe, przebarwienia i oznaki starzenia. Robimy go na twarz, szyję, dekolt i plecy." },
    { q: "Czy skóra się łuszczy?", a: "Tak, przez kilka dni. To naturalny etap odnowy." },
    { q: "Ile zabiegów potrzebuję?", a: "To zależy od problemu i mocy peelingu. Plan ustalamy na konsultacji." },
    { q: "Czy można go robić latem?", a: "Zalecamy jesień i zimę oraz codzienną ochronę przeciwsłoneczną. Decyzję podejmuje kosmetolog." },
    { q: "Jak długo utrzymuje się efekt?", a: "Złuszczona skóra już nie wraca, ale trądzik i przebarwienia mogą się odnawiać. Dlatego dbamy o pielęgnację w domu i w razie potrzeby powtarzamy zabieg." },
  ],
};


/* ── Peelingi DermaQuest, PCA Skin i Ferulic Xpress — treść ze starych podstron …/peelingi-chemiczne/… (12.2026) ── */
export const MANGOPEEL: Treatment = {
  slug: "mangopeel", cat: "Pielęgnacja i peelingi", catHref: "/kosmetologia-pielegnacyjna",
  name: "Peeling", nameEm: "MangoPeel",
  promise: "Rozświetlający peeling DermaQuest z mango, kwasami owocowymi i witaminami. Delikatnie złuszcza, rozjaśnia przebarwienia i wyrównuje koloryt.",
  video: { title: "MangoPeel", poster: "/media/zabiegi/mangop/film.jpg", dur: "0:32" },
  facts: [{ k: "Odczucia", v: "przyjemny, łagodny" }, { k: "Łuszczenie", v: "delikatne" }, { k: "Efekt", v: "po pierwszym zabiegu" }, { k: "Cena", v: "od 370 zł" }],
  problemsLead: "MangoPeel to peeling na blask. Łagodny, więc nadaje się także do cery wrażliwej.",
  problems: [
    { name: "Szara cera", img: "/media/zabiegi/mangop/p-szara.jpg", txt: "Matowa, zmęczona skóra, która straciła blask." },
    { name: "Przebarwienia", img: "/media/zabiegi/mangop/p-przebarwienia.jpg", txt: "Plamy po słońcu i ślady po wypryskach." },
    { name: "Nierówny koloryt", img: "/media/zabiegi/mangop/p-koloryt.jpg", txt: "Ciemniejsze miejsca i zaczerwienienia na policzkach." },
    { name: "Pierwsze oznaki starzenia", img: "/media/zabiegi/mangop/p-starzenie.jpg", txt: "Szorstka skóra i pierwsze drobne linie." },
  ],
  ba: [
    { img: "/media/zabiegi/mangop/ba-koloryt.jpg", title: "Blask skóry" },
    { img: "/media/zabiegi/mangop/ba-policzek.jpg", title: "Policzek", tb: true },
    { img: "/media/zabiegi/nmf/ba-twarz.jpg", title: "Cała twarz" },
    { img: "/media/zabiegi/geneo/ba-twarz.jpg", title: "Twarz" },
  ],
  how: { art: "acid", variant: "mango", intro: "Kosmetolog nakłada peeling z wyciągiem z mango, kwasami owocowymi i witaminami.", lead: "Kwasy owocowe delikatnie złuszczają martwy naskórek, a witaminy i antyoksydanty odżywiają skórę. Przebarwienia jaśnieją, a koloryt się wyrównuje.", points: ["Łagodny, także do cery wrażliwej", "Delikatne złuszczanie", "Krótka regeneracja"] },
  visit: [
    { k: "Przed", title: "Konsultacja", txt: "Oceniamy skórę i ustalamy, czego potrzebuje.", img: "/media/zabiegi/mangop/v-konsultacja.jpg" },
    { k: "Etap 1", title: "Peeling", txt: "Na oczyszczoną skórę kosmetolog nakłada peeling z mango i witaminami.", img: "/media/zabiegi/mangop/v-peeling.jpg" },
    { k: "Etap 2", title: "Po zabiegu", txt: "Skóra może być przez chwilę lekko zaczerwieniona. Wracasz do swoich zajęć.", img: "/media/zabiegi/mangop/v-po.jpg" },
  ],
  series: PEEL_SER("tone", "Skóra od razu gładsza i rozświetlona.", "Przebarwienia jaśnieją, koloryt się wyrównuje.", "Jednolity koloryt i blask, który zostaje na dłużej."),
  device: DQ_DEVICE("Profesjonalne peelingi amerykańskiej marki DermaQuest oparte na składnikach roślinnych. MangoPeel łączy mango, kwasy owocowe, witaminy i antyoksydanty.", ["Wyciąg z mango", "Kwasy owocowe", "Witaminy i antyoksydanty"], "/media/zabiegi/mangop/sprzet.jpg"),
  safety: { no: PEEL_NO, prep: ["Tydzień przed zabiegiem odstaw retinoidy i kwasy", "Dwa tygodnie przed zabiegiem nie opalaj się", "Po zabiegu nawilżaj skórę i codziennie stosuj filtr SPF"] },
  price: DQ_PRICE,
  knowledge: { lead: "Fakty o kwasach owocowych i witaminach w pielęgnacji.", list: [
    { stat: { v: "25%", l: "grubsza skóra po około 6 miesiącach stosowania kwasów owocowych (AHA)" }, q: "Czy kwasy owocowe działają głębiej niż na powierzchni?", a: ["W badaniu z placebo kwasy AHA stosowane przez około pół roku pogrubiły skórę średnio o 25%. Naskórek był grubszy, a w skórze właściwej przybyło kolagenu i włókien elastycznych."], src: [{ label: "Effects of alpha-hydroxy acids on photoaged skin, J Am Acad Dermatol 1996", href: "https://pubmed.ncbi.nlm.nih.gov/8642081/" }] },
    { stat: { v: "Koloryt i blask", l: "główne wskazania do łagodnych peelingów" }, q: "Na co działa łagodny peeling?", a: ["Powierzchowne peelingi usuwają martwy naskórek, wyrównują koloryt i rozjaśniają przebarwienia. Moc dobiera się do skóry i problemu."], src: [{ label: "Chemical peels: a review, J Clin Aesthet Dermatol 2018", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6122508" }] },
    { stat: { v: "Antyoksydanty", l: "witaminy chronią skórę przed wolnymi rodnikami" }, q: "Po co witaminy w peelingu?", a: ["Witamina C jest antyoksydantem, wspiera produkcję kolagenu i ogranicza powstawanie melaniny, więc pomaga rozjaśniać przebarwienia."], src: [{ label: "Topical vitamin C and the skin, J Clin Aesthet Dermatol 2017", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5605218/" }] },
  ] },
  related: [PEEL_REL.mangol, PEEL_REL.feru, PEEL_REL.hibi],
  who: PEEL_WHO,
  faq: [
    { q: "Czym jest MangoPeel?", a: "Rozświetlającym peelingiem DermaQuest z wyciągiem z mango, kwasami owocowymi i witaminami." },
    { q: "Na jakie problemy pomaga?", a: "Na szarą cerę, nierówny koloryt, przebarwienia i pierwsze oznaki starzenia." },
    { q: "Czy nadaje się do cery wrażliwej?", a: "Tak, to łagodny i dobrze tolerowany peeling." },
    { q: "Czy skóra się łuszczy?", a: "Złuszczanie jest zwykle delikatne, a skóra może być przez chwilę lekko zaczerwieniona." },
    { q: "Kiedy widać efekt?", a: "Rozświetlenie widać już po pierwszym zabiegu, a seria utrwala efekt." },
    { q: "Czy mogę go zrobić przed ważnym wyjściem?", a: "Tak, jeśli Twoja skóra dobrze znosi kwasy. Zwykle zostaje tylko lekkie zaczerwienienie, które szybko mija. Pierwszy zabieg zaplanuj kilka dni wcześniej." },
    { q: "Jak długo utrzymuje się efekt?", a: "Kilka tygodni po pojedynczym zabiegu, dłużej po serii. Pielęgnacja w domu i filtr SPF pomagają go utrzymać." },
  ],
};

export const MANGOLIFT: Treatment = {
  slug: "mangolift", cat: "Pielęgnacja i peelingi", catHref: "/kosmetologia-pielegnacyjna",
  name: "MangoLift", nameEm: "Collagen Therapy",
  promise: "Rozświetlająco-ujędrniający zabieg DermaQuest z mango i witaminą C. Poprawia gęstość i napięcie skóry, rozświetla koloryt i spłyca drobne zmarszczki.",
  video: { title: "", poster: "/media/zabiegi/mangol/film.jpg", dur: "" },
  facts: [{ k: "Odczucia", v: "przyjemny" }, { k: "Efekt", v: "blask od razu" }, { k: "Ujędrnienie", v: "po serii" }, { k: "Cena", v: "od 370 zł" }],
  problemsLead: "MangoLift jest dla skóry, która traci jędrność i blask, zwłaszcza dojrzałej i zmęczonej.",
  problems: [
    { name: "Utrata jędrności", img: "/media/zabiegi/mangol/p-jedrnosc.jpg", txt: "Skóra traci gęstość, a owal twarzy jest mniej wyraźny." },
    { name: "Nierówny koloryt", img: "/media/zabiegi/mangol/p-koloryt.jpg", txt: "Przebarwienia i szary, zmęczony odcień skóry." },
    { name: "Zmęczona cera", img: "/media/zabiegi/mangol/p-zmeczona.jpg", txt: "Skóra bez blasku, która wygląda na niewyspaną." },
    { name: "Pierwsze zmarszczki", img: "/media/zabiegi/mangol/p-zmarszczki.jpg", txt: "Drobne linie na czole i wokół oczu." },
  ],
  ba: [
    { img: "/media/zabiegi/mangol/ba-twarz.jpg", title: "Skóra twarzy" },
    { img: "/media/zabiegi/elift/ba-policzek.jpg", title: "Policzek i owal" },
    { img: "/media/zabiegi/retin/ba-twarz.jpg", title: "Koloryt twarzy" },
    { img: "/media/zabiegi/tradzik/ba-dekolt.jpg", title: "Dekolt", tb: true },
  ],
  how: { art: "acid", variant: "mlift", intro: "Na oczyszczoną skórę kosmetolog nakłada preparaty MangoLift, a zabieg uzupełnia masaż i praca urządzeniem.", lead: "Wyciąg z mango i witamina C rozświetlają skórę, a składniki stymulujące kolagen pobudzają ją do odbudowy. Skóra staje się gęstsza i jędrniejsza.", points: ["Mango i witamina C", "Pobudza produkcję kolagenu", "Łagodny dla większości typów skóry"] },
  visit: [
    { k: "Przed", title: "Analiza skóry", txt: "Oceniamy skórę i dobieramy protokół zabiegu.", img: "/media/zabiegi/mangol/v-analiza.jpg" },
    { k: "Etap 1", title: "Preparaty MangoLift", txt: "Kosmetolog nakłada kolejne preparaty z mango i witaminą C.", img: "/media/zabiegi/mangol/v-serum.jpg" },
    { k: "Etap 2", title: "Masaż i urządzenie", txt: "Masaż i praca urządzeniem pomagają składnikom zadziałać.", img: "/media/zabiegi/mangol/v-urzadzenie.jpg" },
  ],
  series: PEEL_SER("lines", "Skóra od razu rozświetlona i odżywiona.", "Skóra gęstnieje i odzyskuje napięcie.", "Jędrna, promienna skóra o wyrównanym kolorycie."),
  device: DQ_DEVICE("Zabieg marki DermaQuest, który łączy rozświetlenie z ujędrnieniem. Bazuje na wyciągu z mango, witaminie C i składnikach stymulujących kolagen.", ["Wyciąg z mango", "Witamina C", "Stymulacja kolagenu"], "/media/zabiegi/mangol/sprzet.jpg"),
  safety: { no: PEEL_NO, prep: ["Kilka dni przed zabiegiem odstaw retinoidy i kwasy", "Przyjdź bez makijażu", "Wieczorem po zabiegu nie nakładaj makijażu", "Codziennie stosuj filtr SPF"] },
  price: DQ_PRICE,
  knowledge: { lead: "Fakty o witaminie C w pielęgnacji skóry.", list: [
    { stat: { v: "6 miesięcy", l: "kremu z witaminą C wyraźnie poprawiło skórę zniszczoną słońcem w badaniu z placebo" }, q: "Czy witamina C naprawdę odmładza skórę?", a: ["W podwójnie ślepym badaniu krem z 5% witaminą C stosowany przez pół roku wyraźnie poprawił wygląd skóry zniszczonej słońcem. Pod mikroskopem widać było odbudowę włókien elastycznych."], src: [{ label: "Topical ascorbic acid on photoaged skin, Exp Dermatol 2003", href: "https://pubmed.ncbi.nlm.nih.gov/12823436/" }] },
    { stat: { v: "Kolagen", l: "witamina C jest niezbędna do jego budowy" }, q: "Dlaczego witamina C ujędrnia?", a: ["Witamina C jest kofaktorem enzymów, które budują i stabilizują włókna kolagenu. Ogranicza też jego rozpad, dlatego skóra jest gęstsza i jędrniejsza."], src: [{ label: "Topical vitamin C and the skin, J Clin Aesthet Dermatol 2017", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5605218/" }] },
    { stat: { v: "Blask", l: "witamina C rozjaśnia przebarwienia" }, q: "Skąd efekt rozświetlenia?", a: ["Witamina C ogranicza powstawanie melaniny i działa jak antyoksydant, dlatego skóra jest jaśniejsza i bardziej promienna."], src: [{ label: "Vitamin C as a cosmeceutical to increase dermal collagen, Antioxidants 2022", href: "https://pubmed.ncbi.nlm.nih.gov/36139737/" }] },
  ] },
  related: [PEEL_REL.mangop, PEEL_REL.retin, PEEL_REL.pqage],
  who: PEEL_WHO,
  faq: [
    { q: "Czym jest MangoLift?", a: "Rozświetlająco-ujędrniającym zabiegiem DermaQuest z mango, witaminą C i składnikami stymulującymi kolagen." },
    { q: "Na jakie problemy pomaga?", a: "Na utratę jędrności, cerę dojrzałą i zmęczoną, nierówny koloryt i pierwsze zmarszczki." },
    { q: "Czy pobudza produkcję kolagenu?", a: "Tak, zawiera składniki, które to robią." },
    { q: "Kiedy widać efekt?", a: "Rozświetlenie i odżywienie po pierwszym zabiegu. Ujędrnienie wzmacnia seria." },
    { q: "Czy nadaje się do cery wrażliwej?", a: "To łagodny zabieg, dobrze tolerowany przez większość typów skóry." },
    { q: "Czy MangoLift można łączyć z innymi zabiegami?", a: "Tak. Dobrze uzupełnia serię peelingów i zabiegi z mikronakłuwaniem. Kolejność i odstępy ustalamy na konsultacji." },
    { q: "Jak długo utrzymuje się efekt?", a: "Kilka tygodni po pojedynczym zabiegu, dłużej po serii. Potem warto zrobić zabieg przypominający." },
  ],
};

export const DYNIA: Treatment = {
  slug: "zabieg-dyniowy", cat: "Pielęgnacja i peelingi", catHref: "/kosmetologia-pielegnacyjna",
  name: "Zabieg dyniowy", nameEm: "DermaQuest",
  promise: "Enzymatyczny peeling z dyni. Delikatnie złuszcza naskórek i jednocześnie odżywia, nawilża i rozświetla skórę.",
  video: { title: "", poster: "/media/zabiegi/dynia/film.jpg", dur: "" },
  facts: [{ k: "Odczucia", v: "łagodny i przyjemny" }, { k: "Łuszczenie", v: "bez intensywnego" }, { k: "Regeneracja", v: "krótka" }, { k: "Cena", v: "od 370 zł" }],
  problemsLead: "Enzymy z dyni działają łagodnie, dlatego zabieg sprawdza się także przy cerze wrażliwej.",
  problems: [
    { name: "Zmęczona skóra", img: "/media/zabiegi/dynia/p-zmeczona.jpg", txt: "Skóra bez energii i blasku, szczególnie po zimie." },
    { name: "Odwodniona skóra", img: "/media/zabiegi/dynia/p-odwodniona.jpg", txt: "Ściągnięta i szorstka, z drobnymi liniami z przesuszenia." },
    { name: "Szara cera", img: "/media/zabiegi/dynia/p-szara.jpg", txt: "Nierówny, matowy koloryt bez świeżości." },
    { name: "Cera problematyczna", img: "/media/zabiegi/dynia/p-problematyczna.jpg", txt: "Zaskórniki i drobne niedoskonałości." },
  ],
  ba: [
    { img: "/media/zabiegi/biore/ba-skora.jpg", title: "Struktura skóry" },
    { img: "/media/zabiegi/pca/ba-tradzik.jpg", title: "Cera trądzikowa", tb: true },
    { img: "/media/zabiegi/biore/ba-slady.jpg", title: "Ślady po trądziku" },
    { img: "/media/zabiegi/dermapen/ba-blizny.jpg", title: "Skóra po trądziku" },
    { img: "/media/zabiegi/tradzik/ba-krosty.jpg", title: "Krosty na policzku", tb: true },
    { img: "/media/zabiegi/tradzik/ba-zapalny.jpg", title: "Trądzik zapalny" },
  ],
  how: { art: "acid", variant: "pump", intro: "Kosmetolog nakłada peeling z dyni na oczyszczoną skórę.", lead: "Enzymy z dyni rozpuszczają martwe komórki naskórka bez mocnego złuszczania. Witaminy A i C oraz przeciwutleniacze odżywiają skórę i poprawiają jej koloryt.", points: ["Enzymy z dyni, witaminy A i C", "Bez intensywnego łuszczenia", "Także do cery wrażliwej"] },
  visit: [
    { k: "Przed", title: "Analiza skóry", txt: "Oceniamy skórę i dobieramy zabieg.", img: "/media/zabiegi/dynia/v-analiza.jpg" },
    { k: "Etap 1", title: "Peeling z dyni", txt: "Kosmetolog nakłada peeling enzymatyczny z dyni.", img: "/media/zabiegi/dynia/v-peeling.jpg" },
    { k: "Etap 2", title: "Po zabiegu", txt: "Skóra może być przez chwilę lekko zaczerwieniona. Regeneracja jest krótka.", img: "/media/zabiegi/dynia/v-po.jpg" },
  ],
  series: PEEL_SER("tone", "Skóra od razu gładsza i nawilżona.", "Skóra lepiej nawilżona, koloryt się wyrównuje.", "Odżywiona, rozświetlona cera."),
  device: DQ_DEVICE("Terapeutyczny zabieg dyniowy marki DermaQuest: enzymy z dyni, witaminy A i C oraz przeciwutleniacze.", ["Enzymy z dyni", "Witaminy A i C", "Przeciwutleniacze"], "/media/zabiegi/dynia/sprzet.jpg"),
  safety: { no: [...PEEL_NO.slice(0, 4), "Uczulenie na dynię lub składniki preparatu"], prep: ["Kilka dni przed zabiegiem odstaw retinoidy i mocne kwasy", "Przyjdź bez makijażu", "Po zabiegu nawilżaj skórę i stosuj filtr SPF"] },
  price: DQ_PRICE,
  knowledge: { lead: "Fakty o enzymach i witaminie C w pielęgnacji.", list: [
    { stat: { v: "12 tygodni", l: "z witaminą C dało widoczną poprawę skóry w porównaniu z drugą połową twarzy" }, q: "Czy witaminy w zabiegu coś zmieniają?", a: ["W badaniu, w którym jedną połowę twarzy pielęgnowano preparatem z witaminą C, a drugą bez niej, po 12 tygodniach strona z witaminą C wyglądała wyraźnie lepiej, a w skórze przybyło kolagenu."], src: [{ label: "Topical vitamin C, double-blind half-face study, Dermatol Surg 2002", href: "https://pubmed.ncbi.nlm.nih.gov/11896774/" }] },
    { stat: { v: "Enzymy", l: "rozpuszczają martwy naskórek bez naruszania bariery skóry" }, q: "Czym różni się peeling enzymatyczny?", a: ["Enzymy roślinne rozkładają białka, które sklejają martwe komórki naskórka. Złuszczają łagodniej niż kwasy i nie naruszają bariery skóry, dlatego dobrze sprawdzają się przy skórze wrażliwej."], src: [{ label: "Proteolytic enzymes in cosmetics for skin renewal, Appl Sci 2025", href: "https://mdpi.com/2076-3417/15/5/2637" }] },
    { stat: { v: "Bez przestoju", l: "powierzchowne peelingi nie wymagają przerwy" }, q: "Czy po zabiegu trzeba zostać w domu?", a: ["Nie. Powierzchowne peelingi działają tylko na naskórek, więc skóra szybko wraca do siebie. Dobrze sprawdzają się przy szarej i zmęczonej cerze."], src: [{ label: "Chemical peels: a review, J Clin Aesthet Dermatol 2018", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6122508" }] },
  ] },
  related: [PEEL_REL.mangop, PEEL_REL.hibi, PEEL_REL.azel],
  who: PEEL_WHO,
  faq: [
    { q: "Czym jest zabieg dyniowy?", a: "Enzymatycznym peelingiem DermaQuest z wyciągiem z dyni oraz witaminami A i C." },
    { q: "Na jakie problemy pomaga?", a: "Na skórę zmęczoną, szarą, odwodnioną i problematyczną." },
    { q: "Czy nadaje się do cery wrażliwej?", a: "Tak, jest łagodny i dobrze tolerowany." },
    { q: "Czy skóra się łuszczy?", a: "Zwykle nie intensywnie. Może być przez chwilę lekko zaczerwieniona." },
    { q: "Ile zabiegów potrzebuję?", a: "Zalecamy serię dobraną na konsultacji." },
    { q: "Czy to dobry zabieg na jesień i zimę?", a: "Tak. Zabieg dyniowy nawilża i odżywia skórę przesuszoną przez wiatr, mróz i ogrzewanie." },
    { q: "Jak długo utrzymuje się efekt?", a: "Kilka tygodni. Seria i pielęgnacja w domu pomagają go utrzymać." },
  ],
};

export const AZELAIC: Treatment = {
  slug: "azelaicpeel", cat: "Pielęgnacja i peelingi", catHref: "/kosmetologia-pielegnacyjna",
  name: "Azelaic", nameEm: "Peel",
  promise: "Peeling DermaQuest z kwasem azelainowym dla cery trądzikowej, tłustej i naczyniowej. Wycisza zapalenie, ogranicza bakterie i reguluje wydzielanie sebum.",
  video: { title: "AzelaicPeel", poster: "/media/zabiegi/azel/film.jpg", dur: "0:30" },
  facts: [{ k: "Dla kogo", v: "cera trądzikowa i naczyniowa" }, { k: "Łuszczenie", v: "delikatne" }, { k: "Wrażliwość", v: "kilka dni" }, { k: "Cena", v: "od 370 zł" }],
  problemsLead: "Kwas azelainowy jest łagodny, więc pracuje na trądzik także wtedy, gdy skóra jest wrażliwa i naczyniowa.",
  problems: [
    { name: "Trądzik", img: "/media/zabiegi/azel/p-tradzik.jpg", txt: "Zmiany zapalne, zaskórniki i nowe wypryski." },
    { name: "Trądzik różowaty", img: "/media/zabiegi/azel/p-rumien.jpg", txt: "Rumień, grudki i krostki na policzkach i nosie." },
    { name: "Rozszerzone pory", img: "/media/zabiegi/azel/p-pory.jpg", txt: "Widoczne pory i nierówna powierzchnia skóry." },
    { name: "Cera tłusta", img: "/media/zabiegi/azel/p-tlusta.jpg", txt: "Nadmiar sebum i świecenie w strefie T." },
  ],
  ba: [
    { img: "/media/zabiegi/azel/ba-skora.jpg", title: "Cera trądzikowa" },
    { img: "/media/zabiegi/pca/ba-tradzik.jpg", title: "Krosty na żuchwie", tb: true },
    { img: "/media/zabiegi/tradzik/ba-dekolt.jpg", title: "Dekolt", tb: true },
    { img: "/media/zabiegi/tradzik/ba-krosty.jpg", title: "Krosty na policzku", tb: true },
    { img: "/media/zabiegi/biore/ba-tradzik.jpg", title: "Skóra trądzikowa" },
    { img: "/media/zabiegi/tradzik/ba-zapalny.jpg", title: "Trądzik zapalny" },
  ],
  how: { art: "acid", variant: "azel", intro: "Kosmetolog nakłada peeling z kwasem azelainowym i kontroluje reakcję skóry.", lead: "Kwas azelainowy działa przeciwzapalnie i przeciwbakteryjnie, reguluje wydzielanie sebum i rozjaśnia przebarwienia. Poprawa narasta w kolejnych dniach i pogłębia się z każdym zabiegiem.", points: ["Trądzik pospolity i różowaty", "Łagodny dla cery naczyniowej", "Po zabiegu ochrona SPF"] },
  visit: [
    { k: "Przed", title: "Oczyszczanie", txt: "Dokładnie oczyszczamy skórę i oceniamy jej stan.", img: "/media/zabiegi/azel/v-oczyszczanie.jpg" },
    { k: "Etap 1", title: "Peeling", txt: "Kosmetolog nakłada preparat i kontroluje reakcję skóry.", img: "/media/zabiegi/azel/v-maska.jpg" },
    { k: "Etap 2", title: "Po zabiegu", txt: "Skóra może być lekko zaczerwieniona i przez kilka dni bardziej wrażliwa.", img: "/media/zabiegi/azel/v-relaks.jpg" },
  ],
  series: PEEL_SER("tone", "Skóra spokojniejsza i mniej zaczerwieniona.", "Mniej zmian zapalnych i zaczerwienień.", "Spokojniejsza, czystsza cera."),
  device: DQ_DEVICE("Peeling marki DermaQuest oparty na kwasie azelainowym. Moc i liczbę zabiegów dobiera specjalista.", ["Kwas azelainowy", "Przeciwzapalnie", "Seboregulacja"], "/media/zabiegi/azel/sprzet.jpg"),
  safety: { no: PEEL_NO, prep: ["Kilka dni przed zabiegiem odstaw retinoidy i kwasy", "Przyjdź bez makijażu", "Przez kilka dni skóra może być wrażliwa: nawilżaj ją", "Codziennie stosuj filtr SPF"] },
  price: DQ_PRICE,
  knowledge: { lead: "Fakty z badań nad kwasem azelainowym.", list: [
    { stat: { v: "58%", l: "mniej zmian zapalnych w trądziku różowatym, przy 40% w grupie kontrolnej" }, q: "Czy kwas azelainowy działa na trądzik różowaty?", a: ["W dużych badaniach z grupą kontrolną kwas azelainowy wyraźnie zmniejszał liczbę grudek i krost w trądziku różowatym."], src: [{ label: "Azelaic acid 15% gel in papulopustular rosacea, J Am Acad Dermatol 2003", href: "https://pubmed.ncbi.nlm.nih.gov/12789172/" }] },
    { stat: { v: "Peeling", l: "z kwasem azelainowym zmniejszał nasilenie trądziku u dorosłych kobiet" }, q: "A na trądzik?", a: ["W randomizowanym badaniu peelingi z kwasem azelainowym wyraźnie zmniejszyły nasilenie trądziku u dorosłych kobiet."], src: [{ label: "Azelaic vs pyruvic acid peels in adult female acne, RCT, Sci Rep 2020", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7387545" }] },
    { stat: { v: "5 działań", l: "przeciwbakteryjne, przeciwzapalne, antyoksydacyjne, rozjaśniające i normalizujące rogowacenie" }, q: "Dlaczego jest tak wszechstronny?", a: ["Kwas azelainowy działa jednocześnie na bakterie, stan zapalny, przebarwienia i zatykanie porów. Jest dobrze tolerowany także przez skórę wrażliwą."], src: [{ label: "Azelaic acid: mechanisms and clinical applications, CCID 2024", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11512533/" }] },
  ] },
  related: [PEEL_REL.pca, PEEL_REL.biore, PEEL_REL.hibi],
  who: PEEL_WHO,
  faq: [
    { q: "Czym jest AzelaicPeel?", a: "Peelingiem DermaQuest z kwasem azelainowym, który działa przeciwzapalnie, przeciwbakteryjnie i seboregulująco." },
    { q: "Na co pomaga?", a: "Na trądzik pospolity i różowaty, przebarwienia, rozszerzone pory oraz cerę tłustą i problematyczną." },
    { q: "Czy nadaje się do cery wrażliwej?", a: "Tak. Kwas azelainowy jest łagodny i dobrze tolerowany, także przy cerze wrażliwej i naczyniowej." },
    { q: "Czy skóra się łuszczy?", a: "Zwykle delikatnie. Może być lekko zaczerwieniona i przez kilka dni bardziej wrażliwa." },
    { q: "Ile zabiegów potrzebuję?", a: "Plan ustalamy na konsultacji, zależnie od skóry." },
    { q: "Czy mogę go zrobić przy trądziku różowatym?", a: "Tak. Kwas azelainowy to jedna z najlepiej zbadanych substancji przy trądziku różowatym. Moc dobieramy ostrożnie, a skórę oceniamy przed każdym zabiegiem." },
    { q: "Jak długo utrzymuje się efekt?", a: "Trądzik i trądzik różowaty mają skłonność do nawrotów, dlatego efekt podtrzymujemy pielęgnacją w domu i zabiegami przypominającymi." },
  ],
};

export const HIBISCUS: Treatment = {
  slug: "hibiscus-mandelic", cat: "Pielęgnacja i peelingi", catHref: "/kosmetologia-pielegnacyjna",
  name: "Hibiscus", nameEm: "Mandelic Peel",
  promise: "Łagodny peeling DermaQuest z kwasem migdałowym i kwasami z kwiatu hibiskusa. Wygładza i rozświetla skórę bez mocnego złuszczania, także cerę wrażliwą.",
  video: { title: "Hibiscus Mandelic", poster: "/media/zabiegi/hibi/film.jpg", dur: "0:20" },
  facts: [{ k: "Dla kogo", v: "cera wrażliwa i naczyniowa" }, { k: "Łuszczenie", v: "bez intensywnego" }, { k: "Regeneracja", v: "krótka" }, { k: "Cena", v: "od 370 zł" }],
  problemsLead: "Hibiscus to naturalna alternatywa dla retinolu: odmładza delikatnie, bez podrażnień.",
  problems: [
    { name: "Cera wrażliwa", img: "/media/zabiegi/hibi/p-wrazliwa.jpg", txt: "Skóra, która piecze i czerwienieje po mocnych kwasach." },
    { name: "Nierówny koloryt", img: "/media/zabiegi/hibi/p-koloryt.jpg", txt: "Zaczerwienienia, szary odcień i drobne przebarwienia." },
    { name: "Szorstka struktura", img: "/media/zabiegi/hibi/p-struktura.jpg", txt: "Nierówna, matowa powierzchnia skóry." },
    { name: "Drobne zmarszczki", img: "/media/zabiegi/hibi/p-zmarszczki.jpg", txt: "Pierwsze linie mimiczne wokół oczu i na czole." },
  ],
  ba: [
    { img: "/media/zabiegi/pqage/ba-twarz.jpg", title: "Skóra twarzy", tb: true },
    { img: "/media/zabiegi/biore/ba-tradzik.jpg", title: "Skóra trądzikowa" },
    { img: "/media/zabiegi/ross/ba-twarz.jpg", title: "Cała twarz" },
    { img: "/media/zabiegi/ross/ba-policzki.jpg", title: "Rumień na policzkach" },
  ],
  how: { art: "acid", variant: "hibi", intro: "Kosmetolog nakłada peeling z kwasem migdałowym i hibiskusem. Protokół dobiera indywidualnie.", lead: "Kwas migdałowy ma duże cząsteczki, więc wnika w skórę powoli i równomiernie. Dzięki temu złuszcza i rozświetla bez podrażnień, a kwasy z hibiskusa wygładzają skórę.", points: ["Duże cząsteczki, wolne wnikanie", "Bez mocnego złuszczania", "Cera wrażliwa i naczyniowa"] },
  visit: [
    { k: "Przed", title: "Oczyszczanie", txt: "Oczyszczamy skórę i oceniamy jej wrażliwość.", img: "/media/zabiegi/hibi/v-oczyszczanie.jpg" },
    { k: "Etap 1", title: "Peeling", txt: "Kosmetolog nakłada peeling i wmasowuje go w skórę.", img: "/media/zabiegi/hibi/v-peeling.jpg" },
    { k: "Etap 2", title: "Światło LED", txt: "Na koniec lampa LED wycisza skórę.", img: "/media/zabiegi/hibi/v-led.jpg" },
  ],
  series: PEEL_SER("lines", "Skóra od razu gładsza, bez podrażnienia.", "Skóra gładsza, koloryt bardziej jednolity.", "Wygładzona, promienna cera."),
  device: DQ_DEVICE("Łagodny peeling marki DermaQuest z kwasem migdałowym i kwasami z kwiatu hibiskusa.", ["Kwas migdałowy", "Kwasy z hibiskusa", "Cera wrażliwa"], "/media/zabiegi/hibi/sprzet.jpg"),
  safety: { no: PEEL_NO, prep: ["Kilka dni przed zabiegiem odstaw retinoidy i kwasy", "Przyjdź bez makijażu", "Po zabiegu nawilżaj skórę i codziennie stosuj filtr SPF"] },
  price: DQ_PRICE,
  knowledge: { lead: "Fakty o kwasie migdałowym.", list: [
    { stat: { v: "65%", l: "mniej zmian zapalnych po 6 peelingach z kwasem migdałowym" }, q: "Ile daje kwas migdałowy przy wypryskach?", a: ["W randomizowanym badaniu 6 peelingów z 30% kwasem migdałowym co 15 dni zmniejszyło liczbę zmian zapalnych średnio o 65%. Peeling migdałowy dawał przy tym mniej skutków ubocznych niż salicylowy."], src: [{ label: "Salicylic vs mandelic acid peel in acne, Clinical Dermatology Review 2017", href: "https://doaj.org/article/f6fc0f92e96c47b5bdebc70003cc55fa" }] },
    { stat: { v: "Duża cząsteczka", l: "kwas migdałowy wnika powoli, więc mniej podrażnia" }, q: "Dlaczego jest łagodny?", a: ["Cząsteczka kwasu migdałowego jest dużo większa niż kwasu glikolowego. Wnika w skórę powoli, dlatego rzadziej podrażnia i sprawdza się przy skórze wrażliwej."], src: [{ label: "Mandelic acid in acne skin care, Dermatology Review 2016", href: "https://termedia.pl/Evaluation-of-the-efficacy-and-tolerability-of-mandelic-acid-containing-cosmetic-formulations-for-acne-skin-care,56,25608,1,1.html" }] },
    { stat: { v: "Tak samo skuteczny", l: "jak peeling salicylowy, ale lepiej tolerowany" }, q: "Czy łagodny znaczy słabszy?", a: ["W badaniu na 50 osobach peeling migdałowy był tak samo skuteczny jak salicylowy przy łagodnym i umiarkowanym trądziku, a lepiej tolerowany."], src: [{ label: "45% mandelic vs 30% salicylic acid peels, J Cosmet Dermatol 2020", href: "https://pubmed.ncbi.nlm.nih.gov/31553119/" }] },
  ] },
  related: [PEEL_REL.azel, PEEL_REL.mangop, PEEL_REL.dynia],
  who: PEEL_WHO,
  faq: [
    { q: "Czym jest peeling Hibiscus Mandelic?", a: "Łagodnym peelingiem DermaQuest z kwasem migdałowym i hibiskusem, który wygładza i rozświetla skórę." },
    { q: "Dla kogo jest ten peeling?", a: "Dla cery wrażliwej i naczyniowej oraz dla osób, które chcą delikatnie odmłodzić skórę bez mocnego złuszczania." },
    { q: "Czym różni się od mocniejszych peelingów?", a: "Duże cząsteczki kwasu migdałowego wnikają powoli, co zmniejsza ryzyko podrażnień." },
    { q: "Czy skóra się łuszczy?", a: "Zwykle nie intensywnie. Może pojawić się lekkie zaczerwienienie i suchość." },
    { q: "Ile zabiegów potrzebuję?", a: "Liczbę ustalamy na konsultacji." },
    { q: "Czy nadaje się dla cery naczyniowej?", a: "Tak. To jeden z łagodniejszych peelingów w naszym salonie, dlatego często wybieramy go przy cerze naczyniowej i wrażliwej." },
    { q: "Jak długo utrzymuje się efekt?", a: "Kilka tygodni po zabiegu, dłużej po serii. Filtr SPF i pielęgnacja w domu pomagają go utrzymać." },
  ],
};

export const RETINOL: Treatment = {
  slug: "retinol-stem-cell", cat: "Pielęgnacja i peelingi", catHref: "/kosmetologia-pielegnacyjna",
  name: "Retinol", nameEm: "Stem Cell Frax",
  promise: "Intensywny peeling odmładzający DermaQuest z retinolem i roślinnymi komórkami macierzystymi. Spłyca zmarszczki, poprawia napięcie i wyrównuje koloryt.",
  video: { title: "Retinol Stem Cell", poster: "/media/zabiegi/retin/film.jpg", dur: "0:47" },
  facts: [{ k: "Łuszczenie", v: "kilka dni" }, { k: "Pora roku", v: "jesień i zima" }, { k: "Partie", v: "twarz i ciało" }, { k: "Cena", v: "od 370 zł" }],
  problemsLead: "Retinol to jeden z najlepiej zbadanych składników na starzenie się skóry.",
  problems: [
    { name: "Zmarszczki", img: "/media/zabiegi/retin/p-zmarszczki.jpg", txt: "Linie na czole, wokół oczu i ust." },
    { name: "Utrata jędrności", img: "/media/zabiegi/retin/p-jedrnosc.jpg", txt: "Skóra traci napięcie i gęstość." },
    { name: "Nierówny koloryt", img: "/media/zabiegi/retin/p-koloryt.jpg", txt: "Przebarwienia, szorstkość i widoczne pory." },
    { name: "Fotostarzenie", img: "/media/zabiegi/retin/p-fotostarzenie.jpg", txt: "Ślady słońca: plamy, zmarszczki i szorstka skóra." },
  ],
  ba: [
    { img: "/media/zabiegi/retin/ba-twarz.jpg", title: "Skóra twarzy" },
    { img: "/media/zabiegi/fotoodmladzanie/ba-koloryt.jpg", title: "Koloryt i przebarwienia" },
    { img: "/media/zabiegi/retinol/ba-twarz-cala.jpg", title: "Przebarwienia na twarzy" },
    { img: "/media/zabiegi/dermapen/ba-koloryt.jpg", title: "Zmarszczki przy oku", tb: true },
  ],
  how: { art: "acid", variant: "retin", intro: "Kosmetolog nakłada peeling z retinolem i komórkami macierzystymi. Moc dobiera do skóry.", lead: "Retinol przyspiesza odnowę komórek i pobudza produkcję kolagenu. Przez kilka dni skóra się złuszcza, a potem jest gładsza, jędrniejsza i ma bardziej jednolity koloryt.", points: ["Retinol i komórki macierzyste", "Łuszczenie przez kilka dni", "Twarz, dekolt, plecy, brzuch, pośladki"] },
  visit: [
    { k: "Etap 1", title: "Peeling", txt: "Na oczyszczoną skórę kosmetolog nakłada peeling z retinolem.", img: "/media/zabiegi/retin/v-peeling.jpg" },
    { k: "Etap 2", title: "Maska", txt: "Maska wycisza skórę i wspiera działanie peelingu.", img: "/media/zabiegi/retin/v-maska.jpg" },
    { k: "Etap 3", title: "Światło LED", txt: "Na koniec lampa LED. Przez kilka kolejnych dni skóra się łuszczy.", img: "/media/zabiegi/retin/v-led.jpg" },
  ],
  series: { swatch: "lines", note: "Najlepsze efekty daje seria dobrana na konsultacji. Zalecamy jesień i zimę.", title: "Efekt buduje seria",
    steps: [{ k: "Pierwszy zabieg", when: "start", txt: "Kilka dni łuszczenia, potem gładsza skóra.", lvl: 1 }, { k: "Kolejne zabiegi", when: "po zagojeniu", txt: "Zmarszczki płytsze, koloryt równiejszy.", lvl: .55 }, { k: "Koniec serii", when: "po planie", txt: "Jędrna, odnowiona skóra.", lvl: .2 }],
    packs: [["Sezon", "jesień i zima"]] },
  device: DQ_DEVICE("Intensywny peeling marki DermaQuest z retinolem (witaminą A), roślinnymi komórkami macierzystymi i antyoksydantami.", ["Retinol", "Komórki macierzyste", "Antyoksydanty"], "/media/zabiegi/retin/sprzet.jpg"),
  safety: { no: [...PEEL_NO, "Leczenie retinoidami doustnymi"], prep: ["Tydzień przed zabiegiem odstaw retinoidy i kwasy", "Nie zdrapuj łuszczącej się skóry", "Nawilżaj skórę i codziennie stosuj filtr SPF", "Unikaj słońca przez kilka tygodni"] },
  price: { from: "od 370 zł", note: "Cena zależy od partii. Serię dobieramy na konsultacji.", list: [["Twarz", "370 zł"], ["Twarz + szyja", "400 zł"], ["Twarz, szyja i dekolt", "450 zł"]],
    packs: { options: [
      { label: "Twarz i dekolt", rows: [{ label: "Twarz", price: "370 zł" }, { label: "Twarz + szyja", price: "400 zł" }, { label: "Twarz, szyja i dekolt", price: "450 zł" }] },
      { label: "Ciało", rows: [{ label: "Plecy", price: "600 zł" }, { label: "Brzuch", price: "500 zł" }, { label: "Pośladki", price: "600 zł" }] },
    ] } },
  knowledge: { lead: "Fakty z badań nad retinolem.", list: [
    { stat: { v: "24 tygodnie", l: "retinolu wyraźnie spłyciły drobne zmarszczki w badaniu z placebo" }, q: "Czy retinol naprawdę działa na zmarszczki?", a: ["W randomizowanym badaniu z placebo retinol wyraźnie spłycił drobne zmarszczki i zwiększył w skórze ilość prokolagenu."], src: [{ label: "Improvement of naturally aged skin with retinol, Arch Dermatol 2007", href: "https://pubmed.ncbi.nlm.nih.gov/17515510/" }] },
    { stat: { v: "50% vs 24%", l: "osób z poprawą drobnych zmarszczek po retinolu i placebo" }, q: "A na skórę zniszczoną słońcem?", a: ["W badaniu na twarzy retinol dwa razy częściej niż placebo poprawiał drobne zmarszczki u kobiet ze skórą zniszczoną słońcem."], src: [{ label: "Topical retinol for photoaged facial skin, J Dermatolog Treat 2009", href: "https://pubmed.ncbi.nlm.nih.gov/20078381/" }] },
  ] },
  related: [PEEL_REL.mangol, PEEL_REL.jess, PEEL_REL.prx],
  who: PEEL_WHO,
  faq: [
    { q: "Czym jest ten peeling?", a: "Intensywnym peelingiem odmładzającym DermaQuest, który łączy retinol z roślinnymi komórkami macierzystymi." },
    { q: "Na jakie problemy pomaga?", a: "Na zmarszczki, utratę jędrności, nierówną strukturę i koloryt oraz oznaki starzenia i fotostarzenia." },
    { q: "Czy skóra się łuszczy?", a: "Tak, zwykle przez kilka dni. To naturalny etap odnowy." },
    { q: "Czy można go robić latem?", a: "Zalecamy jesień i zimę oraz codzienną ochronę przeciwsłoneczną. Decyzję podejmuje kosmetolog." },
    { q: "Ile zabiegów potrzebuję?", a: "Najlepiej działa seria dobrana na konsultacji." },
    { q: "Czy mogę go zrobić, jeśli używam retinolu w domu?", a: "Tak, ale tydzień przed zabiegiem odstaw retinol i kwasy. Do pielęgnacji domowej wracasz, gdy skóra przestanie się łuszczyć." },
    { q: "Jak długo utrzymuje się efekt?", a: "Kilka miesięcy po serii. Retinol w pielęgnacji domowej i filtr SPF pomagają go utrzymać." },
  ],
};

export const PCASKIN: Treatment = {
  slug: "pca-skin", cat: "Pielęgnacja i peelingi", catHref: "/kosmetologia-pielegnacyjna",
  name: "Peelingi", nameEm: "PCA Skin",
  promise: "Profesjonalne peelingi PCA Skin dobierane do skóry. Łączą kwasy migdałowy, mlekowy, salicylowy i TCA ze składnikami łagodzącymi.",
  video: { title: "PCA Skin", poster: "/media/zabiegi/pca/film.jpg", dur: "0:30" },
  facts: [{ k: "Dobór", v: "do problemu skóry" }, { k: "Łuszczenie", v: "delikatne, krótkie" }, { k: "Pakiety", v: "4 i 5 zabiegów" }, { k: "Cena", v: "od 370 zł" }],
  problemsLead: "PCA Skin to cała rodzina peelingów. Rodzaj i moc dobieramy do problemu, który chcesz rozwiązać.",
  problems: [
    { name: "Trądzik", img: "/media/zabiegi/pca/p-tradzik.jpg", txt: "Zmiany zapalne, zaskórniki i nowe wypryski." },
    { name: "Przebarwienia", img: "/media/zabiegi/pca/p-przebarwienia.jpg", txt: "Plamy po słońcu i ślady po trądziku." },
    { name: "Rozszerzone pory", img: "/media/zabiegi/pca/p-pory.jpg", txt: "Widoczne pory, także przy cerze różowatej i naczyniowej." },
    { name: "Blizny", img: "/media/zabiegi/pca/p-blizny.jpg", txt: "Płytkie ślady po trądziku i pierwsze oznaki starzenia." },
  ],
  ba: [
    { img: "/media/zabiegi/pca/ba-tradzik.jpg", title: "Cera trądzikowa", tb: true },
    { img: "/media/zabiegi/tradzik/ba-krosty.jpg", title: "Krosty na policzku", tb: true },
    { img: "/media/zabiegi/biore/ba-slady.jpg", title: "Ślady po trądziku" },
    { img: "/media/zabiegi/azel/ba-skora.jpg", title: "Koloryt twarzy" },
  ],
  how: { art: "acid", variant: "pca", intro: "Kosmetolog nakłada preparat warstwami, kontrolując reakcję skóry. Rodzaj peelingu i moc dobiera na konsultacji.", lead: "Kwasy migdałowy, mlekowy, salicylowy i TCA złuszczają naskórek, oczyszczają pory i pobudzają odnowę skóry. Składniki łagodzące ograniczają podrażnienie.", points: ["Peeling dobrany do problemu", "Delikatne, krótkie złuszczanie", "Wiele peelingów także latem"] },
  visit: [
    { k: "Przed", title: "Konsultacja", txt: "Analizujemy skórę i wybieramy peeling PCA Skin.", img: "/media/zabiegi/pca/v-konsultacja.jpg" },
    { k: "Etap 1", title: "Warstwy peelingu", txt: "Kosmetolog nakłada kolejne warstwy, obserwując reakcję skóry.", img: "/media/zabiegi/pca/v-peeling.jpg" },
    { k: "Etap 2", title: "Po zabiegu", txt: "Skóra może być lekko zaczerwieniona i przez kilka dni bardziej sucha.", img: "/media/zabiegi/pca/v-po.jpg" },
  ],
  series: { swatch: "tone", note: "Efekt widać po jednym zabiegu, a najlepsze rezultaty daje seria. Za 4 zabiegi płacisz 10% mniej, za 5 zabiegów 15% mniej.", title: "Efekt buduje seria",
    steps: [{ k: "Pierwszy zabieg", when: "start", txt: "Skóra gładsza i czystsza.", lvl: 1 }, { k: "Kolejne zabiegi", when: "co kilka tygodni", txt: "Mniej zmian, przebarwienia jaśnieją.", lvl: .55 }, { k: "Koniec serii", when: "po pakiecie", txt: "Wyrównana, spokojna cera.", lvl: .2 }],
    packs: [["Pakiet 4", "−10%"], ["Pakiet 5", "−15%"]] },
  device: { name: "PCA Skin", img: "/media/zabiegi/pca/sprzet.jpg", txt: "Amerykańska marka profesjonalnych peelingów. Formuły łączą kilka kwasów ze składnikami łagodzącymi, dlatego działają skutecznie i dobrze się goją.", chips: ["Migdałowy i mlekowy", "Salicylowy i TCA", "Składniki łagodzące"] },
  safety: { no: [...PEEL_NO.slice(0, 4), "Uczulenie na kwas salicylowy (aspirynę)"], prep: ["Tydzień przed zabiegiem odstaw retinoidy i kwasy", "Dwa tygodnie przed zabiegiem nie opalaj się", "Przez kilka dni po zabiegu nawilżaj skórę i nie zdrapuj suchych skórek", "Codziennie stosuj filtr SPF"] },
  price: { from: "od 370 zł", note: "Cena zależy od peelingu i partii. Za 4 zabiegi płacisz 10% mniej, za 5 zabiegów 15% mniej.",
    list: [["Twarz", "370 zł"], ["Twarz + szyja", "400 zł"], ["Twarz, szyja i dekolt", "450 zł"]] },
  knowledge: { lead: "Fakty o peelingach przy trądziku.", list: [
    { stat: { v: "73%", l: "mniej zmian zapalnych po 6 peelingach salicylowych" }, q: "Ile daje seria peelingów przy trądziku?", a: ["W randomizowanym badaniu 6 peelingów z 20% kwasem salicylowym co 15 dni zmniejszyło liczbę zmian zapalnych średnio o 73%, a z 30% kwasem migdałowym o 65%. Oba kwasy znajdziesz w formułach PCA Skin."], src: [{ label: "Salicylic vs mandelic acid peel in acne, Clinical Dermatology Review 2017", href: "https://doaj.org/article/f6fc0f92e96c47b5bdebc70003cc55fa" }] },
    { stat: { v: "Podobna skuteczność", l: "popularnych peelingów przy łagodnym i umiarkowanym trądziku" }, q: "Który kwas jest najlepszy?", a: ["Przegląd badań pokazuje, że popularne peelingi działają na trądzik podobnie skutecznie i są dobrze tolerowane. Dlatego dobieramy je do skóry, a nie odwrotnie."], src: [{ label: "Chemical peels for acne vulgaris: systematic review, BMJ Open 2018", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5931279/" }] },
    { stat: { v: "Mniej podrażnień", l: "gdy kwas salicylowy łączy się z migdałowym" }, q: "Po co łączyć kwasy?", a: ["Różne kwasy działają inaczej: salicylowy oczyszcza pory, migdałowy łagodnie złuszcza. W badaniu peeling salicylowo-migdałowy działał na aktywny trądzik i przebarwienia lepiej niż glikolowy i dawał mniej skutków ubocznych."], src: [{ label: "Glycolic vs salicylic-mandelic acid peels, Dermatol Surg 2009", href: "https://pubmed.ncbi.nlm.nih.gov/19076192/" }] },
  ] },
  related: [PEEL_REL.azel, PEEL_REL.jess, PEEL_REL.biore],
  who: PEEL_WHO,
  faq: [
    { q: "Czym jest peeling PCA Skin?", a: "Profesjonalnym peelingiem chemicznym marki PCA Skin, z formułą dobraną do skóry." },
    { q: "Na co pomaga?", a: "Na trądzik, cerę różowatą i naczyniową, przebarwienia, rozszerzone pory, blizny i oznaki starzenia." },
    { q: "Czy skóra się łuszczy?", a: "Zwykle delikatnie i krótko. Może być przez chwilę zaczerwieniona i sucha." },
    { q: "Czy można go robić latem?", a: "Wiele peelingów PCA Skin tak, z ochroną przeciwsłoneczną i bez opalenizny. Decyduje kosmetolog." },
    { q: "Ile zabiegów potrzebuję?", a: "Efekt widać po jednym, ale najlepsze wyniki daje seria. Za 4 zabiegi płacisz 10% mniej, za 5 zabiegów 15% mniej." },
    { q: "Który peeling PCA Skin jest dla mnie?", a: "Wybieramy go na konsultacji, po ocenie skóry. Inny dobieramy przy trądziku, inny przy przebarwieniach, a jeszcze inny przy cerze naczyniowej." },
    { q: "Jak długo utrzymuje się efekt?", a: "Kilka miesięcy po serii, zależnie od problemu. Trądzik i przebarwienia wymagają też pielęgnacji w domu." },
  ],
};

export const FERULIC: Treatment = {
  slug: "ferulic-xpress", cat: "Pielęgnacja i peelingi", catHref: "/kosmetologia-pielegnacyjna",
  name: "Ferulic", nameEm: "Xpress",
  promise: "Szybki, antyoksydacyjny peeling z kwasem ferulowym. Neutralizuje wolne rodniki, rozświetla skórę, wyrównuje koloryt i spłyca drobne zmarszczki.",
  video: { title: "Ferulic Xpress", poster: "/media/zabiegi/feru/film.jpg", dur: "0:27" },
  facts: [{ k: "Czas", v: "szybki zabieg" }, { k: "Rekonwalescencja", v: "bez przerwy" }, { k: "Pora roku", v: "cały rok" }, { k: "Cena", v: "od 370 zł" }],
  problemsLead: "Ferulic Xpress to zabieg na blask, który można zrobić nawet przed ważnym wyjściem.",
  problems: [
    { name: "Szara cera", img: "/media/zabiegi/feru/p-cera.jpg", txt: "Zmęczona, matowa skóra bez blasku." },
    { name: "Nierówny koloryt", img: "/media/zabiegi/feru/p-koloryt.jpg", txt: "Drobne przebarwienia i szary odcień skóry." },
    { name: "Drobne zmarszczki", img: "/media/zabiegi/feru/p-zmarszczki.jpg", txt: "Pierwsze linie i utrata gładkości." },
    { name: "Fotostarzenie", img: "/media/zabiegi/feru/p-fotostarzenie.jpg", txt: "Skóra zniszczona słońcem i zanieczyszczeniami." },
  ],
  ba: [],
  how: { art: "acid", variant: "feru", intro: "Kosmetolog nakłada peeling z kwasem ferulowym, fitowym i laktobionowym.", lead: "Kwas ferulowy to silny antyoksydant, który neutralizuje wolne rodniki odpowiedzialne za starzenie się skóry. Kwasy fitowy i laktobionowy delikatnie złuszczają i rozjaśniają.", points: ["Kwas ferulowy, fitowy, laktobionowy", "Bez przerwy w zajęciach", "Także latem, z ochroną SPF"] },
  visit: [
    { k: "Przed", title: "Oczyszczanie", txt: "Oczyszczamy skórę i przygotowujemy ją do peelingu.", img: "/media/zabiegi/feru/v-oczyszczanie.jpg" },
    { k: "Etap 1", title: "Peeling", txt: "Kosmetolog nakłada peeling pędzelkiem.", img: "/media/zabiegi/feru/v-peeling.jpg" },
    { k: "Etap 2", title: "Światło LED", txt: "Na koniec lampa LED. Skóra może być lekko zaczerwieniona.", img: "/media/zabiegi/feru/v-led.jpg" },
  ],
  series: PEEL_SER("tone", "Skóra od razu promienna, bez łuszczenia.", "Koloryt równiejszy, skóra lepiej chroniona.", "Rozświetlona, chroniona skóra."),
  device: { name: "Ferulic Xpress", img: "/media/zabiegi/feru/sprzet.jpg", txt: "Antyoksydacyjny peeling złuszczający. Zabieg jest szybki i delikatny, nadaje się do większości typów skóry.", chips: ["Kwas ferulowy", "Kwas fitowy", "Kwas laktobionowy"] },
  safety: { no: PEEL_NO, prep: ["Kilka dni przed zabiegiem odstaw retinoidy i mocne kwasy", "Przyjdź bez makijażu", "Po zabiegu codziennie stosuj filtr SPF, także latem"] },
  price: { from: "od 370 zł", note: "Cena zależy od partii.", list: [["Twarz", "370 zł"], ["Twarz + szyja", "400 zł"], ["Twarz, szyja i dekolt", "450 zł"]] },
  knowledge: { lead: "Fakty o kwasie ferulowym.", list: [
    { stat: { v: "2× silniej", l: "chronił skórę przed UV, gdy dodano kwas ferulowy do witamin C i E" }, q: "Dlaczego kwas ferulowy?", a: ["Kwas ferulowy to silny roślinny antyoksydant. Dodany do witamin C i E stabilizował je i podwoił ochronę skóry przed promieniowaniem UV."], src: [{ label: "Ferulic acid stabilizes vitamins C and E, J Invest Dermatol 2005", href: "https://pubmed.ncbi.nlm.nih.gov/16185284/" }] },
    { stat: { v: "Ochrona", l: "przed uszkodzeniami UV potwierdzona na skórze ludzi" }, q: "Czy to działa u ludzi?", a: ["W badaniu na skórze ludzi połączenie witamin C, E i kwasu ferulowego wyraźnie chroniło przed uszkodzeniami wywołanymi przez UV."], src: [{ label: "Vitamins C and E with ferulic acid protect human skin, J Am Acad Dermatol 2008", href: "https://pubmed.ncbi.nlm.nih.gov/18603326/" }] },
  ] },
  related: [PEEL_REL.mangop, PEEL_REL.prx, PEEL_REL.mangol],
  who: PEEL_WHO,
  faq: [
    { q: "Czym jest Ferulic Xpress?", a: "Antyoksydacyjnym peelingiem złuszczającym z kwasem ferulowym." },
    { q: "Na jakie problemy pomaga?", a: "Na szarą, zmęczoną cerę, nierówny koloryt, pierwsze oznaki starzenia i fotostarzenia." },
    { q: "Kiedy widać efekt?", a: "Rozświetlenie widać już po pierwszym zabiegu. Seria utrwala efekt." },
    { q: "Czy wymaga rekonwalescencji?", a: "Nie. Skóra może być lekko zaczerwieniona." },
    { q: "Czy można go robić latem?", a: "Tak, z ochroną przeciwsłoneczną." },
    { q: "Czy mogę go zrobić przed ważnym wyjściem?", a: "Tak. To szybki zabieg bez łuszczenia, po którym skóra jest od razu rozświetlona. Może być przez chwilę lekko zaczerwieniona." },
    { q: "Jak długo utrzymuje się efekt?", a: "Kilka tygodni po zabiegu. Seria i filtr SPF pomagają go utrzymać." },
  ],
};

/* ── Kosmetologia pielęgnacyjna — treść ze starych podstron …/kosmetologia-pielegnacyjna/… (12.2026).
      Przeciwwskazania i przygotowanie: typowe dla zabiegów pielęgnacyjnych, do potwierdzenia przez salon. ── */
const KP = "/kosmetologia-pielegnacyjna";
const CARE_CAT = { cat: "Pielęgnacja i peelingi", catHref: KP };
const CARE_WHO = { name: "Zespół Privé", role: "Magistrowie kosmetologii", img: "/media/team/julia.jpg" };
const CARE_NO = ["Ciąża (zapytaj o bezpieczną wersję zabiegu)", "Stany zapalne, opryszczka i rany w miejscu zabiegu", "Świeże oparzenie słoneczne", "Uczulenie na składniki preparatów"];
const CARE_PREP = ["Przyjdź bez makijażu albo zmyjemy go na miejscu", "Kilka dni przed zabiegiem odstaw mocne kwasy i retinoidy", "Po zabiegu stosuj filtr SPF"];
const DEVICE_NO = ["Ciąża", "Rozrusznik serca i metalowe implanty w okolicy zabiegu", "Choroby nowotworowe", "Stany zapalne i rany w miejscu zabiegu", "Świeże wypełniacze w okolicy zabiegu"];
const PACK_NOTE = "Za 4 zabiegi płacisz 10% mniej, za 5 zabiegów 15% mniej.";
const DOT_PRICE = { from: "od 350 zł", note: `Cena zależy od partii. ${PACK_NOTE}`, list: [["Twarz", "350 zł"], ["Twarz + szyja", "380 zł"], ["Twarz, szyja i dekolt", "450 zł"]] as [string, string][] };
const CLEAN_PRICE = (n: string) => ({ from: "od 220 zł", note: `W cenie ${n}, sonoforeza z ampułką i maska. Cena zależy od partii.`, list: [["Twarz", "220 zł"], ["Twarz, szyja i dekolt", "250 zł"]] as [string, string][] });
const SER = (swatch: Treatment["series"]["swatch"], a: string, b: string, c: string, packs: [string, string][] = [["Seria", "dobrana na konsultacji"]], note = "Efekt widać po pierwszym zabiegu, a seria dobrana na konsultacji go utrwala."): Treatment["series"] => ({
  swatch, note, title: "Efekt buduje seria",
  steps: [{ k: "Pierwszy zabieg", when: "start", txt: a, lvl: 1 }, { k: "Kolejne zabiegi", when: "w trakcie serii", txt: b, lvl: .55 }, { k: "Koniec serii", when: "po serii", txt: c, lvl: .2 }],
  packs,
});
const PACKS: [string, string][] = [["Pakiet 4", "−10%"], ["Pakiet 5", "−15%"]];
const M = (d: string, f: string) => `/media/zabiegi/${d}/${f}.jpg`;
const CARE_REL = {
  oxy: { name: "Oxybrazja", for: "Oczyszczenie i dotlenienie", img: M("oxy", "v-oxybrazja"), href: `${KP}/oxybrazja` },
  kaw: { name: "Peeling kawitacyjny", for: "Oczyszczenie ultradźwiękami", img: M("kaw", "v-kawitacja"), href: `${KP}/peeling-kawitacyjny` },
  manual: { name: "Oczyszczanie manualne", for: "Zaskórniki i rozszerzone pory", img: M("manual", "v-oczyszczanie"), href: `${KP}/oczyszczanie-manualne` },
  mikro: { name: "Mikrodermabrazja", for: "Gładkość i blask", img: M("mikro", "v-mikrodermabrazja"), href: `${KP}/mikrodermabrazja` },
  kobido: { name: "Masaż Kobido", for: "Lifting bez igieł", img: M("kobido", "v-masaz"), href: `${KP}/masaz-kobido` },
  masaz: { name: "Masaż twarzy", for: "Relaks i napięcie skóry", img: M("masaz", "v-masaz"), href: `${KP}/masaz-twarzy` },
  nmf: { name: "Dottore NMF Xpress", for: "Odwodniona skóra", img: M("nmf", "v-preparat"), href: `${KP}/dottore-nmf-xpress` },
  ross: { name: "Dottore Rossatore Xpress", for: "Cera naczyniowa i rumień", img: M("ross", "v-preparat"), href: `${KP}/dottore-rossatore-xpress` },
  led: { name: "Terapia światłem LED", for: "Trądzik, regeneracja, koloryt", img: M("led", "v-czerwone"), href: `${KP}/terapia-swiatlem-led` },
  trio: { name: "Oxygenating Trio PCA", for: "Szara, zmęczona cera", img: M("trio", "v-tlen"), href: `${KP}/oxygenating-trio-pca` },
  storz: { name: "Storz Medical na twarz", for: "Jędrność i owal", img: M("storzf", "v-glowica"), href: `${KP}/storz-medical-twarz` },
  geneo: { name: "Geneo", for: "Blask i nawilżenie", img: M("geneo", "v-zluszczanie"), href: `${KP}/geneo` },
  elift: { name: "Endermolift LPG", for: "Owal i jędrność", img: M("elift", "v-zabieg"), href: `${KP}/endermolift` },
  neo: { name: "NeoLift Fusion Therapy", for: "Lifting bez igieł", img: M("neolift", "v-zabieg"), href: `${KP}/neolift` },
  dermo: { name: "Analiza skóry Dermo Detector", for: "Plan pielęgnacji", img: M("dermo", "v-zdjecia"), href: `${KP}/analiza-skory` },
};
const FAQ_EFFECT = (a: string) => ({ q: "Jak długo utrzymuje się efekt?", a });

export const OXYBRAZJA: Treatment = {
  slug: "oxybrazja", ...CARE_CAT, name: "Oxybrazja", nameEm: "twarzy",
  promise: "Oczyszczanie strumieniem soli fizjologicznej i tlenu. Usuwa martwy naskórek i zanieczyszczenia z porów, dotlenia i nawilża skórę. Bez bólu i bez przerwy w zajęciach.",
  video: { title: "Oxybrazja", poster: M("oxy", "film"), dur: "0:42" },
  facts: [{ k: "Odczucia", v: "chłodna mgiełka" }, { k: "Rekonwalescencja", v: "bez przerwy" }, { k: "Dla kogo", v: "każdy typ cery" }, { k: "Cena", v: "od 220 zł" }],
  problemsLead: "Oxybrazja jest delikatna, więc sprawdza się także przy cerze wrażliwej, naczyniowej i trądzikowej.",
  problems: [
    { name: "Szara cera", img: M("oxy", "p-szara"), txt: "Skóra bez blasku, zmęczona i matowa." },
    { name: "Rozszerzone pory", img: M("oxy", "p-pory"), txt: "Pory zatkane sebum i zanieczyszczeniami." },
    { name: "Nierówny koloryt", img: M("oxy", "p-koloryt"), txt: "Szary odcień i ciemniejsze miejsca." },
    { name: "Cera tłusta i mieszana", img: M("oxy", "p-tlusta"), txt: "Nadmiar sebum i świecenie." },
  ],
  ba: [
    { img: M("oxy", "ba-broda"), title: "Broda i okolice ust", tb: true },
    { img: "/media/zabiegi/geneo/ba-nos.jpg", title: "Nos i policzki", tb: true },
    { img: "/media/zabiegi/geneo/ba-czolo.jpg", title: "Czoło i oczy", tb: true },
    { img: "/media/zabiegi/mangop/ba-koloryt.jpg", title: "Blask skóry" },
    { img: "/media/zabiegi/manual/ba-nos.jpg", title: "Nos i czoło" },
    { img: "/media/zabiegi/nmf/ba-twarz.jpg", title: "Cała twarz" },
  ],
  how: { art: "care", variant: "oxy", intro: "Kosmetolog prowadzi po twarzy głowicę, z której pod ciśnieniem tlenu wydobywa się mgiełka soli fizjologicznej.", lead: "Strumień złuszcza martwy naskórek i wypłukuje brud z porów, a tlen dotlenia skórę. Oczyszczona skóra lepiej przyjmuje ampułkę, którą wprowadzamy sonoforezą.", points: ["Bez bólu i bez łuszczenia", "Także cera naczyniowa i trądzikowa", "W cenie sonoforeza, ampułka i maska"] },
  visit: [
    { k: "Przed", title: "Oczyszczenie", txt: "Demakijaż i przygotowanie skóry do zabiegu.", img: M("oxy", "v-oczyszczanie") },
    { k: "Etap 1", title: "Oxybrazja", txt: "Głowica z mgiełką soli i tlenu złuszcza naskórek i oczyszcza pory.", img: M("oxy", "v-oxybrazja") },
    { k: "Etap 2", title: "Ampułka i maska", txt: "Sonoforeza wprowadza ampułkę, a maska koi skórę. Od razu wracasz do zajęć.", img: M("oxy", "v-maska") },
  ],
  series: SER("tone", "Skóra od razu czysta i świeża.", "Pory mniej widoczne, koloryt równiejszy.", "Gładka, promienna cera."),
  device: { name: "Oxybrazja", img: M("oxy", "sprzet"), txt: "Urządzenie łączy strumień soli fizjologicznej z tlenem pod ciśnieniem. Po oczyszczeniu wprowadzamy ampułkę ultradźwiękami (sonoforeza).", chips: ["Sól fizjologiczna", "Tlen", "Sonoforeza"] },
  safety: { no: CARE_NO, prep: CARE_PREP },
  price: CLEAN_PRICE("oxybrazja"),
  knowledge: { lead: "Fakty o oczyszczaniu strumieniem i wprowadzaniu składników.", list: [
    { stat: { v: "6 zabiegów", l: "co 7–10 dni pogrubiło naskórek i skórę właściwą" }, q: "Czy takie oczyszczanie działa głębiej?", a: ["W badaniu z grupą kontrolną seria zabiegów, które łączą złuszczanie strumieniem z podaniem serum, pogrubiła naskórek i skórę właściwą oraz zwiększyła liczbę fibroblastów."], src: [{ label: "Hydradermabrasion, J Cosmet Dermatol 2009", href: "https://pubmed.ncbi.nlm.nih.gov/19146604/" }] },
    { stat: { v: "Sonoforeza", l: "ultradźwięki zwiększają przenikanie składników przez skórę" }, q: "Po co ultradźwięki na koniec?", a: ["Ultradźwięki chwilowo zwiększają przepuszczalność naskórka, więc składniki ampułki docierają głębiej niż po samym nałożeniu."], src: [{ label: "Ultrasound-mediated transdermal delivery, review 2012", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3436072/" }] },
  ] },
  related: [CARE_REL.kaw, CARE_REL.manual, CARE_REL.geneo],
  who: CARE_WHO,
  faq: [
    { q: "Czym jest oxybrazja?", a: "Zabiegiem złuszczająco-dotleniającym, w którym skórę oczyszcza mgiełka soli fizjologicznej podawana pod ciśnieniem tlenu." },
    { q: "Czy nadaje się do cery wrażliwej?", a: "Tak. Jest delikatna i bezbolesna, odpowiednia także dla cery naczyniowej i trądzikowej." },
    { q: "Na jakie problemy pomaga?", a: "Na szarą, zanieczyszczoną cerę, rozszerzone pory, nierówny koloryt i brak blasku." },
    { q: "Czy wymaga rekonwalescencji?", a: "Nie. Po zabiegu od razu wracasz do codziennych zajęć." },
    { q: "Ile zabiegów potrzebuję?", a: "Efekt widać po jednym zabiegu. Serię i odstępy ustalamy na konsultacji." },
    FAQ_EFFECT("Świeżość i blask utrzymują się kilka tygodni. Regularne zabiegi i pielęgnacja w domu utrwalają efekt."),
  ],
};

export const KAWITACJA: Treatment = {
  slug: "peeling-kawitacyjny", ...CARE_CAT, name: "Peeling", nameEm: "kawitacyjny",
  promise: "Oczyszczanie skóry ultradźwiękami. Mikropęcherzyki usuwają martwy naskórek, sebum i zanieczyszczenia z porów. Delikatny i bezbolesny zabieg.",
  video: { title: "Peeling kawitacyjny", poster: M("kaw", "film"), dur: "0:52" },
  facts: [{ k: "Odczucia", v: "lekkie wibracje" }, { k: "Rekonwalescencja", v: "bez przerwy" }, { k: "Efekt", v: "od pierwszego zabiegu" }, { k: "Cena", v: "od 220 zł" }],
  problemsLead: "Peeling kawitacyjny jest łagodny, dlatego dobrze znosi go także skóra wrażliwa i naczyniowa.",
  problems: [
    { name: "Rozszerzone pory", img: M("kaw", "p-pory"), txt: "Pory zatkane sebum, najczęściej na nosie i brodzie." },
    { name: "Szara cera", img: M("kaw", "p-szara"), txt: "Matowa skóra, na której zbiera się martwy naskórek." },
    { name: "Cera tłusta i mieszana", img: M("kaw", "p-tlusta"), txt: "Nadmiar sebum, świecenie i zaskórniki w strefie T." },
    { name: "Cera wrażliwa", img: M("kaw", "p-wrazliwa"), txt: "Skóra, która źle znosi mocne peelingi i tarcie." },
  ],
  ba: [
    { img: "/media/zabiegi/mangop/ba-koloryt.jpg", title: "Blask skóry" },
    { img: "/media/zabiegi/manual/ba-nos.jpg", title: "Nos i policzki" },
    { img: "/media/zabiegi/mangop/ba-policzek.jpg", title: "Policzek", tb: true },
    { img: "/media/zabiegi/manual/ba-twarz.jpg", title: "Cała twarz" },
    { img: "/media/zabiegi/oxy/ba-broda.jpg", title: "Broda i okolice ust", tb: true },
    { img: "/media/zabiegi/geneo/ba-nos.jpg", title: "Nos i okolice oczu", tb: true },
  ],
  how: { art: "care", variant: "kaw", intro: "Kosmetolog prowadzi po zwilżonej skórze płaską łopatkę, która drga z częstotliwością ultradźwięków.", lead: "Drgania tworzą w wodzie mikropęcherzyki, które pękają przy skórze. Odrywają martwy naskórek i wypychają sebum z porów, bez tarcia i bez podrażnień.", points: ["Bez bólu i zaczerwienienia", "Także cera wrażliwa i naczyniowa", "W cenie sonoforeza, ampułka i maska"] },
  visit: [
    { k: "Przed", title: "Oczyszczenie", txt: "Demakijaż i zwilżenie skóry.", img: M("kaw", "v-oczyszczanie") },
    { k: "Etap 1", title: "Peeling ultradźwiękowy", txt: "Łopatka kawitacyjna oczyszcza skórę i pory.", img: M("kaw", "v-kawitacja") },
    { k: "Etap 2", title: "Ampułka i maska", txt: "Sonoforeza wprowadza ampułkę, maska koi skórę.", img: M("kaw", "v-maska") },
  ],
  series: SER("tone", "Skóra czystsza i gładsza.", "Pory mniej widoczne.", "Oczyszczona, rozświetlona cera."),
  device: { name: "Peeling kawitacyjny", img: M("kaw", "sprzet"), txt: "Urządzenie z płaską głowicą, która emituje ultradźwięki. Ta sama głowica po oczyszczeniu wprowadza ampułkę w skórę.", chips: ["Ultradźwięki", "Mikropęcherzyki", "Sonoforeza"] },
  safety: { no: [...CARE_NO, "Rozrusznik serca"], prep: CARE_PREP },
  price: CLEAN_PRICE("peeling kawitacyjny"),
  knowledge: { lead: "Fakty o ultradźwiękach i oczyszczaniu porów.", list: [
    { stat: { v: "do 1000×", l: "silniej ultradźwięki niskiej częstotliwości otwierają skórę na składniki niż ultradźwięki terapeutyczne" }, q: "Dlaczego właśnie ultradźwięki?", a: ["W badaniu laboratoryjnym ultradźwięki o częstotliwości 20 kHz zwiększały przenikanie substancji przez skórę nawet 1000 razy bardziej niż ultradźwięki terapeutyczne, bez trwałego naruszenia bariery. Dlatego po oczyszczeniu ampułka wnika lepiej."], src: [{ label: "Low-frequency sonophoresis, Pharm Res 1996", href: "https://www.doi.org/10.1023/A:1016096626810" }] },
    { stat: { v: "Zaskórniki", l: "bez oczyszczania mogą przejść w zmiany zapalne" }, q: "Po co regularnie oczyszczać pory?", a: ["Zatkane pory mogą zamienić się w bolesne, zapalne zmiany. Regularne oczyszczanie pomaga temu zapobiegać."], src: [{ label: "Cleveland Clinic: comedonal acne", href: "https://my.clevelandclinic.org/health/diseases/comedonal-acne" }] },
  ] },
  related: [CARE_REL.oxy, CARE_REL.mikro, CARE_REL.manual],
  who: CARE_WHO,
  faq: [
    { q: "Na czym polega peeling kawitacyjny?", a: "Na oczyszczaniu skóry ultradźwiękami. Mikropęcherzyki usuwają martwy naskórek i sebum z porów." },
    { q: "Czy boli?", a: "Nie. Czujesz tylko lekkie wibracje i ciepło." },
    { q: "Czy nadaje się do cery wrażliwej?", a: "Tak, to łagodny zabieg." },
    { q: "Czy wymaga rekonwalescencji?", a: "Nie. Od razu wracasz do codziennych zajęć." },
    { q: "Jak często go robić?", a: "Częstotliwość ustalamy na konsultacji, zależnie od skóry." },
    FAQ_EFFECT("Kilka tygodni. Skóra tłusta szybciej się zanieczyszcza, dlatego warto powtarzać zabieg regularnie."),
  ],
};

export const MANUALNE: Treatment = {
  slug: "oczyszczanie-manualne", ...CARE_CAT, name: "Oczyszczanie", nameEm: "manualne",
  promise: "Dokładne, ręczne oczyszczanie twarzy z zaskórników i zanieczyszczeń. Skóra zostaje zmiękczona, oczyszczona, a na koniec ukojona preparatami PCA Skin.",
  video: { title: "", poster: M("manual", "film"), dur: "" },
  facts: [{ k: "Odczucia", v: "lekki dyskomfort" }, { k: "Zaczerwienienie", v: "kilka godzin" }, { k: "Dla kogo", v: "cera tłusta i mieszana" }, { k: "Cena", v: "350 zł" }],
  problemsLead: "Ręczne oczyszczanie usuwa zaskórniki, z którymi nie poradzi sobie żaden peeling.",
  problems: [
    { name: "Zaskórniki", img: M("manual", "p-zaskorniki"), txt: "Zaskórniki otwarte i zamknięte na nosie, czole i brodzie." },
    { name: "Rozszerzone pory", img: M("manual", "p-pory"), txt: "Pory zatkane sebum, które nie oczyszczają się same." },
    { name: "Niedoskonałości", img: M("manual", "p-niedoskonalosci"), txt: "Grudki i drobne zmiany, które wracają mimo pielęgnacji." },
    { name: "Matowa cera", img: M("manual", "p-matowa"), txt: "Skóra bez blasku, z nierówną powierzchnią." },
  ],
  ba: [
    { img: M("manual", "ba-nos"), title: "Nos i policzki" }, { img: M("manual", "ba-twarz"), title: "Cała twarz" },
    { img: "/media/zabiegi/geneo/ba-nos.jpg", title: "Nos i okolice oczu", tb: true },
    { img: "/media/zabiegi/geneo/ba-czolo.jpg", title: "Czoło i oczy", tb: true },
    { img: "/media/zabiegi/geneo/ba-twarz.jpg", title: "Twarz" },
    { img: "/media/zabiegi/mangop/ba-koloryt.jpg", title: "Blask skóry" },
  ],
  how: { art: "care", variant: "manual", intro: "Najpierw zmiękczamy naskórek, potem kosmetolog ręcznie usuwa zaskórniki i zanieczyszczenia z porów.", lead: "Zmiękczony naskórek łatwo uwalnia zawartość porów. Po oczyszczeniu nakładamy preparaty PCA Skin, które koją skórę i ograniczają zaczerwienienie.", points: ["Oczyszczanie ręczne, sterylne narzędzia", "Na koniec pielęgnacja PCA Skin", "Zaczerwienienie mija po kilku godzinach"] },
  visit: [
    { k: "Przed", title: "Zmiękczenie", txt: "Oczyszczamy skórę i zmiękczamy naskórek.", img: M("manual", "v-przygotowanie") },
    { k: "Etap 1", title: "Oczyszczanie", txt: "Kosmetolog ręcznie usuwa zaskórniki i zanieczyszczenia.", img: M("manual", "v-oczyszczanie") },
    { k: "Etap 2", title: "Ukojenie", txt: "Preparaty PCA Skin łagodzą i nawilżają skórę.", img: M("manual", "v-maska") },
  ],
  series: SER("tone", "Pory czyste, skóra gładsza.", "Mniej zaskórników i niedoskonałości.", "Czysta, spokojna cera.", [["Seria", "regularne zabiegi"]], "Najlepsze efekty dają regularne zabiegi. Plan ustalamy na konsultacji."),
  device: { name: "PCA Skin", img: M("manual", "sprzet"), txt: "Zabieg opiera się na pracy rąk kosmetologa. Skórę przygotowujemy i kończymy preparatami PCA Skin.", chips: ["Praca ręczna", "Zmiękczenie naskórka", "PCA Skin"] },
  safety: { no: ["Aktywny trądzik ropny i stany zapalne", "Opryszczka", "Leczenie izotretynoiną", "Cera naczyniowa z rumieniem (zapytaj o inny zabieg)"], prep: CARE_PREP },
  price: { from: "350 zł", note: "Oczyszczanie manualne z pielęgnacją PCA Skin.", list: [["Oczyszczanie manualne + PCA Skin", "350 zł"]] },
  knowledge: { lead: "Fakty o usuwaniu zaskórników.", list: [
    { stat: { v: "6 tygodni", l: "usuwania zmian co 2 tygodnie dało lepszy efekt niż doustny antybiotyk" }, q: "Czy oczyszczanie ręczne naprawdę pomaga?", a: ["W randomizowanym badaniu przy trądziku umiarkowanym usuwanie zmian co 2 tygodnie przez 6 tygodni działało lepiej niż doustny antybiotyk."], src: [{ label: "Acne lesion extraction vs oral doxycycline, RCT 2021", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8594536" }] },
    { stat: { v: "Sterylne narzędzia", l: "to warunek bezpiecznego oczyszczania" }, q: "Dlaczego nie wyciskać w domu?", a: ["Zaskórniki usuwa specjalista sterylnymi narzędziami. Nieleczone mogą przejść w zmiany zapalne, a wyciskanie w domu łatwo podrażnia skórę."], src: [{ label: "Cleveland Clinic: comedonal acne", href: "https://my.clevelandclinic.org/health/diseases/comedonal-acne" }] },
  ] },
  related: [CARE_REL.oxy, CARE_REL.kaw, CARE_REL.led],
  who: CARE_WHO,
  faq: [
    { q: "Na czym polega oczyszczanie manualne?", a: "Na ręcznym usunięciu zaskórników po zmiękczeniu naskórka i ukojeniu skóry na koniec." },
    { q: "Dla kogo jest ten zabieg?", a: "Dla cery tłustej, mieszanej i skłonnej do zaskórników i niedoskonałości." },
    { q: "Czy boli?", a: "Możesz czuć lekki dyskomfort przy usuwaniu zaskórników. Zabieg jest dobrze tolerowany." },
    { q: "Czy skóra będzie zaczerwieniona?", a: "Może być lekko zaczerwieniona przez kilka godzin. To naturalna reakcja." },
    { q: "Jak często go robić?", a: "Częstotliwość ustalamy na konsultacji, zwykle co kilka tygodni." },
    FAQ_EFFECT("Kilka tygodni. Pory z czasem znów się zapełniają, dlatego najlepiej działają regularne zabiegi i pielęgnacja w domu."),
  ],
};

export const MIKRODERMABRAZJA: Treatment = {
  slug: "mikrodermabrazja", ...CARE_CAT, name: "Mikrodermabrazja", nameEm: "diamentowa",
  promise: "Mechaniczny peeling głowicą diamentową. Usuwa martwy naskórek, wygładza skórę, spłyca drobne zmarszczki i ślady po trądziku.",
  video: { title: "", poster: M("mikro", "film"), dur: "" },
  facts: [{ k: "Odczucia", v: "lekkie drapanie" }, { k: "Rekonwalescencja", v: "bez przerwy" }, { k: "Efekt", v: "gładkość od razu" }, { k: "Cena", v: "od 220 zł" }],
  problemsLead: "Mikrodermabrazja wygładza strukturę skóry i pobudza ją do odnowy.",
  problems: [
    { name: "Szorstka skóra", img: M("mikro", "p-zmarszczki"), txt: "Nierówna struktura i drobne linie na policzkach i czole." },
    { name: "Rozszerzone pory", img: M("mikro", "p-pory"), txt: "Widoczne pory na nosie i policzkach, także po trądziku." },
    { name: "Szara cera", img: M("mikro", "p-szara"), txt: "Nierówny koloryt i skóra bez blasku." },
    { name: "Ślady po trądziku", img: M("mikro", "p-blizny"), txt: "Płytkie blizny i przebarwienia po wypryskach." },
  ],
  ba: [],
  how: { art: "care", variant: "mikro", intro: "Kosmetolog prowadzi po skórze głowicę z drobnym nasypem diamentowym, która jednocześnie lekko zasysa skórę.", lead: "Głowica ściera martwy naskórek, a podciśnienie usuwa go razem z zanieczyszczeniami. Skóra dostaje sygnał do odnowy i produkcji kolagenu.", points: ["Kontrolowane złuszczanie", "Bez łuszczenia w kolejnych dniach", "W cenie sonoforeza, ampułka i maska"] },
  visit: [
    { k: "Przed", title: "Oczyszczenie", txt: "Demakijaż i przygotowanie skóry.", img: M("mikro", "v-oczyszczanie") },
    { k: "Etap 1", title: "Mikrodermabrazja", txt: "Głowica diamentowa wygładza skórę.", img: M("mikro", "v-mikrodermabrazja") },
    { k: "Etap 2", title: "Ampułka i maska", txt: "Skóra może być lekko zaczerwieniona. Maska ją koi.", img: M("mikro", "v-po") },
  ],
  series: SER("lines", "Skóra gładka i rozświetlona.", "Pory węższe, koloryt równiejszy.", "Gładka, odnowiona skóra."),
  device: { name: "Mikrodermabrazja diamentowa", img: M("mikro", "sprzet"), txt: "Głowice z nasypem diamentowym o różnej ziarnistości. Dobieramy je do grubości i wrażliwości skóry.", chips: ["Głowica diamentowa", "Podciśnienie", "Sonoforeza"] },
  safety: { no: [...CARE_NO, "Aktywny trądzik ropny", "Cera naczyniowa z rumieniem"], prep: CARE_PREP },
  price: CLEAN_PRICE("mikrodermabrazja"),
  knowledge: { lead: "Fakty z badań nad mikrodermabrazją.", list: [
    { stat: { v: "1 zabieg", l: "wystarczył, by w skórze ruszyła odbudowa" }, q: "Czy mikrodermabrazja działa głębiej niż naskórek?", a: ["Badanie na 49 osobach pokazało, że już po jednym zabiegu skóra uruchamia procesy naprawcze, a u części osób rośnie produkcja kolagenu."], src: [{ label: "Microdermabrasion: a molecular analysis, J Am Acad Dermatol 2005", href: "https://pubmed.ncbi.nlm.nih.gov/15692465/" }] },
    { stat: { v: "Ziarnistość", l: "głowicy decyduje o sile działania" }, q: "Dlaczego dobieramy głowicę?", a: ["W badaniu na skórze zniszczonej słońcem przebudowę skóry wywoływała głowica o grubszym nasypie diamentowym, a średnia już nie. Dlatego dobieramy głowicę do skóry i celu."], src: [{ label: "Molecular analysis of aggressive microdermabrasion, Arch Dermatol 2009", href: "https://pubmed.ncbi.nlm.nih.gov/19841398/" }] },
  ] },
  related: [CARE_REL.kaw, CARE_REL.oxy, CARE_REL.geneo],
  who: CARE_WHO,
  faq: [
    { q: "Czym jest mikrodermabrazja?", a: "Mechanicznym peelingiem, w którym głowica diamentowa usuwa martwy naskórek." },
    { q: "Czy boli?", a: "Nie. Zabieg jest dobrze tolerowany, czujesz lekkie drapanie i zasysanie." },
    { q: "Na co pomaga?", a: "Na szarą, nierówną skórę, rozszerzone pory, drobne zmarszczki i płytkie ślady po trądziku." },
    { q: "Czy wymaga rekonwalescencji?", a: "Nie. Skóra może być lekko zaczerwieniona. Pamiętaj o filtrze SPF." },
    { q: "Ile zabiegów potrzebuję?", a: "Gładkość widać po pierwszym zabiegu. Serię dobieramy na konsultacji." },
    FAQ_EFFECT("Kilka tygodni po zabiegu, dłużej po serii. Naskórek stale się odnawia, dlatego warto robić zabiegi przypominające."),
  ],
};

export const KOBIDO: Treatment = {
  slug: "masaz-kobido", ...CARE_CAT, name: "Masaż", nameEm: "Kobido",
  promise: "Japoński masaż twarzy nazywany liftingiem bez skalpela. Szybkie, precyzyjne ruchy pobudzają krążenie, rozluźniają mięśnie i napinają skórę.",
  video: { title: "Masaż Kobido", poster: M("kobido", "film"), dur: "1:15" },
  facts: [{ k: "Odczucia", v: "intensywny, przyjemny" }, { k: "Rekonwalescencja", v: "bez przerwy" }, { k: "Efekt", v: "od pierwszego zabiegu" }, { k: "Cena", v: "280 zł" }],
  problemsLead: "Kobido pracuje jednocześnie na skórze i na mięśniach twarzy.",
  problems: [
    { name: "Utrata jędrności", img: M("kobido", "p-jedrnosc"), txt: "Skóra traci napięcie, a policzki lekko opadają." },
    { name: "Nieostry owal", img: M("kobido", "p-owal"), txt: "Linia żuchwy i szyi traci wyrazistość." },
    { name: "Zmarszczki mimiczne", img: M("kobido", "p-zmarszczki"), txt: "Linie na czole, między brwiami i wokół oczu." },
    { name: "Zmęczenie i stres", img: M("kobido", "p-zmeczona"), txt: "Napięte mięśnie twarzy, zaciśnięta szczęka, szara skóra." },
  ],
  ba: [
    { img: "/media/zabiegi/elift/ba-twarz.jpg", title: "Twarz" },
    { img: "/media/zabiegi/neolift/ba-owal.jpg", title: "Owal i policzki" },
    { img: "/media/zabiegi/neolift/ba-twarz.jpg", title: "Twarz en face" },
    { img: "/media/zabiegi/elift/ba-policzek.jpg", title: "Policzek i owal" },
    { img: "/media/zabiegi/storzf/ba-profil.jpg", title: "Owal twarzy" },
    { img: "/media/zabiegi/manual/ba-twarz.jpg", title: "Cała twarz" },
  ],
  how: { art: "care", variant: "kobido", intro: "Kosmetolog masuje twarz, szyję, kark i dekolt serią szybkich, rytmicznych ruchów.", lead: "Masaż przyspiesza krążenie i odpływ limfy, więc skóra jest lepiej dotleniona. Rozluźnione mięśnie przestają ściągać skórę w zmarszczki, a twarz wygląda na wypoczętą.", points: ["Twarz, szyja, kark i dekolt", "Bez igieł i urządzeń", "Relaks i lifting w jednym"] },
  visit: [
    { k: "Przed", title: "Oczyszczenie", txt: "Oczyszczamy skórę i przygotowujemy ją do masażu.", img: M("kobido", "v-oczyszczanie") },
    { k: "Etap 1", title: "Masaż Kobido", txt: "Rytmiczny masaż twarzy, szyi, karku i dekoltu.", img: M("kobido", "v-masaz") },
    { k: "Etap 2", title: "Relaks", txt: "Na koniec chwila odpoczynku. Wracasz do zajęć od razu.", img: M("kobido", "v-relaks") },
  ],
  series: SER("lines", "Skóra napięta i rozświetlona.", "Owal wyraźniejszy, mięśnie rozluźnione.", "Utrwalony efekt liftingu."),
  device: { name: "Praca dłoni", img: M("kobido", "sprzet"), txt: "Kobido to technika manualna. Liczy się szybkość, rytm i precyzja ruchów kosmetologa.", chips: ["Masaż japoński", "Krążenie i limfa", "Rozluźnienie mięśni"] },
  safety: { no: ["Ciąża (pierwszy trymestr)", "Stany zapalne i infekcje skóry", "Świeże wypełniacze i nici w okolicy masażu", "Gorączka"], prep: ["Przyjdź bez makijażu albo zmyjemy go na miejscu", "Wypij szklankę wody po zabiegu"] },
  price: { from: "280 zł", note: "Cena zależy od czasu trwania i zakresu masażu.", list: [["Masaż Kobido", "280 zł"]] },
  knowledge: { lead: "Fakty z badań nad masażem twarzy.", list: [
    { stat: { v: "10+ min", l: "po masażu skóra jest lepiej ukrwiona" }, q: "Co masaż robi ze skórą?", a: ["W badaniu już 5 minut masażu zwiększało przepływ krwi w skórze policzka przez co najmniej 10 minut, a regularny masaż poprawiał reakcję naczyń."], src: [{ label: "Facial massage and skin blood flow, Complement Ther Med 2018", href: "https://pubmed.ncbi.nlm.nih.gov/30477852/" }] },
    { stat: { v: "8 tygodni", l: "regularnego masażu poprawiło napięcie i owal" }, q: "Czy masaż poprawia owal?", a: ["W badaniu z losowym przydziałem regularny masaż twarzy zmieniał napięcie mięśni i elastyczność skóry, co przekładało się na kontur twarzy."], src: [{ label: "Facial roller and gua sha massage, RCT, J Cosmet Dermatol 2025", href: "https://pubmed.ncbi.nlm.nih.gov/40439289/" }] },
  ] },
  related: [CARE_REL.masaz, CARE_REL.elift, CARE_REL.storz],
  who: CARE_WHO,
  faq: [
    { q: "Czym jest masaż Kobido?", a: "Japońskim masażem twarzy, który ujędrnia skórę i modeluje owal." },
    { q: "Czy daje efekt liftingu?", a: "Tak. Regularne zabiegi poprawiają napięcie skóry i spłycają zmarszczki mimiczne." },
    { q: "Czy boli?", a: "Nie. Masaż jest intensywny, ale przyjemny i relaksujący." },
    { q: "Kiedy widać efekty?", a: "Rozświetlenie i napięcie skóry widać po pierwszym zabiegu." },
    { q: "Ile zabiegów potrzebuję?", a: "Najlepiej działa seria dobrana na konsultacji." },
    FAQ_EFFECT("Po pojedynczym zabiegu kilka dni, po serii kilka tygodni. Masaż raz na jakiś czas pomaga utrzymać efekt."),
  ],
};

export const MASAZ_TWARZY: Treatment = {
  slug: "masaz-twarzy", ...CARE_CAT, name: "Masaż", nameEm: "twarzy",
  promise: "Relaksujący masaż twarzy, szyi, karku i dekoltu z maską. Poprawia krążenie, zmniejsza obrzęki i przywraca skórze blask.",
  video: { title: "Masaż twarzy", poster: M("masaz", "film"), dur: "0:45" },
  facts: [{ k: "Czas", v: "30 minut + maska" }, { k: "Rekonwalescencja", v: "bez przerwy" }, { k: "Odczucia", v: "relaks" }, { k: "Cena", v: "200 zł" }],
  problemsLead: "Masaż to dobry wybór na zmęczenie, stres i opuchniętą twarz.",
  problems: [
    { name: "Stres i napięcie", img: M("masaz", "p-stres"), txt: "Napięte mięśnie twarzy i karku, zaciśnięta szczęka." },
    { name: "Obrzęki", img: M("masaz", "p-obrzeki"), txt: "Opuchnięta twarz i okolice oczu, zwłaszcza rano." },
    { name: "Drobne zmarszczki", img: M("masaz", "p-zmarszczki"), txt: "Pierwsze linie mimiczne wokół oczu i ust." },
    { name: "Zmęczona cera", img: M("masaz", "p-zmeczona"), txt: "Skóra bez blasku, która wygląda na niewyspaną." },
  ],
  ba: [
    { img: "/media/zabiegi/neolift/ba-owal.jpg", title: "Owal i policzki" },
    { img: "/media/zabiegi/neolift/ba-twarz.jpg", title: "Twarz" },
    { img: "/media/zabiegi/storzf/ba-profil.jpg", title: "Owal twarzy" },
    { img: "/media/zabiegi/manual/ba-twarz.jpg", title: "Cała twarz" },
    { img: "/media/zabiegi/elift/ba-twarz.jpg", title: "Twarz en face" },
    { img: "/media/zabiegi/nmf/ba-twarz.jpg", title: "Blask skóry" },
  ],
  how: { art: "care", variant: "massage", intro: "Kosmetolog masuje twarz, szyję, kark i dekolt, dobierając techniki do skóry.", lead: "Masaż pobudza krążenie i odpływ limfy. Skóra jest lepiej dotleniona, obrzęki się zmniejszają, a rozluźnione mięśnie łagodzą napięcie.", points: ["30 minut masażu i maska", "Techniki dobrane do skóry", "Łagodny, dla większości osób"] },
  visit: [
    { k: "Przed", title: "Oczyszczenie", txt: "Oczyszczamy skórę i nakładamy preparat do masażu.", img: M("masaz", "v-oczyszczanie") },
    { k: "Etap 1", title: "Masaż twarzy", txt: "Rytmiczne ruchy na twarzy i wokół oczu.", img: M("masaz", "v-masaz") },
    { k: "Etap 2", title: "Szyja, dekolt i maska", txt: "Masaż szyi i dekoltu, na koniec maska.", img: M("masaz", "v-szyja") },
  ],
  series: SER("lines", "Relaks i rozświetlenie od razu.", "Skóra jędrniejsza, mniej obrzęków.", "Wypoczęta, napięta skóra."),
  device: { name: "Praca dłoni", img: M("masaz", "sprzet"), txt: "Masaż wykonujemy dłońmi. Na koniec maska dobrana do potrzeb skóry.", chips: ["Masaż manualny", "Drenaż limfatyczny", "Maska"] },
  safety: { no: ["Stany zapalne i infekcje skóry", "Świeże wypełniacze w okolicy masażu", "Gorączka"], prep: ["Przyjdź bez makijażu albo zmyjemy go na miejscu", "Wypij szklankę wody po zabiegu"] },
  price: { from: "200 zł", note: "Cena zależy od czasu trwania masażu.", list: [["Masaż 30 minut + maska", "200 zł"]] },
  knowledge: { lead: "Fakty z badań nad masażem twarzy.", list: [
    { stat: { v: "10+ min", l: "dłużej krew krąży w masowanej skórze" }, q: "Dlaczego skóra po masażu wygląda świeżej?", a: ["Masaż zwiększa przepływ krwi w skórze. W badaniu efekt utrzymywał się co najmniej 10 minut po 5 minutach masażu."], src: [{ label: "Facial massage and skin blood flow, Complement Ther Med 2018", href: "https://pubmed.ncbi.nlm.nih.gov/30477852/" }] },
    { stat: { v: "8 tygodni", l: "regularnego masażu poprawiło napięcie skóry" }, q: "Czy masaż daje efekt na dłużej?", a: ["W badaniu z losowym przydziałem regularny masaż twarzy zmieniał napięcie mięśni i elastyczność skóry, co poprawiało kontur twarzy."], src: [{ label: "Facial roller and gua sha massage, RCT, J Cosmet Dermatol 2025", href: "https://pubmed.ncbi.nlm.nih.gov/40439289/" }] },
  ] },
  related: [CARE_REL.kobido, CARE_REL.nmf, CARE_REL.led],
  who: CARE_WHO,
  faq: [
    { q: "Co daje masaż twarzy?", a: "Poprawia ukrwienie i napięcie skóry, dotlenia cerę, rozluźnia mięśnie i działa relaksująco." },
    { q: "Czy odmładza?", a: "Regularne masaże poprawiają jędrność i wygładzają drobne zmarszczki." },
    { q: "Czy jest dla każdego?", a: "To łagodny zabieg, odpowiedni dla większości osób. Przeciwwskazania sprawdzamy przed masażem." },
    { q: "Czym różni się od Kobido?", a: "Masaż twarzy jest spokojniejszy i bardziej relaksujący. Kobido to szybsza, intensywniejsza technika nastawiona na lifting." },
    { q: "Czy wymaga rekonwalescencji?", a: "Nie. Po masażu od razu wracasz do zajęć." },
    FAQ_EFFECT("Relaks i blask utrzymują się kilka dni. Regularne masaże wzmacniają efekt."),
  ],
};

export const DOTTORE_NMF: Treatment = {
  slug: "dottore-nmf-xpress", ...CARE_CAT, name: "Dottore", nameEm: "NMF Xpress",
  promise: "Intensywnie nawilżający zabieg marki Dottore. Uzupełnia naturalny czynnik nawilżający skóry (NMF), który zatrzymuje w niej wodę.",
  video: { title: "", poster: M("nmf", "film"), dur: "" },
  facts: [{ k: "Efekt", v: "nawilżenie od razu" }, { k: "Rekonwalescencja", v: "bez przerwy" }, { k: "Pakiety", v: "4 i 5 zabiegów" }, { k: "Cena", v: "od 350 zł" }],
  problemsLead: "NMF Xpress to zabieg na odwodnioną skórę, także wrażliwą.",
  problems: [
    { name: "Odwodniona skóra", img: M("nmf", "p-odwodniona"), txt: "Brak wody w naskórku i drobne linie z przesuszenia." },
    { name: "Szara cera", img: M("nmf", "p-szara"), txt: "Zmęczona skóra bez blasku i sprężystości." },
    { name: "Uczucie ściągnięcia", img: M("nmf", "p-sciagnieta"), txt: "Skóra napięta i szorstka zaraz po myciu." },
    { name: "Cera wrażliwa", img: M("nmf", "p-wrazliwa"), txt: "Osłabiona bariera, skóra łatwo się podrażnia." },
  ],
  ba: [
    { img: M("nmf", "ba-twarz"), title: "Cała twarz" },
    { img: "/media/zabiegi/manual/ba-twarz.jpg", title: "Blask skóry" },
    { img: "/media/zabiegi/mangop/ba-policzek.jpg", title: "Policzek", tb: true },
  ],
  how: { art: "care", variant: "nmf", intro: "Kosmetolog nakłada kolejne preparaty Dottore, które uzupełniają naturalny czynnik nawilżający skóry.", lead: "NMF to mieszanka aminokwasów i soli, które wiążą wodę w naskórku. Gdy go brakuje, skóra jest sucha i ściągnięta. Zabieg go uzupełnia i wzmacnia barierę ochronną.", points: ["Nawilżenie od pierwszego zabiegu", "Także cera wrażliwa", "Bez przerwy w zajęciach"] },
  visit: [
    { k: "Przed", title: "Oczyszczenie", txt: "Oczyszczamy skórę i oceniamy jej nawilżenie.", img: M("nmf", "v-oczyszczanie") },
    { k: "Etap 1", title: "Preparaty Dottore", txt: "Kosmetolog nakłada kolejne preparaty nawilżające.", img: M("nmf", "v-preparat") },
    { k: "Etap 2", title: "Maska", txt: "Maska utrwala nawilżenie i koi skórę.", img: M("nmf", "v-maska") },
  ],
  series: SER("tone", "Skóra od razu nawilżona i gładka.", "Mniej uczucia ściągnięcia.", "Mocniejsza bariera, promienna cera.", PACKS, `Efekt widać po pierwszym zabiegu, a seria go pogłębia. ${PACK_NOTE}`),
  device: { name: "Dottore", img: M("nmf", "sprzet"), txt: "Profesjonalne preparaty marki Dottore. Protokół NMF Xpress uzupełnia naturalny czynnik nawilżający skóry.", chips: ["NMF", "Bariera ochronna", "Nawilżenie"] },
  safety: { no: CARE_NO, prep: CARE_PREP },
  price: DOT_PRICE,
  knowledge: { lead: "Fakty o nawilżeniu skóry.", list: [
    { stat: { v: "+50%", l: "nawilżenia po 10 dniach pielęgnacji z NMF i ceramidami" }, q: "Ile daje uzupełnienie NMF?", a: ["W badaniu codzienne stosowanie balsamu z ceramidami i składnikami NMF przez 10 dni zwiększyło nawilżenie skóry o prawie 50%. Krem z samymi ceramidami dał około 32%."], src: [{ label: "NMF-enriched formulations vs ceramide cream, J Drugs Dermatol 2024", href: "https://jddonline.com/articles/natural-moisturizing-factor-enriched-formulations-compared-to-a-ceramide-based-cream-S1545961624P0141X/" }] },
    { stat: { v: "NMF", l: "wiąże wodę w zewnętrznej warstwie skóry" }, q: "Czym jest NMF?", a: ["To mieszanka aminokwasów, kwasu mlekowego, mocznika i soli w komórkach naskórka. Przyciąga wodę i zatrzymuje ją w skórze."], src: [{ label: "Moisturization and skin barrier function, Dermatol Ther 2004", href: "https://pubmed.ncbi.nlm.nih.gov/14728698/" }] },
    { stat: { v: "2 filary", l: "nawilżenia: NMF i lipidy bariery" }, q: "Dlaczego skóra się przesusza?", a: ["Wodę w skórze trzymają dwa mechanizmy: NMF w komórkach i lipidy między nimi. Gdy któryś słabnie, woda ucieka, a skóra staje się sucha i szorstka."], src: [{ label: "Skin hydration: a review, J Cosmet Dermatol 2007", href: "https://pubmed.ncbi.nlm.nih.gov/17524122/" }] },
  ] },
  related: [CARE_REL.ross, CARE_REL.geneo, CARE_REL.trio],
  who: CARE_WHO,
  faq: [
    { q: "Czym jest zabieg Dottore NMF Xpress?", a: "Intensywnie nawilżającym zabiegiem marki Dottore, który uzupełnia NMF, czyli naturalny czynnik nawilżający skóry." },
    { q: "Na jakie problemy pomaga?", a: "Na skórę odwodnioną, ściągniętą, szarą i zmęczoną." },
    { q: "Czy wymaga rekonwalescencji?", a: "Nie. To szybki i nieinwazyjny zabieg." },
    { q: "Czy jest dla każdej cery?", a: "Tak, jest łagodny i odpowiedni także dla cery wrażliwej." },
    { q: "Kiedy widać efekty?", a: "Nawilżenie i rozświetlenie po pierwszym zabiegu. Seria je pogłębia." },
    FAQ_EFFECT("Kilka tygodni. Dobry krem nawilżający w domu i seria zabiegów pomagają go utrzymać."),
  ],
};

export const DOTTORE_ROSSATORE: Treatment = {
  slug: "dottore-rossatore-xpress", ...CARE_CAT, name: "Dottore", nameEm: "Rossatore Xpress",
  promise: "Szybki zabieg marki Dottore dla cery naczyniowej i skłonnej do rumienia. Wycisza zaczerwienienia, wzmacnia naczynka i odbudowuje barierę skóry.",
  video: { title: "", poster: M("ross", "film"), dur: "" },
  facts: [{ k: "Dla kogo", v: "cera naczyniowa" }, { k: "Rekonwalescencja", v: "bez przerwy" }, { k: "Pakiety", v: "4 i 5 zabiegów" }, { k: "Cena", v: "od 350 zł" }],
  problemsLead: "Rossatore to łagodny zabieg dla skóry, która szybko się czerwieni i reaguje podrażnieniem.",
  problems: [
    { name: "Rumień", img: M("ross", "p-rumien"), txt: "Rozlane zaczerwienienie policzków, które nie znika." },
    { name: "Rozszerzone naczynka", img: M("ross", "p-naczynka"), txt: "Widoczne naczynka na policzkach i skrzydełkach nosa." },
    { name: "Podrażnienia", img: M("ross", "p-podraznienia"), txt: "Skóra piecze, swędzi i czerwieni się po kosmetykach." },
    { name: "Cera wrażliwa", img: M("ross", "p-wrazliwa"), txt: "Osłabiona bariera, reakcja na ciepło, mróz i wiatr." },
  ],
  ba: [
    { img: M("ross", "ba-policzki"), title: "Rumień na policzkach" },
    { img: M("ross", "ba-twarz"), title: "Cała twarz" },
    { img: "/media/zabiegi/naczynka/ba-twarz-mezczyzna.jpg", title: "Zaczerwienienie na nosie i policzkach" },
    { img: "/media/zabiegi/pqage/ba-twarz.jpg", title: "Skóra twarzy", tb: true },
  ],
  how: { art: "care", variant: "ross", intro: "Kosmetolog nakłada kojące preparaty Dottore dobrane do cery naczyniowej.", lead: "Składniki wzmacniają ściany naczynek, działają przeciwzapalnie i odbudowują barierę skóry. Zaczerwienienie się wycisza, a skóra rzadziej reaguje podrażnieniem.", points: ["Wycisza rumień i zaczerwienienia", "Wzmacnia barierę skóry", "Bez przerwy w zajęciach"] },
  visit: [
    { k: "Przed", title: "Oczyszczenie", txt: "Delikatnie oczyszczamy skórę.", img: M("ross", "v-oczyszczanie") },
    { k: "Etap 1", title: "Preparaty Dottore", txt: "Kosmetolog nakłada kojące preparaty.", img: M("ross", "v-preparat") },
    { k: "Etap 2", title: "Maska", txt: "Maska wycisza skórę. Wracasz do zajęć od razu.", img: M("ross", "v-maska") },
  ],
  series: SER("vessels", "Skóra ukojona, mniej zaczerwieniona.", "Rumień słabnie, naczynka mniej widoczne.", "Spokojniejsza, wyrównana cera.", PACKS, `Najlepiej działa seria. ${PACK_NOTE}`),
  device: { name: "Dottore", img: M("ross", "sprzet"), txt: "Profesjonalne preparaty marki Dottore. Protokół Rossatore Xpress jest przeznaczony dla cery naczyniowej i wrażliwej.", chips: ["Cera naczyniowa", "Przeciwzapalnie", "Bariera skóry"] },
  safety: { no: CARE_NO, prep: ["Przyjdź bez makijażu albo zmyjemy go na miejscu", "Kilka dni przed zabiegiem odstaw kwasy i retinoidy", "Unikaj sauny i gorących kąpieli w dniu zabiegu", "Stosuj filtr SPF"] },
  price: DOT_PRICE,
  knowledge: { lead: "Fakty o skórze z rumieniem i trądzikiem różowatym.", list: [
    { stat: { v: "+10%", l: "nawilżenia skóry z trądzikiem różowatym po 3 tygodniach kojącej pielęgnacji" }, q: "Czy pielęgnacja pomaga cerze z rumieniem?", a: ["W badaniu łagodna, kojąca pielęgnacja zwiększyła nawilżenie skóry z trądzikiem różowatym o 5% po tygodniu i o 10% po 3 tygodniach. Poprawiła też funkcję bariery i była dobrze tolerowana."], src: [{ label: "Skincare regimen in rosacea, PMC 2019", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6828853" }] },
    { stat: { v: "Więcej wody", l: "ucieka przez naskórek w trądziku różowatym" }, q: "Dlaczego skóra z rumieniem jest tak wrażliwa?", a: ["W badaniu skóra z trądzikiem różowatym była słabiej nawilżona i traciła więcej wody niż skóra zdrowa i trądzikowa. Dlatego przy rumieniu kluczowe jest wzmacnianie bariery."], src: [{ label: "Epidermal barrier in papulopustular rosacea, Pak J Med Sci 2016", href: "https://pubmed.ncbi.nlm.nih.gov/28083023/" }] },
    { stat: { v: "Bariera", l: "w trądziku różowatym jest osłabiona także na poziomie komórek" }, q: "Co dzieje się w skórze?", a: ["Badanie molekularne pokazało w trądziku różowatym zmiany w składnikach bariery: lipidach i połączeniach między komórkami. Kojąca pielęgnacja pomaga ją odbudować."], src: [{ label: "Rosacea and the skin barrier, J Invest Dermatol 2020", href: "https://pubmed.ncbi.nlm.nih.gov/32199994/" }] },
  ] },
  related: [CARE_REL.nmf, CARE_REL.led, { name: "Zamykanie naczynek", for: "Pajączki i rumień", img: "/media/zabiegi/naczynka/po.jpg", href: "/laseroterapia/zamykanie-naczynek" }],
  who: CARE_WHO,
  faq: [
    { q: "Czym jest zabieg Dottore Rossatore Xpress?", a: "Zabiegiem marki Dottore dla cery naczyniowej, skłonnej do rumienia i wrażliwej." },
    { q: "Na co pomaga?", a: "Na naczynka, rumień, zaczerwienienia i podrażnienia." },
    { q: "Czy nadaje się do cery wrażliwej?", a: "Tak, jest łagodny i kojący." },
    { q: "Czy zamyka naczynka?", a: "Nie usuwa ich, ale wycisza zaczerwienienie i wzmacnia skórę. Pojedyncze pajączki najlepiej zamknąć laserem." },
    { q: "Czy wymaga rekonwalescencji?", a: "Nie." },
    FAQ_EFFECT("Kilka tygodni. Cera naczyniowa ma skłonność do nawrotów, dlatego pomagają regularne zabiegi, filtr SPF i unikanie gorąca."),
  ],
};

export const LED: Treatment = {
  slug: "terapia-swiatlem-led", ...CARE_CAT, name: "Terapia", nameEm: "światłem LED",
  promise: "Światło LED o dobranej barwie. Czerwone odmładza i regeneruje, niebieskie działa przeciwbakteryjnie, zielone wyrównuje koloryt.",
  video: { title: "Terapia światłem LED", poster: M("led", "film"), dur: "0:43" },
  facts: [{ k: "Odczucia", v: "bezbolesny relaks" }, { k: "Rekonwalescencja", v: "bez przerwy" }, { k: "Barwy", v: "czerwona, niebieska, zielona" }, { k: "Cena", v: "150 zł" }],
  problemsLead: "Barwę światła dobieramy do tego, czego potrzebuje skóra.",
  problems: [
    { name: "Trądzik", img: M("led", "p-tradzik"), txt: "Zmiany zapalne. Światło niebieskie działa na bakterie." },
    { name: "Oznaki starzenia", img: M("led", "p-starzenie"), txt: "Drobne zmarszczki. Czerwone pobudza produkcję kolagenu." },
    { name: "Podrażnienia", img: M("led", "p-podraznienia"), txt: "Skóra podrażniona albo po zabiegach. Światło ją wycisza." },
    { name: "Nierówny koloryt", img: M("led", "p-koloryt"), txt: "Przebarwienia i szary odcień. Zielone je rozjaśnia." },
  ],
  ba: [],
  how: { art: "care", variant: "led", intro: "Leżysz wygodnie w okularach ochronnych, a nad twarzą świeci panel LED o dobranej barwie.", lead: "Każda barwa wnika na inną głębokość. Niebieska działa przy powierzchni na bakterie trądzikowe, czerwona dociera głębiej i pobudza komórki do regeneracji i produkcji kolagenu.", points: ["Bez bólu i bez ciepła", "Okulary chronią oczy", "Dobrze wzmacnia inne zabiegi"] },
  visit: [
    { k: "Czerwone", title: "Regeneracja", txt: "Pobudza produkcję kolagenu, działa odmładzająco.", img: M("led", "v-czerwone") },
    { k: "Niebieskie", title: "Trądzik", txt: "Działa przeciwbakteryjnie i wycisza zmiany.", img: M("led", "v-niebieskie") },
    { k: "Zielone", title: "Koloryt", txt: "Rozjaśnia przebarwienia i wyrównuje koloryt.", img: M("led", "v-zielone") },
  ],
  series: SER("tone", "Skóra ukojona i rozświetlona.", "Mniej zmian i zaczerwienień.", "Zregenerowana, wyrównana cera."),
  device: { name: "Panel LED", img: M("led", "sprzet"), txt: "Duży panel LED nad twarzą i dekoltem. Barwę światła i czas naświetlania dobiera kosmetolog.", chips: ["Czerwone", "Niebieskie", "Zielone"] },
  safety: { no: ["Ciąża", "Padaczka i nadwrażliwość na światło", "Leki zwiększające wrażliwość na światło", "Choroby nowotworowe skóry"], prep: ["Przyjdź bez makijażu albo zmyjemy go na miejscu", "Powiedz nam o lekach, które przyjmujesz"] },
  price: { from: "150 zł", note: "Cena zależy od obszaru i rodzaju światła. Terapię LED dodajemy też do innych zabiegów.", list: [["Terapia światłem LED", "150 zł"]] },
  knowledge: { lead: "Fakty z badań nad światłem LED.", list: [
    { stat: { v: "136 osób", l: "w badaniu, w którym światło czerwone zwiększyło gęstość kolagenu" }, q: "Czy światło czerwone odmładza?", a: ["W kontrolowanym badaniu seria naświetlań światłem czerwonym wygładziła skórę, spłyciła drobne zmarszczki i zwiększyła gęstość kolagenu w porównaniu z grupą kontrolną."], src: [{ label: "Red and near-infrared light, Photomed Laser Surg 2014", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3926176/" }] },
    { stat: { v: "Niebieskie + czerwone", l: "działało na trądzik lepiej niż samo niebieskie" }, q: "A na trądzik?", a: ["Światło niebieskie działa przeciwbakteryjnie, a czerwone przeciwzapalnie. W badaniu ich połączenie najlepiej zmniejszało zmiany zapalne przy łagodnym i umiarkowanym trądziku."], src: [{ label: "Blue and red light in acne vulgaris, Br J Dermatol 2000", href: "https://pubmed.ncbi.nlm.nih.gov/10809858/" }] },
  ] },
  related: [CARE_REL.manual, CARE_REL.ross, CARE_REL.oxy],
  who: CARE_WHO,
  faq: [
    { q: "Na czym polega terapia LED?", a: "Na naświetlaniu skóry światłem o dobranej barwie. Każdy kolor działa inaczej." },
    { q: "Na jakie problemy pomaga?", a: "Na trądzik, oznaki starzenia, podrażnienia, zaczerwienienia i nierówny koloryt." },
    { q: "Czy jest bezpieczna?", a: "Tak. Jest bezbolesna, nie grzeje skóry, a oczy chronią okulary." },
    { q: "Czy można łączyć ją z innymi zabiegami?", a: "Tak. Często kończymy nią inne zabiegi, bo przyspiesza regenerację." },
    { q: "Ile zabiegów potrzebuję?", a: "Najlepiej działa seria dobrana na konsultacji." },
    FAQ_EFFECT("Efekt narasta z każdym naświetlaniem. Po serii utrzymuje się kilka tygodni, potem warto zrobić zabieg przypominający."),
  ],
};

export const OXY_TRIO: Treatment = {
  slug: "oxygenating-trio-pca", ...CARE_CAT, name: "Oxygenating", nameEm: "Trio PCA",
  promise: "Dotleniający zabieg PCA Skin w trzech krokach: delikatne złuszczenie, dotlenienie i odżywienie skóry antyoksydantami.",
  video: { title: "", poster: M("trio", "film"), dur: "" },
  facts: [{ k: "Odczucia", v: "relaksujący" }, { k: "Rekonwalescencja", v: "bez przerwy" }, { k: "Pakiety", v: "4 i 5 zabiegów" }, { k: "Cena", v: "od 350 zł" }],
  problemsLead: "Oxygenating Trio to zabieg na zmęczoną skórę, która potrzebuje blasku.",
  problems: [
    { name: "Szara cera", img: M("trio", "p-szara"), txt: "Skóra bez blasku, z szarym, zmęczonym odcieniem." },
    { name: "Nierówny koloryt", img: M("trio", "p-koloryt"), txt: "Szary odcień i ciemniejsze miejsca na policzkach." },
    { name: "Utrata blasku", img: M("trio", "p-blask"), txt: "Skóra matowa mimo dobrej pielęgnacji w domu." },
    { name: "Zmęczona skóra", img: M("trio", "p-zmeczona"), txt: "Po stresie, chorobie lub nieprzespanych nocach." },
  ],
  ba: [
    { img: "/media/zabiegi/manual/ba-twarz.jpg", title: "Cała twarz" },
    { img: "/media/zabiegi/mangop/ba-policzek.jpg", title: "Policzek", tb: true },
    { img: "/media/zabiegi/nmf/ba-twarz.jpg", title: "Blask skóry" },
  ],
  how: { art: "care", variant: "trio", intro: "Kosmetolog prowadzi trzyetapowy protokół PCA Skin: złuszczenie, dotlenienie i odżywienie.", lead: "Delikatne złuszczenie odsłania świeży naskórek. Preparat dotleniający pobudza mikrokrążenie, a antyoksydanty chronią skórę i dodają jej blasku.", points: ["Trzy kroki w jednym zabiegu", "Dla niemal każdego rodzaju cery", "Bez przerwy w zajęciach"] },
  visit: [
    { k: "Etap 1", title: "Złuszczenie", txt: "Oczyszczamy skórę i delikatnie ją złuszczamy.", img: M("trio", "v-oczyszczanie") },
    { k: "Etap 2", title: "Dotlenienie", txt: "Preparat dotleniający pobudza mikrokrążenie.", img: M("trio", "v-tlen") },
    { k: "Etap 3", title: "Odżywienie", txt: "Antyoksydanty i masaż na koniec.", img: M("trio", "v-masaz") },
  ],
  series: SER("tone", "Skóra rozświetlona i dotleniona.", "Koloryt równiejszy.", "Wypoczęta, promienna cera.", PACKS, `Rozświetlenie widać po pierwszym zabiegu. ${PACK_NOTE}`),
  device: { name: "PCA Skin", img: M("trio", "sprzet"), txt: "Amerykańska marka profesjonalnej pielęgnacji. Oxygenating Trio łączy złuszczanie, dotlenienie i antyoksydanty.", chips: ["Złuszczenie", "Dotlenienie", "Antyoksydanty"] },
  safety: { no: CARE_NO, prep: CARE_PREP },
  price: DOT_PRICE,
  knowledge: { lead: "Fakty o tlenie i antyoksydantach w pielęgnacji.", list: [
    { stat: { v: "80%", l: "kobiet z mniejszymi zmarszczkami po 8 tygodniach pielęgnacji z tlenem" }, q: "Czy tlen w pielęgnacji coś zmienia?", a: ["W 8-tygodniowym badaniu na 36 kobietach preparat bogaty w tlen poprawił wygląd zmarszczek o co najmniej jeden stopień u 80% uczestniczek."], src: [{ label: "Oxygen concentrate, 8-week cosmetic study, 2010", href: "https://www.news-medical.net/news/20100831/Study-shows-DERMACYTE-Oxygen-Concentrate-improves-skin-appearance.aspx" }] },
    { stat: { v: "Tlen", l: "wspiera odnowę komórek skóry" }, q: "Po co dotleniać skórę?", a: ["Badania pokazują, że lepsze dotlenienie skóry wspiera wzrost i pracę komórek, co poprawia jej wygląd."], src: [{ label: "Skin oxygenation treatment, J Clin Aesthet Dermatol 2017", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5774907/" }] },
    { stat: { v: "Antyoksydanty", l: "chronią skórę przed wolnymi rodnikami" }, q: "Co dają antyoksydanty?", a: ["Witamina C i inne antyoksydanty neutralizują wolne rodniki, wspierają produkcję kolagenu i rozjaśniają przebarwienia."], src: [{ label: "Topical vitamin C and the skin, J Clin Aesthet Dermatol 2017", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5605218/" }] },
  ] },
  related: [CARE_REL.geneo, CARE_REL.oxy, CARE_REL.nmf],
  who: CARE_WHO,
  faq: [
    { q: "Czym jest Oxygenating Trio?", a: "Dotleniającym zabiegiem PCA Skin, który łączy złuszczanie, dotlenienie i odżywienie skóry." },
    { q: "Na jakie problemy pomaga?", a: "Na szarą, zmęczoną cerę, nierówny koloryt i utratę blasku." },
    { q: "Czy wymaga rekonwalescencji?", a: "Nie, to zabieg bez przestoju." },
    { q: "Czy jest dla każdej cery?", a: "Jest łagodny i odpowiedni dla większości rodzajów skóry." },
    { q: "Kiedy widać efekty?", a: "Rozświetlenie widać po pierwszym zabiegu. Seria utrwala efekt." },
    FAQ_EFFECT("Kilka tygodni. Seria i pielęgnacja z antyoksydantami w domu pomagają go utrzymać."),
  ],
};

export const STORZ_TWARZ: Treatment = {
  slug: "storz-medical-twarz", ...CARE_CAT, name: "Storz Medical", nameEm: "na twarz",
  promise: "Fala akustyczna, która dociera w głąb skóry i pobudza ją do produkcji kolagenu i elastyny. Skóra twarzy i szyi staje się jędrniejsza, a owal wyraźniejszy.",
  video: { title: "Storz Medical na twarz", poster: M("storzf", "film"), dur: "0:16" },
  facts: [{ k: "Odczucia", v: "bezbolesny" }, { k: "Rekonwalescencja", v: "bez przerwy" }, { k: "Efekt", v: "narasta tygodniami" }, { k: "Cena", v: "250 zł" }],
  problemsLead: "Fala akustyczna działa na skórę, która traci gęstość i napięcie.",
  problems: [
    { name: "Utrata jędrności", img: M("storzf", "p-jedrnosc"), txt: "Skóra traci napięcie i sprężystość." },
    { name: "Opadający owal", img: M("storzf", "p-owal"), txt: "Linia żuchwy i szyi traci wyrazistość." },
    { name: "Oznaki starzenia", img: M("storzf", "p-starzenie"), txt: "Zmarszczki i wiotka skóra na policzkach i szyi." },
    { name: "Cera dojrzała", img: M("storzf", "p-dojrzala"), txt: "Skóra cieńsza, mniej sprężysta i gorzej ukrwiona." },
  ],
  ba: [
    { img: M("storzf", "ba-profil"), title: "Owal twarzy" },
    { img: "/media/zabiegi/neolift/ba-owal.jpg", title: "Owal i policzki" },
    { img: "/media/zabiegi/neolift/ba-twarz.jpg", title: "Twarz" },
  ],
  how: { art: "care", variant: "storz", intro: "Kosmetolog nakłada żel i prowadzi po twarzy i szyi głowicę, która wysyła falę akustyczną.", lead: "Fala dociera do skóry właściwej i pobudza fibroblasty do produkcji kolagenu i elastyny. Poprawia też mikrokrążenie i dotlenienie tkanek.", points: ["Bez nakłuwania i bez bólu", "Twarz i szyja", "Efekt narasta przez kolejne tygodnie"] },
  visit: [
    { k: "Przed", title: "Przygotowanie", txt: "Oczyszczamy skórę i nakładamy żel.", img: M("storzf", "v-zel") },
    { k: "Etap 1", title: "Fala akustyczna", txt: "Głowica pracuje na twarzy i szyi.", img: M("storzf", "v-glowica") },
    { k: "Etap 2", title: "Po zabiegu", txt: "Wracasz do swoich zajęć od razu.", img: M("storzf", "v-zabieg") },
  ],
  series: SER("lines", "Skóra lepiej ukrwiona i napięta.", "Kolagen się odbudowuje.", "Jędrniejsza skóra, wyraźniejszy owal.", [["Seria", "dobrana na konsultacji"]], "Kolagen powstaje stopniowo, dlatego efekt narasta przez kilka tygodni po serii."),
  device: { name: "Storz Medical", img: M("storzf", "sprzet"), txt: "Szwajcarski producent urządzeń do terapii falą akustyczną. Na twarzy używamy głowicy do pracy na delikatnej skórze.", chips: ["Fala akustyczna", "Kolagen i elastyna", "Mikrokrążenie"] },
  safety: { no: DEVICE_NO, prep: ["Przyjdź bez makijażu albo zmyjemy go na miejscu", "Powiedz nam o wypełniaczach i nićach w okolicy zabiegu"] },
  price: { from: "250 zł", note: "Cena za zabieg na twarz i szyję. Serię dobieramy na konsultacji.", list: [["Twarz + szyja", "250 zł"]] },
  knowledge: { lead: "Fakty z badań nad falą akustyczną.", list: [
    { stat: { v: "333 osoby", l: "w badaniu fali akustycznej na twarz" }, q: "Czy fala akustyczna działa na twarzy?", a: ["Po serii zabiegów poprawiły się struktura, koloryt i napięcie skóry, co potwierdziły zdjęcia i pomiary 3D."], src: [{ label: "Acoustic wave facial tightening, Lasers Surg Med 2021", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8246538/" }] },
    { stat: { v: "Bez przestoju", l: "zaczerwienienie mijało w ciągu doby" }, q: "Czy zabieg jest bezpieczny?", a: ["W tym samym badaniu działania niepożądane były rzadkie i łagodne: lekki rumień ustępował w ciągu 24 godzin."], src: [{ label: "Acoustic wave facial tightening, Lasers Surg Med 2021", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8246538/" }] },
    { stat: { v: "Kolagen", l: "przebudowuje się w skórze po serii fal" }, q: "Skąd ujędrnienie?", a: ["Badania ultrasonograficzne skóry pokazały, że po serii zabiegów falą akustyczną kolagen w skórze właściwej się przebudowuje."], src: [{ label: "Low-energy shock wave therapy and collagen, Clin Interv Aging 2007", href: "https://pubmed.ncbi.nlm.nih.gov/18225463/" }] },
  ] },
  related: [CARE_REL.neo, CARE_REL.elift, CARE_REL.kobido],
  who: CARE_WHO,
  faq: [
    { q: "Czym jest zabieg Storz Medical na twarz?", a: "Terapią falą akustyczną, która pobudza kolagen, ujędrnia i napina skórę twarzy." },
    { q: "Czy boli?", a: "Nie. To zabieg bez nakłuwania i bez rekonwalescencji." },
    { q: "Na jakie problemy pomaga?", a: "Na utratę jędrności, obniżone napięcie, opadający owal i oznaki starzenia." },
    { q: "Ile zabiegów potrzebuję?", a: "Zalecamy serię dobraną na konsultacji." },
    { q: "Kiedy widać efekty?", a: "Ujędrnienie buduje się w kolejnych tygodniach i pogłębia z każdym zabiegiem." },
    FAQ_EFFECT("Kilka miesięcy po serii. Nowy kolagen zostaje w skórze, a zabieg przypominający pomaga utrzymać efekt."),
  ],
};

export const GENEO: Treatment = {
  slug: "geneo", ...CARE_CAT, name: "Zabieg", nameEm: "Geneo",
  promise: "Trzyetapowy zabieg: złuszczenie, dotlenienie i wprowadzenie składników aktywnych. Skóra jest rozświetlona i nawilżona już po pierwszej wizycie.",
  video: { title: "", poster: M("geneo", "film"), dur: "" },
  facts: [{ k: "Łuszczenie", v: "bez łuszczenia" }, { k: "Rekonwalescencja", v: "bez przerwy" }, { k: "Efekt", v: "po pierwszym zabiegu" }, { k: "Cena", v: "od 350 zł" }],
  problemsLead: "Geneo to zabieg na blask, który można zrobić nawet przed ważnym wyjściem.",
  problems: [
    { name: "Szara cera", img: M("geneo", "p-szara"), txt: "Skóra zmęczona, bez blasku i świeżości." },
    { name: "Nierówny koloryt", img: M("geneo", "p-koloryt"), txt: "Zaczerwienienia i ciemniejsze miejsca na policzkach." },
    { name: "Odwodniona skóra", img: M("geneo", "p-odwodniona"), txt: "Szorstka i ściągnięta, z liniami z przesuszenia." },
    { name: "Pierwsze oznaki starzenia", img: M("geneo", "p-starzenie"), txt: "Skóra traci gładkość i jędrność." },
  ],
  ba: [
    { img: M("geneo", "ba-czolo"), title: "Czoło i oczy", tb: true }, { img: M("geneo", "ba-twarz"), title: "Twarz" }, { img: M("geneo", "ba-nos"), title: "Nos i policzki", tb: true },
    { img: "/media/zabiegi/oxy/ba-broda.jpg", title: "Broda i okolice ust", tb: true },
    { img: "/media/zabiegi/nmf/ba-twarz.jpg", title: "Cała twarz" },
    { img: "/media/zabiegi/manual/ba-twarz.jpg", title: "Blask skóry" },
  ],
  how: { art: "care", variant: "geneo", intro: "Głowica Geneo z kapsułką złuszcza naskórek. Na skórze powstają bąbelki z tlenem, a składniki aktywne wnikają głębiej.", lead: "Reakcja kapsułki z żelem tworzy na skórze drobne bąbelki. Skóra odpowiada na nie lepszym ukrwieniem i dotlenieniem, a składniki dobrane do cery wnikają w głąb.", points: ["Złuszczenie, tlen i składniki aktywne", "Bez łuszczenia w kolejnych dniach", "Latem z ochroną SPF"] },
  visit: [
    { k: "Etap 1", title: "Złuszczenie", txt: "Głowica Geneo złuszcza naskórek.", img: M("geneo", "v-zluszczanie") },
    { k: "Etap 2", title: "Dotlenienie", txt: "Bąbelki tlenu pobudzają skórę.", img: M("geneo", "v-tlen") },
    { k: "Etap 3", title: "Składniki aktywne", txt: "Wprowadzamy składniki dobrane do cery.", img: M("geneo", "v-maska") },
  ],
  series: SER("tone", "Skóra rozświetlona i nawilżona.", "Koloryt równiejszy, skóra gładsza.", "Promienna, wyrównana cera."),
  device: { name: "Geneo", img: M("geneo", "sprzet"), txt: "Urządzenie z głowicą i kapsułkami dobieranymi do skóry. Łączy złuszczanie, dotlenienie i wprowadzanie składników.", chips: ["Złuszczanie", "Dotlenienie", "Składniki aktywne"] },
  safety: { no: CARE_NO, prep: CARE_PREP },
  price: { from: "od 350 zł", note: "Cena zależy od partii.", list: [["Twarz", "350 zł"], ["Twarz + szyja", "400 zł"], ["Twarz, szyja i dekolt", "450 zł"]] },
  knowledge: { lead: "Fakty o złuszczaniu z dotlenieniem.", list: [
    { stat: { v: "8 tygodni", l: "poprawy struktury skóry, zmarszczek i przebarwień" }, q: "Czy zabieg trzy w jednym działa?", a: ["Badanie zabiegu łączącego złuszczanie, wprowadzanie składników i dotlenienie pokazało poprawę struktury skóry, drobnych zmarszczek i przebarwień w ciągu 8 tygodni."], src: [{ label: "Skin oxygenation treatment, J Clin Aesthet Dermatol 2017", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5774907/" }] },
    { stat: { v: "Złuszczanie + składniki", l: "daje lepszy efekt niż samo złuszczanie" }, q: "Po co wprowadzać składniki?", a: ["Badania pokazują, że złuszczanie połączone z antyoksydantami poprawia wygląd skóry bardziej niż samo złuszczanie."], src: [{ label: "Diamond-tip dermabrasion with skincare, J Clin Aesthet Dermatol 2023", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10540789/" }] },
  ] },
  related: [CARE_REL.trio, CARE_REL.oxy, CARE_REL.nmf],
  who: CARE_WHO,
  faq: [
    { q: "Czym jest zabieg Geneo?", a: "Trzyetapowym zabiegiem, który łączy złuszczanie, dotlenienie i wprowadzanie składników aktywnych." },
    { q: "Czy skóra się łuszczy?", a: "Nie. Zabieg nie wymaga rekonwalescencji." },
    { q: "Czy można go robić latem?", a: "Tak, z ochroną przeciwsłoneczną." },
    { q: "Na jakie problemy pomaga?", a: "Na szarą, zmęczoną i odwodnioną cerę, nierówny koloryt i pierwsze oznaki starzenia." },
    { q: "Kiedy widać efekty?", a: "Rozświetlenie widać po pierwszym zabiegu, a seria pogłębia efekt." },
    FAQ_EFFECT("Kilka tygodni. Seria i pielęgnacja w domu pomagają go utrzymać."),
  ],
};

export const ENDERMOLIFT: Treatment = {
  slug: "endermolift", ...CARE_CAT, name: "Endermolift", nameEm: "LPG",
  promise: "Lifting twarzy bez igieł urządzeniem LPG Alliance. Głowica ujmuje i masuje skórę, pobudzając ją do produkcji kolagenu i elastyny.",
  video: { title: "", poster: M("elift", "film"), dur: "" },
  facts: [{ k: "Odczucia", v: "delikatny masaż" }, { k: "Rekonwalescencja", v: "bez przerwy" }, { k: "Efekt", v: "narasta tygodniami" }, { k: "Cena", v: "od 250 zł" }],
  problemsLead: "Endermolift pracuje na skórze, która traci napięcie, oraz na zmęczonej cerze.",
  problems: [
    { name: "Utrata jędrności", img: M("elift", "p-jedrnosc"), txt: "Skóra traci gęstość i sprężystość." },
    { name: "Opadający owal", img: M("elift", "p-owal"), txt: "Linia żuchwy traci wyrazistość." },
    { name: "Zmęczona cera", img: M("elift", "p-zmeczona"), txt: "Szara skóra i obrzęki, zwłaszcza pod oczami." },
    { name: "Szyja i dekolt", img: M("elift", "p-szyja"), txt: "Wiotka skóra szyi i dekoltu, pierwsze poziome linie." },
  ],
  ba: [
    { img: M("elift", "ba-twarz"), title: "Twarz" }, { img: M("elift", "ba-policzek"), title: "Policzek i owal" },
    { img: "/media/zabiegi/nmf/ba-twarz.jpg", title: "Cała twarz" },
    { img: "/media/zabiegi/neolift/ba-owal.jpg", title: "Owal i policzki" },
    { img: "/media/zabiegi/neolift/ba-twarz.jpg", title: "Twarz en face" },
    { img: "/media/zabiegi/storzf/ba-profil.jpg", title: "Owal twarzy" },
  ],
  how: { art: "care", variant: "lpg", intro: "Kosmetolog prowadzi po twarzy, szyi i dekolcie głowicę LPG z rolkami, które ujmują i rolują skórę.", lead: "Mechaniczna stymulacja pobudza fibroblasty do produkcji kolagenu i elastyny. Poprawia też krążenie i odpływ limfy, więc skóra jest lepiej dotleniona.", points: ["Bez igieł i bez bólu", "Twarz, szyja i dekolt", "Pełny efekt po kilku tygodniach"] },
  visit: [
    { k: "Przed", title: "Oczyszczenie", txt: "Oczyszczamy skórę i wybieramy program.", img: M("elift", "v-oczyszczanie") },
    { k: "Etap 1", title: "Endermolift", txt: "Głowica LPG pracuje na twarzy, szyi i dekolcie.", img: M("elift", "v-zabieg") },
    { k: "Etap 2", title: "Po zabiegu", txt: "Skóra rozświetlona, wracasz do zajęć.", img: M("elift", "v-po") },
  ],
  series: SER("lines", "Skóra rozświetlona i dotleniona.", "Owal wyraźniejszy, skóra jędrniejsza.", "Napięta skóra i wymodelowany owal."),
  device: { name: "LPG Alliance", img: M("elift", "sprzet"), txt: "Francuskie urządzenie do endermologii. Na twarzy pracuje mniejszą głowicą z dwiema rolkami.", chips: ["Endermologia", "Kolagen i elastyna", "Drenaż"] },
  safety: { no: DEVICE_NO, prep: ["Przyjdź bez makijażu albo zmyjemy go na miejscu", "Wypij szklankę wody po zabiegu"] },
  price: { from: "od 250 zł", note: "Program dobieramy na konsultacji.", list: [["Ujędrniający", "250 zł"], ["Rzeźbiący owal twarzy", "250 zł"], ["Pobudzający skórę", "300 zł"], ["Dekolt i biust", "250 zł"]] },
  knowledge: { lead: "Fakty z badań nad stymulacją mechaniczną twarzy.", list: [
    { stat: { v: "24 zabiegi", l: "w 8 tygodni zmniejszyły opadanie skóry twarzy" }, q: "Czy masaż urządzeniem ujędrnia twarz?", a: ["W badaniu z losowym przydziałem mechaniczna stymulacja twarzy wyraźnie poprawiła napięcie skóry w porównaniu z drugą, nieleczoną stroną."], src: [{ label: "Mécano-Stimulation of the skin, Clin Interv Aging 2015", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4321566/" }] },
    { stat: { v: "Więcej kolagenu", l: "elastyny i kwasu hialuronowego po serii" }, q: "Co dzieje się w skórze?", a: ["Badanie wycinków pokazało po stronie zabiegowej więcej kolagenu typu I, elastyny i kwasu hialuronowego. Fibroblasty pracowały aktywniej."], src: [{ label: "Mécano-Stimulation of the skin, Clin Interv Aging 2015", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4321566/" }] },
  ] },
  related: [CARE_REL.storz, CARE_REL.neo, CARE_REL.kobido],
  who: CARE_WHO,
  faq: [
    { q: "Czym jest Endermolift?", a: "Liftingiem twarzy bez igieł, wykonywanym urządzeniem LPG Alliance." },
    { q: "Czy boli?", a: "Nie. Zabieg przypomina delikatny masaż." },
    { q: "Na jakie problemy pomaga?", a: "Na utratę jędrności, opadający owal, obniżone napięcie skóry i zmęczoną cerę." },
    { q: "Kiedy widać efekty?", a: "Skóra jest rozświetlona po pierwszym zabiegu, a ujędrnienie buduje się w kolejnych tygodniach." },
    { q: "Ile zabiegów potrzebuję?", a: "Najlepiej działa seria dobrana na konsultacji." },
    FAQ_EFFECT("Kilka miesięcy po serii. Zabiegi przypominające pomagają go utrzymać."),
  ],
};

export const NEOLIFT: Treatment = {
  slug: "neolift", ...CARE_CAT, name: "NeoLift", nameEm: "Fusion Therapy",
  promise: "Zabieg liftingujący, który łączy kilka technologii w jednym protokole. Energia dociera w głąb skóry i pobudza ją do produkcji kolagenu i elastyny.",
  video: { title: "", poster: M("neolift", "film"), dur: "" },
  facts: [{ k: "Odczucia", v: "bezbolesny" }, { k: "Rekonwalescencja", v: "bez przerwy" }, { k: "Efekt", v: "narasta tygodniami" }, { k: "Cena", v: "450 zł" }],
  problemsLead: "NeoLift jest dla skóry dojrzałej i wiotczejącej.",
  problems: [
    { name: "Utrata jędrności", img: M("neolift", "p-jedrnosc"), txt: "Skóra traci napięcie i sprężystość." },
    { name: "Opadający owal", img: M("neolift", "p-owal"), txt: "Linia żuchwy i szyi traci wyrazistość." },
    { name: "Zmarszczki", img: M("neolift", "p-zmarszczki"), txt: "Linie na czole, wokół oczu i ust." },
    { name: "Cera dojrzała", img: M("neolift", "p-dojrzala"), txt: "Skóra cieńsza, wiotka i gorzej nawilżona." },
  ],
  ba: [
    { img: M("neolift", "ba-twarz"), title: "Twarz" }, { img: M("neolift", "ba-owal"), title: "Owal i policzki" },
    { img: "/media/zabiegi/storzf/ba-profil.jpg", title: "Owal twarzy" },
  ],
  how: { art: "care", variant: "neo", intro: "Kosmetolog prowadzi po twarzy głowicę urządzenia. Protokół łączy kilka technologii w jednym zabiegu.", lead: "Energia ogrzewa głębsze warstwy skóry i pobudza fibroblasty do produkcji kolagenu i elastyny. Skóra stopniowo gęstnieje, a owal staje się wyraźniejszy.", points: ["Bez nakłuwania i bez bólu", "Kilka technologii w jednym zabiegu", "Efekt narasta przez kolejne tygodnie"] },
  visit: [
    { k: "Przed", title: "Konsultacja", txt: "Oceniamy skórę i ustalamy plan zabiegów.", img: M("neolift", "v-konsultacja") },
    { k: "Etap 1", title: "NeoLift", txt: "Głowica pracuje na twarzy po oczyszczeniu skóry.", img: M("neolift", "v-zabieg") },
    { k: "Etap 2", title: "Po zabiegu", txt: "Wracasz do swoich zajęć od razu.", img: M("neolift", "v-po") },
  ],
  series: SER("lines", "Skóra napięta i rozświetlona.", "Kolagen się odbudowuje.", "Jędrniejsza skóra, wyraźny owal.", [["Seria", "dobrana na konsultacji"]], "Kolagen powstaje stopniowo, dlatego pełny efekt widać kilka tygodni po serii."),
  device: { name: "NeoLift Fusion Therapy", img: M("neolift", "sprzet"), txt: "Protokół liftingujący, który łączy kilka technologii pracujących na różnych warstwach skóry.", chips: ["Lifting bez igieł", "Kolagen i elastyna", "Owal twarzy"] },
  safety: { no: DEVICE_NO, prep: ["Przyjdź bez makijażu albo zmyjemy go na miejscu", "Powiedz nam o wypełniaczach i nićach w okolicy zabiegu"] },
  price: { from: "450 zł", note: "Cena za zabieg na twarz. Serię dobieramy na konsultacji.", list: [["Twarz", "450 zł"]] },
  knowledge: { lead: "Fakty o liftingu ciepłem.", list: [
    { stat: { v: "Około 50%", l: "poprawy utrzymywało się pół roku po zabiegach" }, q: "Jak długo trzyma efekt?", a: ["W badaniu zabiegów ujędrniających twarz ciepłem około połowa poprawy utrzymywała się po 6 miesiącach, a 30–50% po roku."], src: [{ label: "Facial tightening with radiofrequency, J Drugs Dermatol 2012", href: "https://pubmed.ncbi.nlm.nih.gov/23135076/" }] },
    { stat: { v: "Ciepło", l: "obkurcza włókna i uruchamia produkcję kolagenu" }, q: "Skąd efekt liftingu?", a: ["Kontrolowane podgrzanie skóry od razu obkurcza włókna kolagenu, a potem pobudza powstawanie nowego. Skóra staje się napięta i bardziej elastyczna."], src: [{ label: "Radiofrequency in esthetic dermatology, J Cosmet Dermatol 2020", href: "https://pubmed.ncbi.nlm.nih.gov/31691477/" }] },
  ] },
  related: [CARE_REL.storz, CARE_REL.elift, CARE_REL.kobido],
  who: CARE_WHO,
  faq: [
    { q: "Czym jest NeoLift Fusion Therapy?", a: "Zabiegiem liftingującym, który łączy kilka technologii w jednym protokole." },
    { q: "Czy boli?", a: "Nie. Nie wymaga też rekonwalescencji." },
    { q: "Na jakie problemy pomaga?", a: "Na utratę jędrności, opadający owal, obniżone napięcie i zmarszczki." },
    { q: "Ile zabiegów potrzebuję?", a: "Zalecamy serię dobraną na konsultacji." },
    { q: "Kiedy widać efekty?", a: "Efekty budują się w kolejnych tygodniach." },
    FAQ_EFFECT("Kilka miesięcy po serii. Zabiegi przypominające pomagają go utrzymać."),
  ],
};

export const DERMO_DETECTOR: Treatment = {
  slug: "analiza-skory", ...CARE_CAT, name: "Analiza skóry", nameEm: "Dermo Detector",
  promise: "Analizator skóry z AI robi serię zdjęć twarzy w różnym świetle. Pokazuje nawilżenie, przebarwienia, naczynka, pory i zmarszczki, a kosmetolog układa na tej podstawie plan pielęgnacji.",
  video: { title: "", poster: M("dermo", "film"), dur: "" },
  facts: [{ k: "Czas", v: "kilkanaście minut" }, { k: "Odczucia", v: "tylko zdjęcia" }, { k: "Wynik", v: "raport i plan" }, { k: "Cena", v: "od 299 zł" }],
  problemsTitle: ["Co", "sprawdzamy"],
  problemsLead: "Analiza pokazuje też to, czego nie widać w lustrze.",
  problems: [
    { name: "Nawilżenie", img: M("dermo", "p-nawilzenie"), txt: "Ile wody jest w naskórku." },
    { name: "Przebarwienia", img: M("dermo", "p-przebarwienia"), txt: "Także te ukryte pod powierzchnią." },
    { name: "Naczynka i rumień", img: M("dermo", "p-naczynka"), txt: "Zaczerwienienia i rozszerzone naczynka." },
    { name: "Pory i zmarszczki", img: M("dermo", "p-pory"), txt: "Struktura i gładkość skóry." },
  ],
  ba: [],
  how: { art: "care", variant: "scan", intro: "Siadasz przed urządzeniem, które robi serię zdjęć twarzy w świetle dziennym, spolaryzowanym i UV.", lead: "Program porównuje zdjęcia i zaznacza problemy skóry na mapie twarzy. Kosmetolog omawia z Tobą wynik i dobiera zabiegi oraz pielęgnację domową.", points: ["Bezbolesne zdjęcia", "Raport z mapą skóry", "Punkt odniesienia do oceny efektów"] },
  visit: [
    { k: "Etap 1", title: "Zdjęcia", txt: "Seria zdjęć twarzy w różnym świetle.", img: M("dermo", "v-zdjecia") },
    { k: "Etap 2", title: "Raport", txt: "AI ocenia skórę i przygotowuje raport.", img: M("dermo", "v-raport") },
    { k: "Etap 3", title: "Plan", txt: "Omawiamy wynik i ustalamy plan zabiegów.", img: M("dermo", "v-plan") },
  ],
  series: { swatch: "tone", note: "Analizę powtarzamy co kilka miesięcy, żeby porównać zdjęcia i zaktualizować plan.", title: "Analiza krok po kroku",
    steps: [{ k: "Pierwsza analiza", when: "start", txt: "Mapa skóry i plan pielęgnacji.", lvl: 1 }, { k: "W trakcie serii", when: "co kilka miesięcy", txt: "Porównujemy zdjęcia i korygujemy plan.", lvl: .55 }, { k: "Po serii", when: "na koniec", txt: "Widzisz zmiany w liczbach i na zdjęciach.", lvl: .2 }],
    packs: [["Pierwszy zabieg", "w pakiecie z analizą"]] },
  device: { name: "Dermo Detector AI Pro", img: M("dermo", "sprzet"), txt: "Analizator skóry, który robi zdjęcia w kilku rodzajach światła i ocenia je algorytmem AI.", chips: ["Zdjęcia w różnym świetle", "Mapa skóry", "Raport"] },
  safety: { no: ["Analiza nie ma przeciwwskazań. To tylko zdjęcia twarzy."], prep: ["Przyjdź bez makijażu albo zmyjemy go na miejscu", "Nie nakładaj kremu tuż przed analizą", "Weź listę kosmetyków, których używasz"] },
  price: { from: "od 299 zł", note: "Analiza jest pierwszym krokiem przed serią zabiegów.", list: [["Konsultacja + analiza skóry 3D", "299 zł"], ["Konsultacja + analiza 3D + pierwszy zabieg", "549 zł"]] },
  knowledge: { lead: "Fakty o analizie skóry na zdjęciach.", list: [
    { stat: { v: "8 cech", l: "skóry analizowanych osobno, m.in. plamy, pory i zmarszczki" }, q: "Co dokładnie jest mierzone?", a: ["Analizatory oceniają osobno m.in. plamy, zmarszczki, strukturę, pory i przebarwienia widoczne w UV. Dzięki temu po serii zabiegów widać, co się zmieniło."], src: [{ label: "Validation of a skin analysis camera, GMS IPRS 2022", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9175133/" }] },
    { stat: { v: "Więcej niż w lustrze", l: "analizator pokazuje cechy skóry niewidoczne gołym okiem" }, q: "Co daje analiza zamiast oglądania skóry?", a: ["W badaniu precyzji analizatora skóry powtarzane zdjęcia nie różniły się istotnie, a urządzenie uwidaczniało cechy skóry, których nie widać gołym okiem."], src: [{ label: "Precision of a complexion analysis camera, GMS IPRS 2022", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9762175/" }] },
  ] },
  related: [CARE_REL.geneo, CARE_REL.nmf, CARE_REL.oxy],
  who: CARE_WHO,
  faq: [
    { q: "Czym jest Dermo Detector?", a: "Analizatorem skóry z AI. Na podstawie zdjęć dobieramy pielęgnację i zabiegi." },
    { q: "Czy analiza boli?", a: "Nie. To tylko zdjęcia twarzy." },
    { q: "Po co robić analizę?", a: "Żeby trafniej dobrać zabiegi i porównywać efekty na zdjęciach w tym samym świetle." },
    { q: "Jak często ją powtarzać?", a: "Co kilka miesięcy, żeby śledzić postępy i aktualizować plan." },
    { q: "Ile kosztuje?", a: "Konsultacja z analizą 299 zł, w pakiecie z pierwszym zabiegiem 549 zł." },
    { q: "Jak długo utrzymuje się efekt?", a: "Analiza nie jest zabiegiem, tylko punktem wyjścia. Efekt zależy od dobranego planu i regularności." },
  ],
};

/* ── Leczenie wypadających włosów: Dr Cyj Hair Filler + LED, trychopigmentacja (ceny ze starej podstrony, 12.2026). ── */
const LW = "/leczenie-wypadajacych-wlosow";
const HAIR_CAT = { cat: "Leczenie wypadających włosów", catHref: LW };
const HAIR_REL = {
  cyj: { name: "Dr Cyj Hair Filler z LED", for: "Wypadanie i osłabienie włosów", img: M("cyj", "v-zabieg"), href: `${LW}/dr-cyj` },
  trycho: { name: "Trychopigmentacja", for: "Optyczne zagęszczenie", img: M("trycho", "v-projekt"), href: `${LW}/trychopigmentacja` },
  mezo: { name: "Mezoterapia igłowa", for: "Witaminy dla skóry głowy", img: "/media/kategorie/wlosy/mezo.jpg", href: "/kosmetologia-estetyczna/mezoterapia-iglowa" },
  osocze: { name: "Osocze i fibryna", for: "Czynniki wzrostu z Twojej krwi", img: "/media/stills/vid-osocze.jpg", href: "/kosmetologia-estetyczna/osocze-i-fibryna" },
  karbo: { name: "Karboksyterapia", for: "Lepsze ukrwienie skóry głowy", img: "/media/kategorie/wlosy/karbo.jpg", href: "/kosmetologia-estetyczna/karboksyterapia" },
};

export const DR_CYJ: Treatment = {
  slug: "dr-cyj", ...HAIR_CAT, name: "Dr Cyj", nameEm: "Hair Filler",
  promise: "Kuracja na wypadanie włosów: peptydy i kwas hialuronowy podane w skórę głowy, a na koniec lampa LED. Wzmacnia cebulki, hamuje wypadanie i przyspiesza odrost.",
  video: { title: "Dr Cyj Hair Filler", poster: M("cyj", "film"), dur: "0:27" },
  facts: [{ k: "Dla kogo", v: "kobiety i mężczyźni" }, { k: "Odczucia", v: "krótkie ukłucia" }, { k: "Rekonwalescencja", v: "bez przerwy" }, { k: "Seria", v: "kilka zabiegów" }],
  problemsLead: "Kuracja sprawdza się przy wypadaniu z różnych przyczyn: hormonalnych, po stresie, przy złej diecie, częstym farbowaniu i niewłaściwej pielęgnacji.",
  problems: [
    { name: "Przerzedzone włosy", img: M("cyj", "p-przerzedzenie"), txt: "Prześwitująca skóra głowy, szerszy przedziałek." },
    { name: "Zakola", img: M("cyj", "p-zakola"), txt: "Cofająca się linia włosów nad skroniami." },
    { name: "Nadmierne wypadanie", img: M("cyj", "p-wypadanie"), txt: "Więcej włosów na szczotce po stresie, chorobie lub porodzie." },
    { name: "Osłabione włosy", img: M("cyj", "p-oslabione"), txt: "Cienkie, łamliwe włosy bez objętości." },
  ],
  ba: [{ img: M("cyj", "ba-glowa"), title: "Linia włosów", tb: true }],
  how: { art: "care", variant: "cyj", intro: "Specjalistka podaje preparat Dr Cyj Hair Filler drobnymi wkłuciami w skórę głowy, a na koniec naświetla ją lampą LED.", lead: "Peptydy pobudzają cebulki do wzrostu, a kwas hialuronowy nawilża skórę głowy. Światło LED poprawia ukrwienie, więc cebulki dostają więcej składników odżywczych.", points: ["Peptydy i kwas hialuronowy", "Lampa LED na koniec", "Efekt po serii, w miarę odrastania włosów"] },
  visit: [
    { k: "Przed", title: "Konsultacja", txt: "Oglądamy skórę głowy, pytamy o przyczyny wypadania i ustalamy plan.", img: M("cyj", "v-konsultacja") },
    { k: "Etap 1", title: "Hair Filler", txt: "Preparat trafia drobnymi wkłuciami w skórę głowy.", img: M("cyj", "v-zabieg") },
    { k: "Etap 2", title: "Lampa LED", txt: "Światło poprawia ukrwienie skóry głowy.", img: M("cyj", "v-led") },
  ],
  series: { swatch: "hair", note: "Najpierw słabnie wypadanie, potem pojawiają się nowe włosy. Liczbę zabiegów i odstępy ustalamy na konsultacji.", title: "Efekt buduje seria",
    steps: [{ k: "Pierwsze zabiegi", when: "start", txt: "Skóra głowy odżywiona, cebulki pobudzone.", lvl: 1 }, { k: "W trakcie serii", when: "po kilku tygodniach", txt: "Mniej włosów wypada.", lvl: .55 }, { k: "Po serii", when: "po kilku miesiącach", txt: "Nowe, mocniejsze włosy.", lvl: .2 }],
    packs: [["Seria", "dobrana na konsultacji"]] },
  device: { name: "Dr Cyj Hair Filler", img: M("cyj", "sprzet"), txt: "Koreański preparat do skóry głowy z peptydami i kwasem hialuronowym. Łączymy go z naświetlaniem lampą LED.", chips: ["Peptydy", "Kwas hialuronowy", "Lampa LED"] },
  safety: { no: ["Ciąża i karmienie piersią", "Stany zapalne i infekcje skóry głowy", "Zaburzenia krzepnięcia i leki przeciwzakrzepowe", "Choroby nowotworowe", "Uczulenie na składniki preparatu"], prep: ["Przyjdź z czystymi włosami, bez kosmetyków do stylizacji", "Weź wyniki badań, jeśli je masz, np. morfologię i tarczycę", "Po zabiegu nie myj włosów do następnego dnia"] },
  price: { from: "Wycena na konsultacji", note: "Cenę serii ustalamy na konsultacji, zależnie od nasilenia wypadania i liczby zabiegów.", list: [] },
  knowledge: { lead: "Fakty o tym, jak rosną i wypadają włosy.", list: [
    { stat: { v: "1 cm", l: "tyle miesięcznie rośnie włos" }, q: "Dlaczego na efekt trzeba poczekać?", a: ["Nowe włosy potrzebują kilku miesięcy, żeby było je widać. Dlatego efekty oceniamy po serii, na zdjęciach w tym samym świetle."], src: [{ label: "American Family Physician, 2009", href: "https://www.aafp.org/pubs/afp/issues/2009/0815/p373.html" }] },
    { stat: { v: "50–100", l: "włosów dziennie wypada zdrowej osobie" }, q: "Kiedy wypadanie to problem?", a: ["Jeśli przez kilka tygodni na szczotce i poduszce jest wyraźnie więcej włosów niż zwykle, warto sprawdzić przyczynę i zadziałać, zanim włosy się przerzedzą."], src: [{ label: "American Academy of Dermatology", href: "https://www.aad.org/public/diseases/hair-loss/insider/shedding" }] },
  ] },
  related: [HAIR_REL.mezo, HAIR_REL.osocze, HAIR_REL.trycho],
  who: { name: "Zespół Privé", role: "Magistrowie kosmetologii", img: "/media/team/julia.jpg" },
  faq: [
    { q: "Czym jest Dr Cyj Hair Filler?", a: "Preparatem z peptydami i kwasem hialuronowym, który podajemy w skórę głowy, żeby wzmocnić cebulki i zahamować wypadanie." },
    { q: "Dla kogo jest ta kuracja?", a: "Dla kobiet i mężczyzn z łysieniem androgenowym i wypadaniem po stresie, przy złej diecie, częstym farbowaniu lub złej pielęgnacji." },
    { q: "Czy zabieg boli?", a: "Czujesz krótkie ukłucia. Większość osób dobrze znosi zabieg." },
    { q: "Po co lampa LED?", a: "Światło poprawia ukrwienie skóry głowy i wspiera działanie preparatu." },
    { q: "Ile zabiegów potrzebuję?", a: "Zwykle serię kilku zabiegów. Liczbę i odstępy ustalamy na konsultacji." },
    FAQ_EFFECT("Nowe włosy zostają, ale przyczyna wypadania może wrócić. Dlatego po serii warto robić zabiegi przypominające i dbać o skórę głowy."),
  ],
};

export const TRYCHOPIGMENTACJA: Treatment = {
  slug: "trychopigmentacja", ...HAIR_CAT, name: "Trychopigmentacja", nameEm: "skóry głowy",
  promise: "Mikropigmentacja skóry głowy. Drobne punkty pigmentu imitują mieszki włosowe, więc fryzura wygląda na gęstszą, a blizny i prześwity znikają z oczu.",
  video: { title: "", poster: M("trycho", "film"), dur: "" },
  facts: [{ k: "Sesje", v: "kilka spotkań" }, { k: "Trwałość", v: "zwykle kilka lat" }, { k: "Dla kogo", v: "kobiety i mężczyźni" }, { k: "Cena", v: "od 600 zł" }],
  problemsLead: "Trychopigmentacja nie sprawia, że włosy odrastają. Optycznie zagęszcza fryzurę i maskuje to, co przeszkadza.",
  problems: [
    { name: "Przerzedzone włosy", img: M("trycho", "p-przerzedzenie"), txt: "Także u kobiet: przedziałek i szczyt głowy." },
    { name: "Zakola", img: M("trycho", "p-zakola"), txt: "Odtworzenie linii włosów." },
    { name: "Blizny po przeszczepie", img: M("trycho", "p-blizny"), txt: "Blizny po FUE i FUT, także po urazach." },
    { name: "Łysienie", img: M("trycho", "p-szczyt"), txt: "Efekt krótko ogolonej głowy." },
  ],
  ba: [],
  how: { art: "care", variant: "smp", intro: "Specjalistka wprowadza pigment tuż pod powierzchnię skóry głowy w postaci drobnych punktów.", lead: "Punkty imitują krótko obcięte włosy i zmniejszają kontrast między skórą a włosami. Kolor, gęstość i linię włosów projektujemy pod Twoje rysy, odcień skóry i siwiznę.", points: ["Projekt linii włosów na konsultacji", "Pigment dobrany do siwych włosów", "Kilka sesji, efekt buduje się stopniowo"] },
  visit: [
    { k: "Przed", title: "Konsultacja i projekt", txt: "Projektujemy linię włosów, kolor i gęstość pigmentu.", img: M("trycho", "v-konsultacja") },
    { k: "Sesje", title: "Pigmentacja", txt: "Pigment wprowadzamy w kilku spotkaniach.", img: M("trycho", "v-projekt") },
    { k: "Po", title: "Gojenie", txt: "Skóra jest przez kilka dni zaczerwieniona i wrażliwa. Dostajesz zalecenia.", img: M("trycho", "v-efekt") },
  ],
  series: { swatch: "dots", note: "Efekt widać po pierwszej sesji, a pełną gęstość budujemy w kolejnych.", title: "Efekt buduje się w sesjach",
    steps: [{ k: "Pierwsza sesja", when: "start", txt: "Podstawowa warstwa punktów.", lvl: 1 }, { k: "Kolejne sesje", when: "po zagojeniu", txt: "Zagęszczenie i korekta koloru.", lvl: .55 }, { k: "Efekt", when: "po serii", txt: "Naturalnie gęstsza fryzura.", lvl: .2 }],
    packs: [["Sesje", "kilka spotkań"]] },
  device: { name: "Mikropigmentacja", img: M("trycho", "sprzet"), txt: "Pigment wprowadzamy cienką igłą tuż pod powierzchnię skóry. Kolor dobieramy do włosów i odcienia skóry.", chips: ["Punkty pigmentu", "Projekt linii włosów", "Kolor pod siwiznę"] },
  safety: { no: ["Ciąża i karmienie piersią", "Stany zapalne i infekcje skóry głowy", "Świeże blizny i rany (najpierw muszą się zagoić)", "Skłonność do bliznowców", "Zaburzenia krzepnięcia"], prep: ["Po przeszczepie zabieg planujemy dopiero po zagojeniu", "Przez kilka dni po sesji nie myj głowy i unikaj potu", "Chroń skórę głowy przed słońcem, żeby pigment wolniej bladł"] },
  price: { from: "od 600 zł", note: "Cena zależy od obszaru, stopnia przerzedzenia i liczby sesji.", list: [
    ["Konsultacja i projekt", "150 zł"], ["Niewielka blizna", "od 600 zł"], ["Blizny po FUE", "900–1400 zł"], ["Blizna FUT/STRIP", "1200–1700 zł"],
    ["Zakola lub korekta linii", "1400–1700 zł"], ["Szczyt głowy lub przedziałek", "1500–2000 zł"], ["Zakola i szczyt", "2700–3400 zł"],
    ["Około 3/4 głowy", "3900–4700 zł"], ["Cała głowa", "5500–6200 zł"], ["Zagęszczenie u kobiet", "1500–2700 zł"],
  ] },
  knowledge: { lead: "Fakty o mikropigmentacji skóry głowy.", list: [
    { stat: { v: "4,8 na 5", l: "średnia ocena zadowolenia w badaniu 80 osób" }, q: "Czy efekt wygląda naturalnie?", a: ["W badaniu 80 mężczyzn z łysieniem średnia ocena zadowolenia wyniosła 4,8 na 5. Nikt nie zgłosił, że inni zauważyli pigmentację."], src: [{ label: "Scalp micropigmentation for shaved hairstyle, 2020", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7379942/" }] },
    { stat: { v: "Bez operacji", l: "ukrywa prześwity, blizny i łysienie" }, q: "Komu pomaga trychopigmentacja?", a: ["Lekarze opisują ją jako bezoperacyjny sposób na ukrycie łysienia, prześwitów i blizn po przeszczepach. Zadowolenie osób po zabiegu jest wysokie."], src: [{ label: "Scalp micropigmentation, J Clin Aesthet Dermatol 2015", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4382144/" }] },
    { stat: { v: "Minimalne blaknięcie", l: "po średnio 20 miesiącach obserwacji" }, q: "Jak długo utrzymuje się pigment?", a: ["W badaniu 22 osób po trzech sesjach i poprawce pigment blaknął minimalnie przez średnio 20 miesięcy obserwacji."], src: [{ label: "Scalp micropigmentation, J Craniofac Surg 2021", href: "https://pubmed.ncbi.nlm.nih.gov/33181616/" }] },
  ] },
  related: [HAIR_REL.cyj, HAIR_REL.mezo, HAIR_REL.osocze],
  who: { name: "Zespół Privé", role: "Specjalistki trychopigmentacji", img: "/media/team/julia.jpg" },
  faq: [
    { q: "Czy to tatuaż?", a: "Nie klasyczny. Pigment trafia płycej, a punkty są drobne i imitują krótkie włosy." },
    { q: "Czy włosy odrosną?", a: "Nie. Trychopigmentacja optycznie zagęszcza fryzurę, ale nie pobudza wzrostu włosów." },
    { q: "Czy wygląda naturalnie?", a: "Tak, jeśli projekt jest dobrany do rysów, koloru skóry i włosów. Uwzględniamy też siwiznę." },
    { q: "Czy można zrobić ją po przeszczepie?", a: "Tak, po zagojeniu i ocenie blizny." },
    { q: "Ile sesji potrzebuję?", a: "Zwykle kilka, zależnie od powierzchni, skóry i oczekiwanej gęstości." },
    FAQ_EFFECT("Zwykle kilka lat. Pigment stopniowo blednie, a tempo zależy od skóry, pielęgnacji i słońca. Odświeżenie przywraca efekt."),
  ],
};
