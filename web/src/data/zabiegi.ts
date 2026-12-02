/** Podstrony zabiegów — jeden szablon (src/components/zabieg/TreatmentPage.tsx), treść tutaj.
    Treść oparta na obecnej podstronie prive-club.pl (12.2026): sprzęt, obszary, dwa etapy z maską, pakiety, ceny, FAQ.
    Do potwierdzenia przez salon: odstępy między zabiegami i lista przeciwwskazań (na starej stronie ich nie ma). */
export type Treatment = {
  slug: string; cat: string; catHref: string;
  name: string; nameEm: string; promise: string;
  video: { title: string; poster: string; dur: string };
  facts: { k: string; v: string; todo?: boolean }[];
  problemsLead: string;
  problems: { name: string; img: string; txt: string }[];
  ba: { img: string; title: string }[];
  how: { intro: string; lead: string; points: string[] };
  visit: { k: string; title: string; txt: string; img: string }[];
  series: { note: string; title: string; steps: { k: string; when: string; txt: string; lvl: number }[]; packs: [string, string][] };
  device: { name: string; img: string; txt: string; chips: string[] };
  safety: { no: string[]; prep: string[] };
  price: { from: string; note: string; list: [string, string][] };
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
    { img: "/media/zabiegi/naczynka/ba-rumien.jpg", title: "Rumień na policzkach" },
    { img: "/media/zabiegi/naczynka/ba-tradzik-rozowaty.jpg", title: "Skóra naczynkowa" },
  ],
  how: {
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
  who: { name: "Julia Płackowska", role: "Specjalistka laseroterapii", img: "/media/team/julia.jpg" },
  faq: [
    { q: "Czy zabieg boli?", a: "Zabieg jest prawie bezbolesny. Czujesz lekkie ciepło w miejscu błysku, a na koniec maska koi skórę." },
    { q: "Ile zabiegów potrzebuję?", a: "Zwykle kilka. Liczbę dobieramy po ocenie skóry, zależy od nasilenia zmian i miejsca. Dlatego proponujemy pakiety 3 i 5 zabiegów." },
    { q: "Czy naczynka wrócą?", a: "Zamknięte naczynko nie wraca w tym samym miejscu. Z czasem mogą pojawić się nowe, dlatego co jakiś czas warto zrobić zabieg przypominający." },
    { q: "Czy mogę zrobić zabieg latem?", a: "Tak, jeśli skóra nie jest świeżo opalona. Po zabiegu chroń ją filtrem SPF." },
    { q: "Ile kosztuje zabieg?", a: "Od 249 zł za pojedyncze naczynko do 499 zł za twarz, szyję lub dekolt. W pakiecie 3 zabiegów płacisz 20% mniej, w pakiecie 5 zabiegów 25% mniej." },
  ],
};
