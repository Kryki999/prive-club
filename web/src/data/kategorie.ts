/** Strony działów (kategorie zabiegów) — jeden szablon (src/components/zabieg/CategoryPage.tsx), treść tutaj.
    Laseroterapia: zabiegi, urządzenia i ceny z obecnych podstron prive-club.pl (12.2026). */
const OLD = "https://prive-club.pl";

export type Peel = { name: string; href: string; from: string; acids: string; goals: string[]; sensitive: boolean; summer?: boolean; flake: string };
export type Feature =
  | { kind: "devices"; title: [string, string]; lead: string;
      rows: { id: "wave" | "cavi" | "lpg" | "co2"; name: string; full: string; href: string; img: string; from: string; zones: string[];
        how: string; feel: string; best: string; series: string; scene: string }[] }
  | { kind: "face"; title: [string, string]; lead: string;
      zones: { id: string; name: string; x: number; y: number; items: { name: string; hit: string; from?: string; href: string }[] }[];
      timeline: { title: [string, string]; lead: string; steps: { k: string; t: string; txt: string }[] } }
  | { kind: "peels"; title: [string, string]; lead: string;
      goals: { id: string; label: string }[]; peels: Peel[];
      };

export type Category = {
  name: string; nameEm: string; promise: string; scene: string;
  /** nazwa w ścieżce (domyślnie name) */
  crumb?: string;
  chips: { label: string; href: string }[];
  video: { title: string; poster: string; dur: string };
  facts: { k: string; v: string }[];
  items: { name: string; img: string; tags: string[]; from?: string; href: string; goals?: string[] }[];
  /** filtr nad karuzelą zabiegów (gdy zabiegów jest dużo); pozycje bez goals widać zawsze */
  filters?: string[];
  /** autorski element działu (zamiast wspólnej listy „targets”) */
  feature?: Feature;
  /** „Okiem kosmetologa” — krótkie artykuły z wiedzą, ze źródłami */
  knowledge?: { lead: string; list: { stat: { v: string; l: string }; q: string; a: string[]; src?: { label: string; href: string }[] }[] };
  /** „Jak to działa” z animacją (opcjonalne) */
  how?: { art: "hair" | "body" | "collagen" | "peel"; intro: string; lead: string; points: string[] };
  targets?: { title?: [string, string]; lead: string; list: { name: string; hit: string; tone: string }[] };
  visitLead?: string;
  /** blok „Gdy zabiegi to za mało” — przejście do innej firmy/strony (opcjonalne) */
  beyond?: { title: [string, string]; txt: string; btn: string; href: string; img: string };
  ba: { img: string; title: string; href: string }[];
  visit: { k: string; title: string; txt: string; img: string }[];
  devices: { name: string; img: string; txt: string; chips: string[] }[];
  safety: { no: string[]; prep: string[] };
  faq: { q: string; a: string }[];
};

export const LASER: Category = {
  name: "Laseroterapia", nameEm: "w Gdańsku",
  promise: "Zabiegi światłem na najczęstsze problemy skóry i zbędne owłosienie. Prawie bezboleśnie i bez przerwy w codziennym życiu.",
  scene: "laser",
  chips: [
    { label: "Naczynka", href: "/laseroterapia/zamykanie-naczynek" },
    { label: "Przebarwienia", href: `${OLD}/laseroterapia/usuwanie-przebarwien/` },
    { label: "Trądzik", href: `${OLD}/laseroterapia/laserowe-leczenie-tradziku-pospolitego-oraz-rozowatego/` },
    { label: "Oznaki starzenia", href: `${OLD}/laseroterapia/fotoodmladzanie/` },
    { label: "Owłosienie", href: `${OLD}/laseroterapia/depilacja-laserowa/` },
  ],
  video: { title: "Laseroterapia", poster: "/media/kategorie/laser/film.jpg", dur: "0:32" },
  facts: [
    { k: "Odczucia", v: "lekkie ciepło" },
    { k: "Seria", v: "pakiety do −25%" },
    { k: "Rekonwalescencja", v: "bez przerwy" },
    { k: "Cena", v: "od 199 zł" },
  ],
  items: [
    { name: "Zamykanie naczynek", img: "/media/cards/peelingi-laser.jpg", tags: ["Pajączki", "Rumień", "Kuperoza"], from: "od 249 zł", href: "/laseroterapia/zamykanie-naczynek" },
    { name: "Usuwanie przebarwień", img: "/media/kategorie/laser/przebarwienia.jpg", tags: ["Plamy słoneczne", "Dłonie", "Dekolt"], from: "od 199 zł", href: `${OLD}/laseroterapia/usuwanie-przebarwien/` },
    { name: "Trądzik i trądzik różowaty", img: "/media/kategorie/laser/tradzik.jpg", tags: ["Stany zapalne", "Rumień", "Plecy"], from: "od 199 zł", href: `${OLD}/laseroterapia/laserowe-leczenie-tradziku-pospolitego-oraz-rozowatego/` },
    { name: "Fotoodmładzanie", img: "/media/kategorie/laser/fotoodmladzanie.jpg", tags: ["Jędrność", "Koloryt", "Szyja"], from: "od 499 zł", href: `${OLD}/laseroterapia/fotoodmladzanie/` },
    { name: "Depilacja laserowa SHR", img: "/media/cards/depilacja.jpg", tags: ["Twarz", "Ciało", "Dla panów"], from: "od 199 zł", href: `${OLD}/laseroterapia/depilacja-laserowa/` },
  ],
  targets: {
    lead: "Światło trafia tylko w to, co ma odpowiedni barwnik lub strukturę. Dlatego jedno urządzenie, z innymi parametrami, pracuje nad różnymi problemami.",
    list: [
      { name: "Naczynka", hit: "barwnik krwi w naczynku", tone: "#c42b42" },
      { name: "Przebarwienia", hit: "melanina w plamie", tone: "#8a5a3c" },
      { name: "Trądzik", hit: "bakterie i stan zapalny", tone: "#e0708a" },
      { name: "Fotoodmładzanie", hit: "kolagen i elastyna", tone: "#d9b48f" },
      { name: "Depilacja", hit: "mieszek włosa", tone: "#2b2328" },
    ],
  },
  ba: [
    { img: "/media/zabiegi/naczynka/ba-pajaczki.jpg", title: "Naczynka", href: "/laseroterapia/zamykanie-naczynek" },
    { img: "/media/kategorie/laser/ba-przebarwienia.jpg", title: "Przebarwienia na dłoniach", href: `${OLD}/laseroterapia/usuwanie-przebarwien/` },
    { img: "/media/kategorie/laser/ba-tradzik.jpg", title: "Trądzik", href: `${OLD}/laseroterapia/laserowe-leczenie-tradziku-pospolitego-oraz-rozowatego/` },
    { img: "/media/kategorie/laser/ba-rumien.jpg", title: "Trądzik różowaty", href: `${OLD}/laseroterapia/laserowe-leczenie-tradziku-pospolitego-oraz-rozowatego/` },
    { img: "/media/kategorie/laser/ba-fotoodmladzanie.jpg", title: "Fotoodmładzanie", href: `${OLD}/laseroterapia/fotoodmladzanie/` },
  ],
  visit: [
    { k: "Przed", title: "Ocena skóry", txt: "Specjalistka ocenia skórę, dobiera zabieg i parametry, sprawdza przeciwwskazania.", img: "/media/diag/analiza.jpg" },
    { k: "W trakcie", title: "Zabieg", txt: "Okulary ochronne, żel i błyski głowicy. Czujesz tylko lekkie ciepło.", img: "/media/diag/zabieg.jpg" },
    { k: "Po", title: "Seria i efekt", txt: "Wracasz do swoich zajęć od razu. Efekt narasta z każdym zabiegiem serii.", img: "/media/zabiegi/naczynka/po.jpg" },
  ],
  devices: [
    { name: "E-Light IPL+RF", img: "/media/zabiegi/naczynka/sprzet.jpg", txt: "Światło IPL z radiofrekwencją. Zamykanie naczynek, przebarwienia, trądzik i fotoodmładzanie.", chips: ["Światło IPL", "Radiofrekwencja"] },
    { name: "SHR Epil Motion", img: "/media/cards/depilacja.jpg", txt: "Depilacja metodą stopniowego nagrzewania mieszków. Komfortowa, prawie bezbolesna.", chips: ["Depilacja", "Twarz i ciało"] },
  ],
  safety: {
    no: ["Ciąża i karmienie piersią", "Świeża opalenizna lub solarium", "Leki światłouczulające, np. retinoidy doustne", "Aktywne stany zapalne i infekcje w miejscu zabiegu", "Padaczka i choroby nowotworowe"],
    prep: ["Unikaj opalania przed zabiegiem", "Przyjdź bez makijażu w okolicy zabiegu", "Przed depilacją możesz golić, bez wosku i pęsety", "Po zabiegu chroń skórę filtrem SPF"],
  },
  knowledge: {
    lead: "Fakty z badań naukowych i z naszego gabinetu, na których opieramy zabiegi światłem.",
    list: [
      { stat: { v: "80%", l: "widocznych oznak starzenia twarzy to efekt słońca" }, q: "Słońce postarza skórę najbardziej", a: [
        "Promieniowanie UV odpowiada za większość widocznych zmian na twarzy: przebarwienia, naczynka, zmarszczki i nierówną fakturę. Właśnie na te zmiany działa światło IPL.",
      ], src: [{ label: "Flament i in., Clin Cosmet Investig Dermatol, 2013", href: "https://pubmed.ncbi.nlm.nih.gov/24101874/" }] },
      { stat: { v: "500–1200 nm", l: "zakres światła IPL, z którego filtrem wybieramy cel" }, q: "Jedno urządzenie, wiele problemów", a: [
        "Każda struktura w skórze pochłania inne światło: barwnik krwi w naczynku, melanina w plamie albo w mieszku włosa. Filtrem i parametrami kierujemy energię tylko w wybrany cel, a otaczająca skóra zostaje oszczędzona.",
      ], src: [{ label: "Goldberg, J Clin Aesthet Dermatol, 2012", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3390232" }] },
      { stat: { v: "4–6", l: "zabiegów depilacji co 4–6 tygodni to minimum" }, q: "Dlaczego depilacja to seria?", a: [
        "Światło działa tylko na włosy w fazie wzrostu, a w danej chwili jest w niej tylko część włosów. Kolejne zabiegi wyłapują następne. Efektem jest trwała redukcja owłosienia.",
      ], src: [{ label: "StatPearls: Laser Hair Removal, NCBI", href: "https://www.ncbi.nlm.nih.gov/books/NBK507861" }] },
      { stat: { v: "Co miesiąc", l: "kolejny zabieg na naczynka w badaniach nad IPL" }, q: "Naczynka znikają po serii", a: [
        "W badaniach naczynka i rumień zmniejszały się po serii zabiegów IPL wykonywanych w odstępach około miesiąca. Gdy z czasem pojawią się nowe, wystarczy pojedynczy zabieg.",
      ], src: [{ label: "IPL w zmianach naczyniowych, 2024", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10970793" }] },
    ],
  },
  faq: [
    { q: "Czy zabiegi laserem bolą?", a: "Są prawie bezbolesne. W miejscu błysku czujesz lekkie ciepło." },
    { q: "Czy potrzebuję przerwy po zabiegu?", a: "Nie. Wracasz do pracy i codziennych zajęć od razu." },
    { q: "Ile zabiegów potrzebuję?", a: "Zwykle serię. Liczbę dobieramy po ocenie skóry. Przy seriach proponujemy pakiety: 3 zabiegi taniej o 20%, 5 zabiegów taniej o 25%." },
    { q: "Czy mogę robić zabiegi latem?", a: "Tak, jeśli skóra nie jest świeżo opalona. Po zabiegu chroń ją filtrem SPF." },
    { q: "Nie wiem, który zabieg wybrać.", a: "Umów konsultację. Specjalistka oceni skórę i zaproponuje zabieg, który najlepiej odpowie na Twój problem." },
  ],
};

/** Leczenie wypadających włosów — zabiegi z obecnej strony prive-club.pl (12.2026): Dr Cyj Hair Filler (peptydy + kwas hialuronowy),
    mezoterapia igłowa, osocze i fibryna, Dermapen 4.0 z egzosomami, karboksyterapia, trychopigmentacja (ceny z jej podstrony).
    Przeszczepy wykonuje osobna klinika: Hair Clinic Privé (hairclinicprive.pl).
    Do potwierdzenia przez salon: przeciwwskazania, przygotowanie, liczba zabiegów w serii. */
export const HAIRLOSS: Category = {
  name: "Leczenie wypadających", nameEm: "włosów", crumb: "Leczenie wypadających włosów",
  promise: "Zabiegi, które wzmacniają cebulki i pobudzają odrost. Dla kobiet i mężczyzn, przy przerzedzeniu, wypadaniu po stresie i łysieniu androgenowym.",
  scene: "wlosy",
  chips: [],
  video: { title: "Leczenie wypadających włosów", poster: "/media/stills/vid-mezoterapia-glowy.jpg", dur: "0:40" },
  facts: [
    { k: "Dla kogo", v: "kobiety i mężczyźni" },
    { k: "Metody", v: "6 rozwiązań" },
    { k: "Seria", v: "kilka zabiegów" },
    { k: "Rekonwalescencja", v: "bez przerwy" },
  ],
  items: [
    { name: "Dr Cyj Hair Filler z LED", img: "/media/kategorie/wlosy/cyj.jpg", tags: ["Peptydy", "Kwas hialuronowy", "Lampa LED"], href: `${OLD}/leczenie-wypadajacych-wlosow/dr-cyj/` },
    { name: "Mezoterapia igłowa", img: "/media/kategorie/wlosy/mezo.jpg", tags: ["Witaminy", "Skóra głowy"], href: `${OLD}/kosmetologia-estetyczna/mezoterapia-iglowa/` },
    { name: "Osocze i fibryna", img: "/media/stills/vid-osocze.jpg", tags: ["Czynniki wzrostu", "Z Twojej krwi"], href: `${OLD}/kosmetologia-estetyczna/osocze-bogatoplytkowe/` },
    { name: "Dermapen 4.0 z egzosomami", img: "/media/cards/dermapen.jpg", tags: ["Mikronakłucia", "Egzosomy"], href: `${OLD}/kosmetologia-estetyczna/mezoterapia-mikroiglowa/` },
    { name: "Karboksyterapia", img: "/media/kategorie/wlosy/karbo.jpg", tags: ["CO₂", "Ukrwienie"], href: `${OLD}/kosmetologia-estetyczna/karboksyterapia/` },
    { name: "Trychopigmentacja", img: "/media/kategorie/wlosy/trycho.jpg", tags: ["Zagęszczenie", "Blizny po FUE"], from: "od 600 zł", href: `${OLD}/leczenie-wypadajacych-wlosow/trychopigmentacja-gdansk/` },
  ],
  how: {
    art: "hair",
    intro: "Włos rośnie z cebulki ukrytej w skórze głowy. Kiedy cebulka jest słabo odżywiona, włosy robią się cieńsze, krótsze i szybciej wypadają.",
    lead: "Zabiegi dostarczają składniki aktywne prosto do skóry głowy i pobudzają jej ukrwienie. Cebulka dostaje więcej tego, czego potrzebuje, a nowe włosy rosną grubsze i mocniejsze.",
    points: ["Działamy u źródła, w skórze głowy", "Metodę dobieramy do przyczyny wypadania", "Efekt widać po serii, w miarę odrastania włosów"],
  },
  targets: {
    title: ["Różne drogi do", "gęstszych włosów"],
    lead: "Każda metoda działa trochę inaczej. Często łączymy dwie, żeby szybciej osiągnąć efekt.",
    list: [
      { name: "Dr Cyj Hair Filler", hit: "peptydy i kwas hialuronowy przy cebulce", tone: "#6aa7a0" },
      { name: "Mezoterapia igłowa", hit: "witaminy i składniki aktywne", tone: "#f2c14e" },
      { name: "Osocze i fibryna", hit: "czynniki wzrostu z Twojej krwi", tone: "#c42b42" },
      { name: "Karboksyterapia", hit: "lepsze ukrwienie skóry głowy", tone: "#8fb3d9" },
      { name: "Dermapen 4.0", hit: "mikronakłucia i egzosomy", tone: "#b48cd1" },
      { name: "Trychopigmentacja", hit: "optyczne zagęszczenie pigmentem", tone: "#3b2a22" },
    ],
  },
  ba: [],
  visitLead: "Każdą serię zaczynamy od rozmowy i oceny skóry głowy. Efekty oceniamy po kilku miesiącach, bo tyle trwa odrost nowych włosów.",
  visit: [
    { k: "Przed", title: "Konsultacja", txt: "Rozmawiamy o przyczynach wypadania, oglądamy skórę głowy i dobieramy metodę.", img: "/media/kategorie/wlosy/konsultacja.jpg" },
    { k: "W trakcie", title: "Zabieg", txt: "Preparat trafia prosto w skórę głowy. Zabieg trwa kilkadziesiąt minut.", img: "/media/kategorie/wlosy/klinika.jpg" },
    { k: "Po", title: "Seria i efekt", txt: "Wracasz do swoich zajęć od razu. Kolejne zabiegi wzmacniają efekt.", img: "/media/kategorie/wlosy/efekt.jpg" },
  ],
  devices: [],
  safety: {
    no: ["Ciąża i karmienie piersią", "Stany zapalne i infekcje skóry głowy", "Zaburzenia krzepnięcia i leki przeciwzakrzepowe", "Choroby nowotworowe", "Uczulenie na składniki preparatu"],
    prep: ["Przyjdź z czystymi włosami, bez kosmetyków do stylizacji", "Weź wyniki badań, jeśli je masz, np. morfologię i tarczycę", "Po zabiegu nie myj włosów do następnego dnia", "Efekty oceniamy po serii, w miarę odrastania włosów"],
  },
  beyond: {
    title: ["Gdy zabiegi", "to za mało"],
    txt: "Przy zaawansowanym łysieniu sprawdzi się przeszczep włosów metodą FUE lub DHI. Wykonują go lekarze w Hair Clinic Privé w Gdańsku. Po przeszczepie możesz wrócić do nas na zabiegi wzmacniające i trychopigmentację.",
    btn: "Hair Clinic Privé",
    href: "https://hairclinicprive.pl/",
    img: "/media/kategorie/wlosy/trycho.jpg",
  },
  knowledge: {
    lead: "Fakty z badań naukowych i z naszego gabinetu o tym, jak rosną i wypadają włosy.",
    list: [
      { stat: { v: "3–6 mies.", l: "po tylu miesiącach badania potwierdziły gęstsze włosy po osoczu" }, q: "Osocze ma potwierdzone działanie", a: [
        "W metaanalizach badań klinicznych osocze bogatopłytkowe zwiększało gęstość włosów przy łysieniu androgenowym. Poprawę mierzono po 3 i po 6 miesiącach.",
      ], src: [{ label: "Metaanaliza RCT, J Cutan Med Surg, 2023", href: "https://pubmed.ncbi.nlm.nih.gov/37533146/" }, { label: "Metaanaliza, Aesthetic Plast Surg, 2023", href: "https://pubmed.ncbi.nlm.nih.gov/37644190/" }] },
      { stat: { v: "50–100", l: "włosów dziennie wypada zdrowej osobie" }, q: "Kiedy wypadanie to już problem?", a: [
        "Codzienna utrata 50–100 włosów to norma. Jeśli na szczotce i poduszce przez kilka tygodni jest ich wyraźnie więcej, warto sprawdzić przyczynę i zadziałać, zanim włosy się przerzedzą.",
      ], src: [{ label: "American Academy of Dermatology", href: "https://www.aad.org/public/diseases/hair-loss/insider/shedding" }] },
      { stat: { v: "2–3 mies.", l: "po stresie lub chorobie zaczynają wypadać włosy" }, q: "Wypadanie po stresie przychodzi z opóźnieniem", a: [
        "Silny stres, choroba z gorączką czy poród przenoszą część włosów w fazę spoczynku. Wypadają dopiero po 2–3 miesiącach, dlatego trudno skojarzyć przyczynę. Takie wypadanie zwykle mija, a zabiegi wzmacniają cebulki w czasie odrastania.",
      ], src: [{ label: "Harvard Health: Telogen effluvium", href: "https://www.health.harvard.edu/a-to-z/telogen-effluvium-a-to-z" }] },
      { stat: { v: "1 cm", l: "tyle miesięcznie rośnie włos" }, q: "Dlaczego na efekt trzeba poczekać", a: [
        "Nowe, mocniejsze włosy potrzebują kilku miesięcy, żeby było je widać. Dlatego efekty oceniamy po serii, na zdjęciach skóry głowy w tym samym świetle.",
      ], src: [{ label: "American Family Physician, 2009", href: "https://www.aafp.org/pubs/afp/issues/2009/0815/p373.html" }] },
    ],
  },
  faq: [
    { q: "Czy zabiegi bolą?", a: "Większość osób znosi je dobrze. Przy zabiegach z igłą czujesz krótkie ukłucia, a uczucie zależy od wrażliwości skóry głowy." },
    { q: "Ile zabiegów potrzebuję?", a: "Zwykle serię kilku zabiegów. Ich liczbę i odstępy dobieramy na konsultacji, w zależności od przyczyny i nasilenia wypadania." },
    { q: "Kiedy zobaczę efekty?", a: "Najpierw zwykle słabnie wypadanie. Nowe, mocniejsze włosy widać po kilku miesiącach, bo tyle potrzebują, żeby odrosnąć." },
    { q: "Czy to pomoże przy łysieniu androgenowym?", a: "Zabiegi mogą wzmocnić włosy i spowolnić wypadanie. Przy zaawansowanym łysieniu lepszym wyjściem bywa przeszczep lub trychopigmentacja." },
    { q: "Czy robicie przeszczepy włosów?", a: "Przeszczepy FUE i DHI wykonują lekarze w Hair Clinic Privé w Gdańsku. U nas możesz przygotować skórę głowy przed przeszczepem i wzmacniać włosy po nim." },
  ],
};

/* ── Modelowanie sylwetki — zabiegi, partie ciała, odczucia i ceny z podstron prive-club.pl/modelowanie-sylwetki (12.2026).
      Ceny „od” = najniższa pozycja cennika ze starej strony. Przeciwwskazania i przygotowanie: do potwierdzenia przez salon. ── */
export const MODELING: Category = {
  name: "Modelowanie", nameEm: "sylwetki", crumb: "Modelowanie sylwetki",
  promise: "Zabiegi na cellulit, wiotką skórę i miejscowy tłuszczyk. Fala uderzeniowa, endermologia i karboksyterapia, bez przerwy w codziennym życiu.",
  scene: "sylwetka",
  chips: [],
  video: { title: "Modelowanie sylwetki", poster: "/media/reels/fala-loop.jpg", dur: "0:48" },
  facts: [
    { k: "Metody", v: "5 technologii" },
    { k: "Odczucia", v: "masaż i ciepło" },
    { k: "Rekonwalescencja", v: "bez przerwy" },
    { k: "Cena", v: "od 189 zł" },
  ],
  items: [
    { name: "Fala uderzeniowa BTL X-Wave", img: "/media/kategorie/sylwetka/btl.jpg", tags: ["Cellulit", "Ujędrnienie"], from: "od 299 zł", href: `${OLD}/modelowanie-sylwetki/fala-uderzeniowa/` },
    { name: "Endermologia Cavi Lipo DEX", img: "/media/kategorie/sylwetka/cavi.jpg", tags: ["Kawitacja", "Masaż podciśnieniowy"], from: "od 189 zł", href: `${OLD}/modelowanie-sylwetki/endermologia-cavi-lipo-dex/` },
    { name: "Endermologia LPG Alliance", img: "/media/kategorie/sylwetka/lpg.jpg", tags: ["Drenaż", "Jędrność"], from: "od 220 zł", href: `${OLD}/modelowanie-sylwetki/endermologia-lpg-alliance/` },
    { name: "Fala uderzeniowa Storz Medical", img: "/media/kategorie/sylwetka/storz.jpg", tags: ["Cellulit", "Wiotkość"], from: "od 299 zł", href: `${OLD}/modelowanie-sylwetki/fala-uderzeniowa-storz-medical/` },
    { name: "Karboksyterapia", img: "/media/cards/karboksyterapia.jpg", tags: ["CO₂", "Rozstępy", "Cellulit"], from: "od 279 zł", href: `${OLD}/modelowanie-sylwetki/karboksyterapia/` },
  ],
  how: {
    art: "body",
    intro: "Cellulit to płaty tkanki tłuszczowej, które wypychają skórę ku górze. Słabe krążenie i zastoje wody jeszcze ten efekt wzmacniają.",
    lead: "Fala akustyczna i masaż podciśnieniowy rozluźniają tkankę i pobudzają krążenie oraz drenaż. Z każdym zabiegiem skóra robi się gładsza i bardziej jędrna.",
    points: ["Działamy w głąb tkanki, bez nacinania skóry", "Urządzenia łączymy w plan pod Twoją sylwetkę", "Efekt widać po serii zabiegów"],
  },
  feature: {
    kind: "devices",
    title: ["Pięć urządzeń,", "pięć sposobów"],
    lead: "Wybierz urządzenie, a zobaczysz, jak pracuje w tkance, na jakie partie ciała się sprawdza i ile kosztuje.",
    rows: [
      { id: "wave", name: "BTL X-Wave", full: "Fala uderzeniowa BTL X-Wave", href: `${OLD}/modelowanie-sylwetki/fala-uderzeniowa/`, img: "/media/kategorie/sylwetka/btl.jpg", from: "od 299 zł",
        zones: ["Brzuch", "Uda", "Pośladki", "Biodra", "Ramiona"], how: "Fala akustyczna dużej energii dociera w głąb tkanki podskórnej. Rozluźnia zwłóknienia, które ściągają skórę w dołeczki, i pobudza krążenie.", feel: "Wibracje i przyjemne ciepło", best: "Cellulit, wiotka skóra", series: "Pakiety 4 lub 6 zabiegów", scene: "Fala rozchodzi się w tkance" },
      { id: "wave", name: "Storz Medical", full: "Fala uderzeniowa Storz Medical", href: `${OLD}/modelowanie-sylwetki/fala-uderzeniowa-storz-medical/`, img: "/media/kategorie/sylwetka/storz.jpg", from: "od 299 zł",
        zones: ["Brzuch", "Uda", "Pośladki", "Ramiona"], how: "Fala uderzeniowa prowadzona głowicą po ciele. Rozbija zwłóknienia odpowiedzialne za cellulit, pobudza drenaż i produkcję kolagenu.", feel: "Wibracje", best: "Cellulit, ujędrnienie", series: "Pakiety 4 lub 6 zabiegów", scene: "Fala rozchodzi się w tkance" },
      { id: "cavi", name: "Cavi Lipo DEX", full: "Endermologia Cavi Lipo DEX", href: `${OLD}/modelowanie-sylwetki/endermologia-cavi-lipo-dex/`, img: "/media/kategorie/sylwetka/cavi.jpg", from: "od 189 zł",
        zones: ["Brzuch", "Uda", "Pośladki", "Ramiona", "Plecy", "Podbródek"], how: "Ultradźwięki tworzą w tkance tłuszczowej mikropęcherzyki, które rozbijają komórki tłuszczowe. Masaż podciśnieniowy wspiera drenaż.", feel: "Bezbolesny, przyjemny", best: "Miejscowy tłuszczyk, cellulit", series: "Pakiety 3, 5 i 10 zabiegów", scene: "Mikropęcherzyki w tkance tłuszczowej" },
      { id: "lpg", name: "LPG Alliance", full: "Endermologia LPG Alliance", href: `${OLD}/modelowanie-sylwetki/endermologia-lpg-alliance/`, img: "/media/kategorie/sylwetka/lpg.jpg", from: "od 220 zł",
        zones: ["Uda", "Pośladki", "Brzuch", "Ramiona", "Plecy"], how: "Głowica z rolkami zasysa i roluje skórę. Pobudza krążenie i drenaż limfatyczny, a skóra z czasem robi się jędrniejsza.", feel: "Jak relaksujący masaż, w specjalnym kombinezonie", best: "Drenaż, cellulit, jędrność", series: "30, 40 lub 50 minut, pakiety 5 i 10 zabiegów", scene: "Rolki i podciśnienie pobudzają drenaż" },
      { id: "co2", name: "Karboksyterapia", full: "Karboksyterapia ciała", href: `${OLD}/modelowanie-sylwetki/karboksyterapia/`, img: "/media/cards/karboksyterapia.jpg", from: "od 279 zł",
        zones: ["Brzuch", "Uda", "Pośladki", "Biodra", "Ramiona"], how: "Pod skórę podajemy niewielką ilość CO₂. Tkanka odpowiada lepszym ukrwieniem i dotlenieniem, a skóra produkuje więcej kolagenu.", feel: "Krótkie rozpieranie lub mrowienie", best: "Rozstępy, cellulit, wiotka skóra", series: "Pakiet 8 zabiegów 30% taniej", scene: "CO₂ poprawia ukrwienie tkanki" },
    ],
  },
  ba: [
    { img: "/media/kategorie/sylwetka/ba-uda.jpg", title: "Fala uderzeniowa BTL X-Wave", href: `${OLD}/modelowanie-sylwetki/fala-uderzeniowa/` },
    { img: "/media/kategorie/sylwetka/ba-brzuch.jpg", title: "Endermologia Cavi Lipo DEX", href: `${OLD}/modelowanie-sylwetki/endermologia-cavi-lipo-dex/` },
    { img: "/media/kategorie/sylwetka/ba-karbo.jpg", title: "Karboksyterapia", href: `${OLD}/modelowanie-sylwetki/karboksyterapia/` },
    { img: "/media/kategorie/sylwetka/ba-posladki.jpg", title: "BTL X-Wave: pośladki", href: `${OLD}/modelowanie-sylwetki/fala-uderzeniowa/` },
    { img: "/media/kategorie/sylwetka/ba-cellulit.jpg", title: "BTL X-Wave: tył ud", href: `${OLD}/modelowanie-sylwetki/fala-uderzeniowa/` },
  ],
  knowledge: {
    lead: "Fakty z badań naukowych i z naszego gabinetu, na których opieramy plan zabiegów.",
    list: [
      { stat: { v: "80–90%", l: "kobiet po okresie dojrzewania ma cellulit" }, q: "Skąd się bierze cellulit?", a: [
        "Pod skórą tłuszcz układa się w płaty oddzielone pasmami tkanki łącznej. U kobiet więcej tych pasm biegnie pionowo, więc płaty łatwiej wypychają skórę, a pasma ściągają ją w dołeczki. U mężczyzn cellulit zdarza się rzadko.",
      ], src: [{ label: "Friedmann i in., 2017", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5234561" }, { label: "Luebberding i in., 2015", href: "https://pubmed.ncbi.nlm.nih.gov/25940753/" }] },
      { stat: { v: "8–12", l: "zabiegów falą w seriach z badań klinicznych" }, q: "Fala uderzeniowa ma mocne podstawy", a: [
        "W przeglądzie badań nad metodami na cellulit fala akustyczna była jedną z nielicznych z obiecującymi wynikami. W badaniach wykonywano ją raz lub dwa razy w tygodniu.",
      ], src: [{ label: "Luebberding i in., 2015", href: "https://pubmed.ncbi.nlm.nih.gov/25940753/" }, { label: "Badanie Storz D-Actor, 2013", href: "https://pubmed.ncbi.nlm.nih.gov/23688206/" }, { label: "Badanie AWT, 2017", href: "https://pubmed.ncbi.nlm.nih.gov/27997260/" }] },
      { stat: { v: "3 mies.", l: "po serii badacze wciąż mierzyli poprawę" }, q: "Jak oceniamy efekt?", a: [
        "Napięcie mięśni pogłębia dołeczki, dlatego cellulit oceniamy na stojąco. Zdjęcia przed i po robimy w tej samej pozycji i świetle, a efekt oceniamy jeszcze kilka tygodni po serii.",
      ], src: [{ label: "Friedmann i in., 2017", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5234561" }, { label: "Badanie AWT, 2017", href: "https://pubmed.ncbi.nlm.nih.gov/27997260/" }] },
      { stat: { v: "0 dni", l: "przerwy po zabiegu, od razu wracasz do zajęć" }, q: "Jak wzmocnić efekt serii?", a: [
        "Efekt buduje się w kolejnych tygodniach. Najlepiej działa połączenie zabiegów z ruchem i nawodnieniem. Urządzenia często łączymy, na przykład falę uderzeniową z endermologią, która wspiera drenaż.",
      ] },
    ],
  },
  visitLead: "Zaczynamy od konsultacji. Plan dobieramy do celu: cellulit, ujędrnienie albo wymodelowanie konkretnej partii ciała.",
  visit: [
    { k: "Przed", title: "Konsultacja", txt: "Rozmawiamy o celu, oceniamy skórę i dobieramy urządzenia oraz liczbę zabiegów.", img: "/media/kategorie/sylwetka/konsultacja.jpg" },
    { k: "W trakcie", title: "Zabieg", txt: "Głowica pracuje na wybranej partii ciała. Czujesz masaż, wibracje lub lekkie ciepło.", img: "/media/kategorie/sylwetka/zabieg.jpg" },
    { k: "Po", title: "Seria i efekt", txt: "Wracasz do swoich zajęć od razu. Skóra wygładza się z każdym zabiegiem serii.", img: "/media/kategorie/sylwetka/efekt.jpg" },
  ],
  devices: [],
  safety: {
    no: ["Ciąża i karmienie piersią", "Rozrusznik serca i metalowe implanty w miejscu zabiegu", "Zakrzepica i zaburzenia krzepnięcia", "Choroby nowotworowe", "Stany zapalne i zmiany skórne w miejscu zabiegu"],
    prep: ["Pij więcej wody w dniu zabiegu i po nim", "Przyjdź w wygodnym ubraniu", "Nie nakładaj balsamu na miejsce zabiegu", "Ruch i nawodnienie wzmacniają efekt serii"],
  },
  faq: [
    { q: "Czy zabiegi bolą?", a: "Nie. Czujesz masaż, wibracje lub lekkie ciepło. Przy karboksyterapii może pojawić się krótkie rozpieranie." },
    { q: "Ile zabiegów potrzebuję?", a: "Zwykle serię kilku zabiegów. Mamy pakiety od 3 do 10 zabiegów, a liczbę dobieramy na konsultacji." },
    { q: "Kiedy zobaczę efekty?", a: "Efekt buduje się w kolejnych tygodniach i pogłębia z każdym zabiegiem serii." },
    { q: "Czy mogę wrócić do pracy po zabiegu?", a: "Tak. Zabiegi nie wymagają przerwy, od razu wracasz do swoich zajęć." },
    { q: "Czy zabiegi zastąpią dietę i ruch?", a: "Nie, ale świetnie je uzupełniają. Najlepsze efekty daje połączenie zabiegów, ruchu i nawodnienia." },
  ],
};

/* ── Kosmetologia estetyczna — 12 zabiegów z prive-club.pl/kosmetologia-estetyczna, ceny i opisy z podstron (12.2026).
      Ceny „od” = najniższa pozycja cennika ze starej strony. Przeciwwskazania i przygotowanie: do potwierdzenia przez salon. ── */
const E = `${OLD}/kosmetologia-estetyczna`;
export const AESTHETIC: Category = {
  name: "Kosmetologia", nameEm: "estetyczna", crumb: "Kosmetologia estetyczna",
  promise: "Zabiegi, które pobudzają skórę do odbudowy. Na zmarszczki, wiotkość, blizny i zmęczoną cerę, z efektem, który narasta tygodniami.",
  scene: "estetyczna",
  chips: [],
  video: { title: "Kosmetologia estetyczna", poster: "/media/stills/vid-osocze.jpg", dur: "0:36" },
  facts: [
    { k: "Zabiegi", v: "12 metod" },
    { k: "Odczucia", v: "ze znieczuleniem" },
    { k: "Efekt", v: "narasta tygodniami" },
    { k: "Cena", v: "od 220 zł" },
  ],
  filters: ["Zmarszczki i jędrność", "Okolice oczu", "Nawilżenie", "Blizny i rozstępy", "Ciało"],
  items: [
    { name: "Stymulatory tkankowe", img: "/media/kategorie/estetyczna/stymulatory.jpg", tags: ["Profhilo", "Sunekos"], from: "od 650 zł", goals: ["Zmarszczki i jędrność", "Okolice oczu"], href: `${E}/stymulatory-tkankowe/` },
    { name: "Fibryna I-PRF", img: "/media/kategorie/estetyczna/fibryna.jpg", tags: ["Z Twojej krwi", "Pod oczy"], from: "od 699 zł", goals: ["Okolice oczu", "Zmarszczki i jędrność"], href: `${E}/fibryna-bogatoplytkowa/` },
    { name: "Osocze PRP", img: "/media/stills/vid-osocze.jpg", tags: ["Czynniki wzrostu", "Regeneracja"], from: "od 599 zł", goals: ["Nawilżenie", "Zmarszczki i jędrność", "Okolice oczu"], href: `${E}/osocze-bogatoplytkowe/` },
    { name: "Dermapen 4.0", img: "/media/cards/dermapen.jpg", tags: ["Pory", "Blizny", "Koloryt"], from: "od 799 zł", goals: ["Blizny i rozstępy", "Zmarszczki i jędrność"], href: `${E}/mezoterapia-mikroiglowa/` },
    { name: "Radiofrekwencja mikroigłowa", img: "/media/kategorie/estetyczna/rf.jpg", tags: ["Ujędrnienie", "Blizny"], from: "od 799 zł", goals: ["Zmarszczki i jędrność", "Blizny i rozstępy", "Ciało"], href: `${E}/radiofrekwencja-mikroiglowa/` },
    { name: "Mezoterapia igłowa", img: "/media/kategorie/estetyczna/mezo.jpg", tags: ["Nawilżenie", "Szyja i dekolt"], from: "od 350 zł", goals: ["Nawilżenie"], href: `${E}/mezoterapia-iglowa/` },
    { name: "Mezoterapia pod oczy", img: "/media/stills/vid-okolice-oka.jpg", tags: ["Cienie", "Kurze łapki"], from: "od 350 zł", goals: ["Okolice oczu"], href: `${E}/mezoterapia-iglowa-pod-oczy/` },
    { name: "Vital Injector", img: "/media/kategorie/estetyczna/vital.jpg", tags: ["Mezoterapia", "Cellulit"], from: "od 550 zł", goals: ["Nawilżenie", "Ciało"], href: `${E}/mezoterapia-z-vital-injector/` },
    { name: "Tropokolagen Guna", img: "/media/kategorie/estetyczna/tropokolagen.jpg", tags: ["Kolagen", "Szyja"], from: "od 400 zł", goals: ["Zmarszczki i jędrność", "Okolice oczu"], href: `${E}/tropokolagen-guna/` },
    { name: "Karboksyterapia Julie", img: "/media/cards/karboksyterapia.jpg", tags: ["Cienie pod oczami", "Dłonie"], from: "od 220 zł", goals: ["Okolice oczu", "Ciało"], href: `${E}/karboksyterapia/` },
    { name: "Lipoliza iniekcyjna", img: "/media/kategorie/estetyczna/lipoliza.jpg", tags: ["Podbródek", "Brzuch"], from: "od 350 zł", goals: ["Ciało"], href: `${E}/lipoliza-iniekcyjna/` },
    { name: "Usuwanie blizn ScarINK", img: "/media/cards/blizny.jpg", tags: ["Blizny", "Rozstępy"], from: "od 200 zł", goals: ["Blizny i rozstępy", "Ciało"], href: `${E}/usuwanie-blizn-scarink/` },
  ],
  how: {
    art: "collagen",
    intro: "Z wiekiem skóra wytwarza mniej kolagenu i elastyny. Robi się cieńsza, traci jędrność, a zmarszczki i blizny stają się wyraźniejsze.",
    lead: "Mikronakłucia, osocze i stymulatory dają skórze sygnał do odbudowy, a składniki aktywne trafiają tam, gdzie działają. Przez kolejne tygodnie skóra sama wytwarza nowy kolagen.",
    points: ["Naturalny efekt, bez zmiany rysów twarzy", "Metodę dobieramy do skóry i celu", "Efekt narasta tygodniami po zabiegu"],
  },
  feature: {
    kind: "face",
    title: ["Mapa", "twarzy"],
    lead: "Wskaż miejsce, które chcesz poprawić. Pokażemy zabiegi, które na nie działają.",
    zones: [
      { id: "czolo", name: "Czoło i zmarszczki mimiczne", x: 48, y: 33, items: [
        { name: "Tropokolagen Guna", hit: "wzmacnia rusztowanie skóry, spłyca drobne zmarszczki", from: "od 400 zł", href: `${E}/tropokolagen-guna/` },
        { name: "Stymulatory tkankowe", hit: "pobudzają skórę do produkcji kolagenu", from: "od 650 zł", href: `${E}/stymulatory-tkankowe/` },
        { name: "Radiofrekwencja mikroigłowa", hit: "napina i zagęszcza skórę", from: "od 799 zł", href: `${E}/radiofrekwencja-mikroiglowa/` },
      ] },
      { id: "oczy", name: "Okolice oczu", x: 29, y: 52, items: [
        { name: "Mezoterapia pod oczy", hit: "cienie, opuchlizna, kurze łapki", from: "od 350 zł", href: `${E}/mezoterapia-iglowa-pod-oczy/` },
        { name: "Karboksyterapia", hit: "lepsze ukrwienie i jaśniejsze cienie", from: "od 220 zł", href: `${E}/karboksyterapia/` },
        { name: "Fibryna I-PRF", hit: "regeneracja cienkiej skóry pod oczami", from: "od 699 zł", href: `${E}/fibryna-bogatoplytkowa/` },
      ] },
      { id: "policzki", name: "Policzki i skóra twarzy", x: 61, y: 62, items: [
        { name: "Dermapen 4.0", hit: "pory, blizny potrądzikowe, koloryt", from: "od 799 zł", href: `${E}/mezoterapia-mikroiglowa/` },
        { name: "Mezoterapia igłowa", hit: "nawilżenie i odżywienie skóry", from: "od 500 zł", href: `${E}/mezoterapia-iglowa/` },
        { name: "Osocze PRP", hit: "regeneracja i blask", from: "od 799 zł", href: `${E}/osocze-bogatoplytkowe/` },
        { name: "ScarINK", hit: "punktowo na blizny potrądzikowe", from: "od 450 zł", href: `${E}/usuwanie-blizn-scarink/` },
      ] },
      { id: "owal", name: "Owal i podbródek", x: 48, y: 82, items: [
        { name: "Stymulatory tkankowe", hit: "jędrność i wyraźniejszy owal", from: "od 650 zł", href: `${E}/stymulatory-tkankowe/` },
        { name: "Lipoliza podbródka", hit: "drugi podbródek", from: "od 350 zł", href: `${E}/lipoliza-iniekcyjna/` },
        { name: "Radiofrekwencja mikroigłowa", hit: "napięcie wiotkiej skóry", from: "od 799 zł", href: `${E}/radiofrekwencja-mikroiglowa/` },
      ] },
      { id: "szyja", name: "Szyja i dekolt", x: 48, y: 95, items: [
        { name: "Mezoterapia igłowa", hit: "twarz, szyja i dekolt", from: "od 700 zł", href: `${E}/mezoterapia-iglowa/` },
        { name: "Tropokolagen Guna", hit: "gęstość i jędrność cienkiej skóry", from: "od 400 zł", href: `${E}/tropokolagen-guna/` },
        { name: "Karboksyterapia", hit: "szyja i dekolt", from: "od 349 zł", href: `${E}/karboksyterapia/` },
      ] },
    ],
    timeline: {
      title: ["Jak narasta", "efekt"],
      lead: "Na przykładzie zabiegów z mikronakłuciami, takich jak Dermapen 4.0 czy RF mikroigłowa.",
      steps: [
        { k: "Dzień zabiegu", t: "Mikronakłucia", txt: "Skórę znieczulamy kremem. Po zabiegu jest zaczerwieniona jak po słońcu." },
        { k: "1–2 dni", t: "Zaczerwienienie mija", txt: "Zwykle w ciągu doby. Wracasz do zwykłej pielęgnacji i makijażu." },
        { k: "1–2 tygodnie", t: "Skóra się odbudowuje", txt: "W skórze powstaje nowe rusztowanie, na którym odkłada się kolagen." },
        { k: "Kolejne tygodnie", t: "Przybywa kolagenu", txt: "Skóra gęstnieje i wygładza się. Każdy zabieg serii pogłębia efekt." },
      ],
    },
  },
  ba: [
    { img: "/media/kategorie/estetyczna/ba-dermapen.jpg", title: "Dermapen 4.0", href: `${E}/mezoterapia-mikroiglowa/` },
    { img: "/media/kategorie/estetyczna/ba-fibryna.jpg", title: "Fibryna I-PRF", href: `${E}/fibryna-bogatoplytkowa/` },
    { img: "/media/kategorie/estetyczna/ba-stymulatory.jpg", title: "Stymulatory tkankowe", href: `${E}/stymulatory-tkankowe/` },
    { img: "/media/kategorie/estetyczna/ba-rf.jpg", title: "Radiofrekwencja mikroigłowa", href: `${E}/radiofrekwencja-mikroiglowa/` },
    { img: "/media/kategorie/estetyczna/ba-karbo.jpg", title: "Karboksyterapia", href: `${E}/karboksyterapia/` },
    { img: "/media/kategorie/estetyczna/ba-lipoliza.jpg", title: "Lipoliza iniekcyjna", href: `${E}/lipoliza-iniekcyjna/` },
  ],
  knowledge: {
    lead: "Fakty z badań naukowych i z naszego gabinetu o tym, jak skóra się odbudowuje.",
    list: [
      { stat: { v: "ok. 5 dni", l: "po mikronakłuciach powstaje nowe rusztowanie skóry" }, q: "Jak mikronakłucia pobudzają kolagen?", a: [
        "Igły tworzą tysiące kontrolowanych mikrourazów. Skóra uruchamia naturalne gojenie: uwalnia czynniki wzrostu, a fibroblasty zaczynają wytwarzać kolagen i elastynę. Dlatego efekt rośnie przez kolejne tygodnie.",
      ], src: [{ label: "StatPearls: Microneedling, NCBI", href: "https://www.ncbi.nlm.nih.gov/books/NBK459344/" }, { label: "Dermatol Surg, 2017", href: "https://pubmed.ncbi.nlm.nih.gov/27755171/" }] },
      { stat: { v: "PRP · PRF", l: "osocze i fibryna z Twojej własnej krwi" }, q: "Osocze, fibryna czy stymulator?", a: [
        "Osocze i fibrynę przygotowujemy z Twojej krwi. Po odwirowaniu zawierają płytki i czynniki wzrostu, które pobudzają regenerację. Stymulatory, na przykład Profhilo czy Sunekos, nie wypełniają zmarszczek, tylko pobudzają skórę do produkcji własnego kolagenu.",
      ] },
      { stat: { v: "2–3 dni", l: "gojenia po punktowej terapii blizn ScarINK" }, q: "Blizny po trądziku", a: [
        "Najczęściej łączymy Dermapen 4.0 lub RF mikroigłową, które przebudowują skórę wokół blizn. Głębsze, pojedyncze blizny opracowujemy punktowo metodą ScarINK.",
      ], src: [{ label: "Cureus, 2024", href: "https://pubmed.ncbi.nlm.nih.gov/39449889/" }] },
      { stat: { v: "24 h", l: "zwykle tyle trwa zaczerwienienie po Dermapen 4.0" }, q: "Naturalny efekt, krótka przerwa", a: [
        "Te zabiegi nie zmieniają rysów twarzy ani nie dodają objętości. Poprawiają jakość skóry: gęstość, nawilżenie i koloryt. Najczęściej już następnego dnia wracasz do makijażu.",
      ] },
    ],
  },
  visitLead: "Każdy zabieg zaczynamy od oceny skóry i rozmowy o oczekiwaniach. Przy pakietach 3 i 5 zabiegów płacisz 10–15% mniej.",
  visit: [
    { k: "Przed", title: "Konsultacja", txt: "Oceniamy skórę, dobieramy zabieg i sprawdzamy przeciwwskazania.", img: "/media/kategorie/estetyczna/konsultacja.jpg" },
    { k: "W trakcie", title: "Zabieg", txt: "Skórę znieczulamy miejscowo. Zabieg jest krótki i komfortowy.", img: "/media/kategorie/estetyczna/zabieg.jpg" },
    { k: "Po", title: "Seria i efekt", txt: "Zaczerwienienie mija zwykle w ciągu doby. Efekt narasta przez kolejne tygodnie.", img: "/media/kategorie/estetyczna/efekt.jpg" },
  ],
  devices: [],
  safety: {
    no: ["Ciąża i karmienie piersią", "Opryszczka, stany zapalne i infekcje skóry", "Zaburzenia krzepnięcia i leki przeciwzakrzepowe", "Choroby autoimmunologiczne i nowotworowe", "Skłonność do bliznowców", "Uczulenie na składniki preparatu"],
    prep: ["Kilka dni przed zabiegiem odstaw retinoidy i kwasy", "Przyjdź bez makijażu", "Przez dobę po zabiegu bez makijażu, sauny i basenu", "Chroń skórę filtrem SPF"],
  },
  faq: [
    { q: "Czy zabiegi z igłą bolą?", a: "Przed zabiegiem znieczulamy skórę kremem. Zwykle czujesz tylko krótkie ukłucia." },
    { q: "Kiedy zobaczę efekt?", a: "Część efektu widać od razu, ale najważniejszy przychodzi po kilku tygodniach, gdy skóra odbudowuje kolagen." },
    { q: "Czy po zabiegu potrzebuję wolnego?", a: "Zwykle nie. Zaczerwienienie mija najczęściej w ciągu doby. Przed ważnym wyjściem zaplanuj zabieg kilka dni wcześniej." },
    { q: "Czy są pakiety?", a: "Tak. Przy większości zabiegów za 3 zabiegi płacisz 10% mniej, a za 5 zabiegów 15% mniej." },
    { q: "Który zabieg wybrać?", a: "To zależy od skóry i celu. Na konsultacji ocenimy skórę i zaproponujemy jeden zabieg albo połączenie kilku." },
  ],
};

/* ── Kosmetologia pielęgnacyjna i peelingi chemiczne — z podstron prive-club.pl/kosmetologia-pielegnacyjna i /peelingi-chemiczne (12.2026).
      Bez radiofrekwencji (wycofana z oferty). Kwasy, złuszczanie, pora roku i ceny peelingów z opisów na starej stronie
      (summer: true = strona pisze, że można latem; false = zaleca jesień i zimę; brak = nie podaje). ── */
const P = `${OLD}/peelingi-chemiczne`;
const K = `${OLD}/kosmetologia-pielegnacyjna`;
export const CARE: Category = {
  name: "Kosmetologia pielęgnacyjna", nameEm: "i peelingi", crumb: "Pielęgnacja i peelingi",
  promise: "Oczyszczanie, nawilżenie, masaże i peelingi chemiczne. Od szybkiego odświeżenia skóry po pracę z trądzikiem i przebarwieniami.",
  scene: "pielegnacja",
  chips: [],
  video: { title: "Kosmetologia pielęgnacyjna", poster: "/media/stills/vid-tradzik.jpg", dur: "0:44" },
  facts: [
    { k: "Na start", v: "analiza skóry" },
    { k: "Peelingi", v: "13 rodzajów" },
    { k: "Rekonwalescencja", v: "zwykle bez przerwy" },
    { k: "Cena", v: "od 150 zł" },
  ],
  filters: ["Oczyszczanie", "Nawilżenie", "Jędrność", "Peelingi", "Relaks"],
  items: [
    { name: "Analiza skóry Dermo Detector", img: "/media/kategorie/pielegnacja/analiza.jpg", tags: ["AI", "Plan pielęgnacji"], from: "od 299 zł", href: `${K}/dermo-detector-ai-pro/` },
    { name: "Oczyszczanie manualne", img: "/media/kategorie/pielegnacja/oczyszczanie.jpg", tags: ["Zaskórniki", "Pory"], from: "350 zł", goals: ["Oczyszczanie"], href: `${K}/oczyszczenie-manualne/` },
    { name: "Oxybrazja", img: "/media/kategorie/pielegnacja/oxy.jpg", tags: ["Oczyszczenie", "Dotlenienie"], from: "od 220 zł", goals: ["Oczyszczanie", "Nawilżenie"], href: `${K}/oxybrazja/` },
    { name: "BioRePeel", img: "/media/kategorie/pielegnacja/biorepeel.jpg", tags: ["Bez złuszczania", "Trądzik"], from: "od 320 zł", goals: ["Peelingi", "Oczyszczanie"], href: `${P}/biorepeel/` },
    { name: "Peelingi DermaQuest", img: "/media/kategorie/pielegnacja/peelingi.jpg", tags: ["Mango", "Dynia", "Hibiskus"], from: "od 350 zł", goals: ["Peelingi"], href: `${OLD}/peelingi-chemiczne/` },
    { name: "Dottore NMF Xpress", img: "/media/kategorie/pielegnacja/dottore.jpg", tags: ["Nawilżenie", "Bariera skóry"], from: "od 350 zł", goals: ["Nawilżenie"], href: `${K}/nawilzenie-skory-dottore-nmf-xpress/` },
    { name: "NeoLift Fusion Therapy", img: "/media/kategorie/pielegnacja/neolift.jpg", tags: ["Owal twarzy", "Bez igieł"], from: "450 zł", goals: ["Jędrność"], href: `${K}/neolift-fusion-therapy/` },
    { name: "Masaż Kobido", img: "/media/kategorie/pielegnacja/kobido.jpg", tags: ["Lifting", "Relaks"], from: "280 zł", goals: ["Jędrność", "Relaks"], href: `${K}/masaz-kobido/` },
    { name: "Terapia światłem LED", img: "/media/kategorie/pielegnacja/led.jpg", tags: ["Czerwone", "Niebieskie", "Zielone"], from: "od 150 zł", goals: ["Relaks"], href: `${K}/terapia-swiatlem/` },
  ],
  how: {
    art: "peel",
    intro: "Martwy naskórek zbiera się na powierzchni skóry. Zatyka pory, matowi cerę i sprawia, że przebarwienia są bardziej widoczne.",
    lead: "Peeling chemiczny rozpuszcza połączenia między martwymi komórkami. Skóra się złuszcza, pory oczyszczają, a na wierzch wychodzi świeża, gładka warstwa.",
    points: ["Rodzaj i stężenie kwasu dobieramy do skóry", "Są też peelingi bez widocznego złuszczania", "Efekt wzmacnia seria zabiegów"],
  },
  feature: {
    kind: "peels",
    title: ["Dobierz", "peeling"],
    lead: "Odpowiedz na trzy pytania, a podpowiemy, od którego peelingu zacząć. Ostateczny wybór potwierdzamy po analizie skóry.",
    goals: [
      { id: "tradzik", label: "Trądzik i pory" },
      { id: "przebarwienia", label: "Przebarwienia" },
      { id: "zmarszczki", label: "Zmarszczki i jędrność" },
      { id: "szara", label: "Szara, zmęczona cera" },
      { id: "blizny", label: "Blizny" },
      { id: "naczynka", label: "Naczynka i zaczerwienienia" },
    ],
    peels: [
      { name: "BioRePeel", href: `${P}/biorepeel/`, from: "od 320 zł", acids: "TCA, kwasy owocowe, witaminy", goals: ["tradzik", "przebarwienia", "szara", "zmarszczki"], sensitive: true, summer: true, flake: "bez widocznego złuszczania" },
      { name: "BioRePeel z mikronakłuwaniem", href: `${P}/biorepeel-mikronakluwanie/`, from: "od 370 zł", acids: "BioRePeel i mikroigły", goals: ["blizny", "zmarszczki", "przebarwienia", "tradzik"], sensitive: false, flake: "zaczerwienienie do doby" },
      { name: "PRX-T33", href: `${P}/prx-t33/`, from: "od 350 zł", acids: "TCA, nadtlenek wodoru, kwas kojowy", goals: ["zmarszczki", "przebarwienia", "blizny"], sensitive: true, summer: true, flake: "bez widocznego złuszczania" },
      { name: "PQAge", href: `${P}/pqage/`, from: "od 350 zł", acids: "peeling rewitalizujący z biostymulacją", goals: ["zmarszczki", "szara"], sensitive: true, summer: true, flake: "bez intensywnego złuszczania" },
      { name: "PCA Skin", href: `${P}/pca-skin/`, from: "od 350 zł", acids: "migdałowy, mlekowy, salicylowy, TCA", goals: ["tradzik", "naczynka", "przebarwienia", "blizny"], sensitive: false, flake: "delikatne, krótkie" },
      { name: "Ferulic Xpress", href: `${P}/ferulic-expres/`, from: "od 350 zł", acids: "ferulowy, fitowy, laktobionowy", goals: ["szara", "przebarwienia", "zmarszczki"], sensitive: true, summer: true, flake: "lekkie zaczerwienienie" },
      { name: "AzelaicPeel DermaQuest", href: `${P}/azelaicpeel-dermaquest/`, from: "od 350 zł", acids: "kwas azelainowy", goals: ["tradzik", "naczynka", "przebarwienia"], sensitive: true, flake: "zwykle delikatne" },
      { name: "Zabieg dyniowy DermaQuest", href: `${P}/terapeutyczny-zabieg-dyniowy-dermaquest/`, from: "od 350 zł", acids: "enzymy z dyni, witaminy A i C", goals: ["tradzik", "szara"], sensitive: true, flake: "bez intensywnego złuszczania" },
      { name: "Hibiscus Mandelic DermaQuest", href: `${P}/hibiscus-flower-mandelic-peel-dermaquest/`, from: "od 350 zł", acids: "migdałowy i kwasy z hibiskusa", goals: ["naczynka", "szara", "zmarszczki"], sensitive: true, flake: "bez intensywnego złuszczania" },
      { name: "MangoLift DermaQuest", href: `${P}/mangolift-collagen-therapy-dermaquest/`, from: "od 350 zł", acids: "mango, witamina C", goals: ["zmarszczki", "szara", "naczynka"], sensitive: true, flake: "łagodny" },
      { name: "MangoPeel DermaQuest", href: `${P}/mangopeel-dermaquest/`, from: "od 350 zł", acids: "mango, kwasy owocowe", goals: ["szara", "przebarwienia", "naczynka"], sensitive: true, summer: true, flake: "delikatne" },
      { name: "Retinol Stem Cell Frax", href: `${P}/retinol-stem-cell-frax-dermaquest/`, from: "od 500 zł", acids: "retinol, roślinne komórki macierzyste", goals: ["zmarszczki", "przebarwienia"], sensitive: false, summer: false, flake: "łuszczenie przez kilka dni" },
      { name: "Peeling Jessnera", href: `${P}/peeling-jessnera/`, from: "od 400 zł", acids: "salicylowy, mlekowy, rezorcyna", goals: ["tradzik", "blizny", "przebarwienia"], sensitive: false, summer: false, flake: "łuszczenie przez kilka dni" },
    ],
  },
  ba: [
    { img: "/media/kategorie/pielegnacja/ba-neolift.jpg", title: "NeoLift Fusion Therapy", href: `${K}/neolift-fusion-therapy/` },
    { img: "/media/kategorie/pielegnacja/ba-biorepeel.jpg", title: "BioRePeel z mikronakłuwaniem", href: `${P}/biorepeel-mikronakluwanie/` },
    { img: "/media/kategorie/pielegnacja/ba-rosatore.jpg", title: "Dottore Rossatore Xpress", href: `${K}/zabieg-dla-cery-naczyniowej-dottore-rossatore-xpress/` },
    { img: "/media/kategorie/pielegnacja/ba-mangopeel.jpg", title: "MangoPeel DermaQuest", href: `${P}/mangopeel-dermaquest/` },
    { img: "/media/kategorie/pielegnacja/ba-azelaic.jpg", title: "AzelaicPeel DermaQuest", href: `${P}/azelaicpeel-dermaquest/` },
    { img: "/media/kategorie/pielegnacja/ba-endermolift.jpg", title: "Endermolift", href: `${K}/endermolift/` },
  ],
  knowledge: {
    lead: "Fakty o kwasach i peelingach, które pomagają dobrać zabieg do skóry.",
    list: [
      { stat: { v: "AHA · BHA · PHA", l: "trzy grupy kwasów w peelingach" }, q: "Czym różnią się kwasy?", a: [
        "AHA, na przykład glikolowy, mlekowy i migdałowy, przyspieszają odnowę naskórka. BHA, czyli kwas salicylowy, rozpuszcza się w tłuszczu i wnika do porów, dlatego sprawdza się przy trądziku. PHA złuszczają najdelikatniej i nawilżają.",
      ], src: [{ label: "J Drugs Dermatol, 2025", href: "https://jddonline.com/articles/all-things-acids-primer-on-alpha-hydroxy-beta-hydroxy-polyhydroxy-acids-S1545961625P0525X" }, { label: "Kornhauser i in., 2010", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3047947" }] },
      { stat: { v: "3 głębokości", l: "peelingów: powierzchowne, średnie i głębokie" }, q: "Jak głęboko działa peeling?", a: [
        "Im głębiej działa kwas, tym mocniejszy efekt, ale też dłuższe gojenie. W salonie wykonujemy peelingi powierzchowne, które działają w naskórku. Sprawdzają się przy trądziku, przebarwieniach i pierwszych oznakach starzenia.",
      ], src: [{ label: "J Clin Aesthet Dermatol, 2010", href: "https://pubmed.ncbi.nlm.nih.gov/20725555/" }] },
      { stat: { v: "3–5", l: "lekkich peelingów co 2–5 tygodni daje pełny efekt" }, q: "Ile peelingów w serii?", a: [
        "Rozświetlenie często widać już po pierwszym zabiegu, a seria utrwala efekt. BioRePeel robimy częściej: 4–6 zabiegów co 1–2 tygodnie.",
      ], src: [{ label: "American Academy of Dermatology", href: "https://www.aad.org/public/cosmetic/younger-looking/chemical-peels-FAQs" }] },
      { stat: { v: "SPF 50", l: "codziennie po peelingu, także zimą" }, q: "Filtr jest obowiązkowy", a: [
        "Świeży naskórek jest wrażliwszy na słońce i łatwiej o nowe przebarwienia. Jeśli nie możesz unikać słońca w czasie gojenia, wybierzemy łagodniejszy peeling albo przełożymy zabieg.",
      ], src: [{ label: "Cleveland Clinic", href: "https://my.clevelandclinic.org/health/treatments/11010-chemical-peels" }] },
    ],
  },
  visitLead: "Każdą wizytę możemy zacząć od analizy skóry na urządzeniu Dermo Detector AI Pro. Na tej podstawie dobieramy zabieg i pielęgnację domową.",
  visit: [
    { k: "Przed", title: "Analiza skóry", txt: "Seria zdjęć w różnym świetle pokazuje nawilżenie, pory, przebarwienia i zaczerwienienia. Wyniki omawiamy razem.", img: "/media/kategorie/pielegnacja/konsultacja.jpg" },
    { k: "W trakcie", title: "Zabieg", txt: "Oczyszczanie, preparat dobrany do skóry i maska. Większość zabiegów to czysty relaks.", img: "/media/kategorie/pielegnacja/zabieg.jpg" },
    { k: "Po", title: "Efekt i pielęgnacja", txt: "Skóra jest świeża od razu po zabiegu. Podpowiemy, jak dbać o nią w domu.", img: "/media/kategorie/pielegnacja/efekt.jpg" },
  ],
  devices: [],
  safety: {
    no: ["Ciąża i karmienie piersią (dotyczy części peelingów)", "Opryszczka i aktywne infekcje skóry", "Świeża opalenizna przed peelingiem", "Retinoidy doustne w ostatnich miesiącach", "Uszkodzona lub podrażniona skóra"],
    prep: ["Kilka dni przed peelingiem odstaw kwasy i retinol", "Nie opalaj się przed zabiegiem i po nim", "Przyjdź bez makijażu", "Po peelingu codziennie stosuj filtr SPF 50"],
  },
  faq: [
    { q: "Czy po peelingu skóra będzie się łuszczyć?", a: "To zależy od peelingu. Po BioRePeel, PRX-T33 czy PQAge zwykle nie widać złuszczania. Po peelingu Jessnera i Retinol Stem Cell skóra łuszczy się przez kilka dni." },
    { q: "Czy peelingi można robić latem?", a: "Niektóre tak, na przykład BioRePeel, PRX-T33, PQAge, Ferulic Xpress i MangoPeel. Mocniejsze kwasy wykonujemy jesienią i zimą." },
    { q: "Jak często robić oczyszczanie?", a: "To zależy od skóry. Cera tłusta potrzebuje go częściej niż sucha. Rytm dobierzemy po analizie skóry." },
    { q: "Od czego zacząć?", a: "Od analizy skóry. Na jej podstawie zaproponujemy zabieg na start i pielęgnację domową." },
    { q: "Czy są pakiety?", a: "Tak. Przy wielu zabiegach za 4 zabiegi płacisz 10% mniej, a za 5 zabiegów 15% mniej." },
  ],
};
