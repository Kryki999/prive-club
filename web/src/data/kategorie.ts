/** Strony działów (kategorie zabiegów) — jeden szablon (src/components/zabieg/CategoryPage.tsx), treść tutaj.
    Laseroterapia: zabiegi, urządzenia i ceny z obecnych podstron prive-club.pl (12.2026). */
const OLD = "https://prive-club.pl";

/* power: 1 łagodny, 2 średni, 3 mocny (głębsze złuszczanie, dłuższa regeneracja) */
export type Peel = { name: string; href: string; from: string; acids: string; goals: string[]; sensitive: boolean; summer?: boolean; power: 1 | 2 | 3; flake: string };
export type Feature =
  | { kind: "devices"; title: [string, string]; lead: string;
      rows: { id: "wave" | "cavi" | "lpg" | "co2"; name: string; full: string; href: string; img: string; from: string; zones: string[];
        how: string; feel: string; best: string; series: string; scene: string }[] }
  | { kind: "face"; title: [string, string]; lead: string;
      zones: { id: string; name: string; x: number; y: number; items: { name: string; hit: string; from?: string; href: string }[] }[];
      timeline: { title: [string, string]; lead: string; steps: { k: string; t: string; txt: string }[] } }
  | { kind: "color"; title: [string, string]; lead: string; href: string; note: string;
      list: { id: "jednolita" | "balejaz" | "ombre" | "airtouch" | "wielotonowa" | "dekoloryzacja"; name: string; desc: string; for: string; price: string }[] }
  | { kind: "myths"; title: [string, string]; lead: string; list: { myth: string; fact: string }[] }
  | { kind: "needs"; title: [string, string]; lead: string;
      list: { id: string; label: string; name: string; why: string; from?: string; href: string; img: string; alt?: { name: string; why: string; href: string } }[] }
  | { kind: "peels"; title: [string, string]; lead: string;
      goals: { id: string; label: string }[]; peels: Peel[];
      };

export type Category = {
  /* w układzie „guide” wiedza jest zwykle na podstronach; true = pokaż ją też w dziale (np. fakty o męskiej skórze) */
  guideKnowledge?: boolean;
  /** własne słowa działu tam, gdzie szablon mówi „zabieg” (np. fryzjer: usługa, salon) */
  /** fryzjer: strona działu jako wizytówka salonu (Salon.tsx: najczęściej wybierane, cennik, galeria, zespół) */
  salon?: boolean;
  words?: { film?: string; itemsLead?: string; helpT?: string; helpTxt?: string; baLead?: string; tipLink?: string };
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
  /** guide: nowy układ działu — dział pomaga wybrać zabieg (bez animacji, wizyty, sprzętu, bezpieczeństwa i „Okiem kosmetologa”,
      które są na podstronach zabiegów), w zamian sekcja „Jak wybrać”. */
  layout?: "guide";
  guide?: { title?: [string, string]; lead: string; tips: { k: string; t: string; txt: string; href?: string; link?: string }[] };
  knowledge?: { title?: [string, string]; team?: { name: string; sub: string; photos: string[] }; lead: string; list: { stat: { v: string; l: string }; q: string; a: string[]; src?: { label: string; href: string }[] }[] };
  /** „Jak to działa” z animacją (opcjonalne) */
  how?: { art: "hair" | "body" | "collagen" | "peel" | "fiber"; intro: string; lead: string; points: string[] };
  targets?: { title?: [string, string]; lead: string; list: { name: string; hit: string; tone: string }[] };
  visitLead?: string;
  /** blok „Gdy zabiegi to za mało” — przejście do innej firmy/strony (opcjonalne) */
  beyond?: { title: [string, string]; txt: string; btn: string; href: string; img: string };
  ba: { img: string; title: string; href: string }[];
  visit: { k: string; title: string; txt: string; img: string }[];
  devices: { name: string; img: string; txt: string; chips: string[] }[];
  safety: { no: string[]; prep: string[]; noTitle?: string; head?: { title: [string, string]; lead: string } };
  faq: { q: string; a: string }[];
};

export const LASER: Category = {
  layout: "guide",
  guide: {
    lead: "Cztery zasady, które pomagają wybrać zabieg laserowy. Resztę ustalimy na konsultacji.",
    tips: [
      { k: "Problem, nie urządzenie", t: "Zacznij od tego, co chcesz zmienić", txt: "Naczynka, przebarwienia, trądzik i fotoodmładzanie robimy tym samym urządzeniem E-Light. O efekcie decydują filtr i parametry dobrane do problemu, więc wybierasz zabieg po problemie." },
      { k: "Kilka problemów naraz", t: "Przebarwienia, rumień i szara skóra? Fotoodmładzanie", txt: "Jeden zabieg działa na koloryt, zaczerwienienia i blask naraz. Gdy problem jest jeden i wyraźny, lepiej sprawdzi się zabieg celowany.", href: "/laseroterapia/fotoodmladzanie", link: "Zobacz fotoodmładzanie" },
      { k: "Czerwona skóra", t: "Naczynka czy trądzik różowaty?", txt: "Pojedyncze pajączki i rumień to zamykanie naczynek. Rumień z grudkami na środku twarzy to trądzik różowaty, który leczymy innym planem.", href: "/laseroterapia/tradzik", link: "Zobacz trądzik różowaty" },
      { k: "Seria i pakiety", t: "Efekt buduje seria, a w pakiecie płacisz mniej", txt: "Zabiegi E-Light robimy co kilka tygodni, w pakietach 3 i 5 zabiegów do 25% taniej. Depilację w pakietach 6–24 zabiegów." },
    ],
  },
  name: "Laseroterapia", nameEm: "w Gdańsku",
  promise: "Zabiegi światłem na najczęstsze problemy skóry i zbędne owłosienie. Prawie bezboleśnie i bez przerwy w codziennym życiu.",
  scene: "laser",
  chips: [
    { label: "Naczynka", href: "/laseroterapia/zamykanie-naczynek" },
    { label: "Przebarwienia", href: "/laseroterapia/usuwanie-przebarwien" },
    { label: "Trądzik", href: "/laseroterapia/tradzik" },
    { label: "Oznaki starzenia", href: "/laseroterapia/fotoodmladzanie" },
    { label: "Owłosienie", href: "/laseroterapia/depilacja-laserowa" },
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
    { name: "Usuwanie przebarwień", img: "/media/kategorie/laser/przebarwienia.jpg", tags: ["Plamy słoneczne", "Dłonie", "Dekolt"], from: "od 199 zł", href: "/laseroterapia/usuwanie-przebarwien" },
    { name: "Trądzik i trądzik różowaty", img: "/media/kategorie/laser/tradzik.jpg", tags: ["Stany zapalne", "Rumień", "Plecy"], from: "od 199 zł", href: "/laseroterapia/tradzik" },
    { name: "Fotoodmładzanie", img: "/media/kategorie/laser/fotoodmladzanie.jpg", tags: ["Jędrność", "Koloryt", "Szyja"], from: "od 499 zł", href: "/laseroterapia/fotoodmladzanie" },
    { name: "Depilacja laserowa SHR", img: "/media/cards/depilacja.jpg", tags: ["Twarz", "Ciało", "Dla panów"], from: "od 199 zł", href: "/laseroterapia/depilacja-laserowa" },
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
    { img: "/media/kategorie/laser/ba-przebarwienia.jpg", title: "Przebarwienia na dłoniach", href: "/laseroterapia/usuwanie-przebarwien" },
    { img: "/media/kategorie/laser/ba-tradzik.jpg", title: "Trądzik", href: "/laseroterapia/tradzik" },
    { img: "/media/kategorie/laser/ba-rumien.jpg", title: "Trądzik różowaty", href: "/laseroterapia/tradzik" },
    { img: "/media/kategorie/laser/ba-fotoodmladzanie.jpg", title: "Fotoodmładzanie", href: "/laseroterapia/fotoodmladzanie" },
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
  layout: "guide",
  guide: {
    lead: "Metodę dobieramy do przyczyny wypadania i do tego, jak bardzo włosy są już przerzedzone.",
    tips: [
      { k: "Włosy wypadają, ale jest ich jeszcze dużo", t: "Wzmocnij cebulki: Dr Cyj albo mezoterapia", txt: "Peptydy, kwas hialuronowy i witaminy podane w skórę głowy hamują wypadanie i pobudzają odrost. To najczęstszy start.", href: "/leczenie-wypadajacych-wlosow/dr-cyj", link: "Zobacz Dr Cyj" },
      { k: "Łysienie androgenowe", t: "Osocze i fibryna z Twojej krwi", txt: "Czynniki wzrostu z osocza mają najlepiej udokumentowane działanie przy łysieniu androgenowym. Efekt oceniamy po 3–6 miesiącach.", href: "/kosmetologia-estetyczna/osocze-i-fibryna", link: "Zobacz osocze" },
      { k: "Słabe ukrwienie skóry głowy", t: "Karboksyterapia", txt: "CO₂ podany w skórę głowy poprawia ukrwienie, więc cebulki dostają więcej tlenu i składników odżywczych.", href: "/kosmetologia-estetyczna/karboksyterapia", link: "Zobacz karboksyterapię" },
      { k: "Prześwity, zakola, blizny", t: "Trychopigmentacja", txt: "Gdy włosy już nie odrosną, pigment optycznie zagęści fryzurę i ukryje blizny po przeszczepie.", href: "/leczenie-wypadajacych-wlosow/trychopigmentacja", link: "Zobacz trychopigmentację" },
    ],
  },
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
    { name: "Dr Cyj Hair Filler z LED", img: "/media/kategorie/wlosy/cyj.jpg", tags: ["Peptydy", "Kwas hialuronowy", "Lampa LED"], href: "/leczenie-wypadajacych-wlosow/dr-cyj" },
    { name: "Mezoterapia igłowa", img: "/media/kategorie/wlosy/mezo.jpg", tags: ["Witaminy", "Skóra głowy"], href: "/kosmetologia-estetyczna/mezoterapia-iglowa" },
    { name: "Osocze i fibryna", img: "/media/stills/vid-osocze.jpg", tags: ["Czynniki wzrostu", "Z Twojej krwi"], href: "/kosmetologia-estetyczna/osocze-i-fibryna" },
    { name: "Dermapen 4.0 z egzosomami", img: "/media/cards/dermapen.jpg", tags: ["Mikronakłucia", "Egzosomy"], href: "/kosmetologia-estetyczna/dermapen" },
    { name: "Karboksyterapia", img: "/media/kategorie/wlosy/karbo.jpg", tags: ["CO₂", "Ukrwienie"], href: "/kosmetologia-estetyczna/karboksyterapia" },
    { name: "Trychopigmentacja", img: "/media/kategorie/wlosy/trycho.jpg", tags: ["Zagęszczenie", "Blizny po FUE"], from: "od 600 zł", href: "/leczenie-wypadajacych-wlosow/trychopigmentacja" },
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
  layout: "guide",
  guide: {
    lead: "Urządzenia działają na różne warstwy ciała. Wybierz po tym, co najbardziej Ci przeszkadza.",
    tips: [
      { k: "Cellulit i jędrność", t: "Fala uderzeniowa: BTL X-Wave lub Storz Medical", txt: "Rozluźnia zwłóknienia, które ściągają skórę w dołeczki, i pobudza krążenie. Pakiety 4 lub 6 zabiegów.", href: "/modelowanie-sylwetki/fala-uderzeniowa", link: "Zobacz falę uderzeniową" },
      { k: "Miejscowy tłuszczyk", t: "Cavi Lipo DEX", txt: "Ultradźwięki rozbijają komórki tłuszczowe w wybranej partii, a masaż podciśnieniowy wspiera ich usuwanie. Pakiety 3, 5 i 10 zabiegów.", href: "/modelowanie-sylwetki/cavi-lipo-dex", link: "Zobacz Cavi Lipo" },
      { k: "Obrzęki i ciężkie nogi", t: "Endermologia LPG Alliance", txt: "Rolki zasysają i rolują skórę, pobudzając krążenie i drenaż limfatyczny. Dobra na start i jako uzupełnienie innych zabiegów.", href: "/modelowanie-sylwetki/endermologia-lpg", link: "Zobacz LPG" },
      { k: "Rozstępy i wiotka skóra", t: "Karboksyterapia", txt: "CO₂ podany pod skórę poprawia ukrwienie i dotlenienie tkanki, a skóra produkuje więcej kolagenu. Pakiet 8 zabiegów 30% taniej.", href: "/modelowanie-sylwetki/karboksyterapia", link: "Zobacz karboksyterapię" },
    ],
  },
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
    { name: "Fala uderzeniowa", img: "/media/kategorie/sylwetka/btl.jpg", tags: ["BTL X-Wave", "Storz Medical", "Cellulit"], from: "od 299 zł", href: "/modelowanie-sylwetki/fala-uderzeniowa" },
    { name: "Endermologia Cavi Lipo DEX", img: "/media/kategorie/sylwetka/cavi.jpg", tags: ["Kawitacja", "Masaż podciśnieniowy"], from: "od 189 zł", href: "/modelowanie-sylwetki/cavi-lipo-dex" },
    { name: "Endermologia LPG Alliance", img: "/media/kategorie/sylwetka/lpg.jpg", tags: ["Drenaż", "Jędrność"], from: "od 220 zł", href: "/modelowanie-sylwetki/endermologia-lpg" },
    { name: "Karboksyterapia", img: "/media/cards/karboksyterapia.jpg", tags: ["CO₂", "Rozstępy", "Cellulit"], from: "od 279 zł", href: "/modelowanie-sylwetki/karboksyterapia" },
  ],
  how: {
    art: "body",
    intro: "Cellulit to płaty tkanki tłuszczowej, które wypychają skórę ku górze. Słabe krążenie i zastoje wody jeszcze ten efekt wzmacniają.",
    lead: "Fala akustyczna i masaż podciśnieniowy rozluźniają tkankę i pobudzają krążenie oraz drenaż. Z każdym zabiegiem skóra robi się gładsza i bardziej jędrna.",
    points: ["Działamy w głąb tkanki, bez nacinania skóry", "Urządzenia łączymy w plan pod Twoją sylwetkę", "Efekt widać po serii zabiegów"],
  },
  feature: {
    kind: "devices",
    title: ["Cztery metody,", "różne cele"],
    lead: "Wybierz metodę, a zobaczysz, jak pracuje w tkance, na jakie partie ciała się sprawdza i ile kosztuje.",
    rows: [
      { id: "wave", name: "Fala uderzeniowa", full: "Fala uderzeniowa BTL i Storz", href: "/modelowanie-sylwetki/fala-uderzeniowa", img: "/media/kategorie/sylwetka/btl.jpg", from: "od 299 zł",
        zones: ["Brzuch", "Uda", "Pośladki", "Biodra", "Ramiona"], how: "Fala akustyczna dużej energii dociera w głąb tkanki podskórnej. Rozluźnia zwłóknienia, które ściągają skórę w dołeczki, i pobudza krążenie. Pracujemy na dwóch urządzeniach: BTL X-Wave i Storz Medical.", feel: "Wibracje i przyjemne ciepło", best: "Cellulit, wiotka skóra", series: "Pakiety 4 lub 6 zabiegów", scene: "Fala rozchodzi się w tkance" },
      { id: "cavi", name: "Cavi Lipo DEX", full: "Endermologia Cavi Lipo DEX", href: "/modelowanie-sylwetki/cavi-lipo-dex", img: "/media/kategorie/sylwetka/cavi.jpg", from: "od 189 zł",
        zones: ["Brzuch", "Uda", "Pośladki", "Ramiona", "Plecy", "Podbródek"], how: "Ultradźwięki tworzą w tkance tłuszczowej mikropęcherzyki, które rozbijają komórki tłuszczowe. Masaż podciśnieniowy wspiera drenaż.", feel: "Bezbolesny, przyjemny", best: "Miejscowy tłuszczyk, cellulit", series: "Pakiety 3, 5 i 10 zabiegów", scene: "Mikropęcherzyki w tkance tłuszczowej" },
      { id: "lpg", name: "LPG Alliance", full: "Endermologia LPG Alliance", href: "/modelowanie-sylwetki/endermologia-lpg", img: "/media/kategorie/sylwetka/lpg.jpg", from: "od 220 zł",
        zones: ["Uda", "Pośladki", "Brzuch", "Ramiona", "Plecy"], how: "Głowica z rolkami zasysa i roluje skórę. Pobudza krążenie i drenaż limfatyczny, a skóra z czasem robi się jędrniejsza.", feel: "Jak relaksujący masaż, w specjalnym kombinezonie", best: "Drenaż, cellulit, jędrność", series: "30, 40 lub 50 minut, pakiety 5 i 10 zabiegów", scene: "Rolki i podciśnienie pobudzają drenaż" },
      { id: "co2", name: "Karboksyterapia", full: "Karboksyterapia ciała", href: "/modelowanie-sylwetki/karboksyterapia", img: "/media/cards/karboksyterapia.jpg", from: "od 279 zł",
        zones: ["Brzuch", "Uda", "Pośladki", "Biodra", "Ramiona"], how: "Pod skórę podajemy niewielką ilość CO₂. Tkanka odpowiada lepszym ukrwieniem i dotlenieniem, a skóra produkuje więcej kolagenu.", feel: "Krótkie rozpieranie lub mrowienie", best: "Rozstępy, cellulit, wiotka skóra", series: "Pakiet 8 zabiegów 30% taniej", scene: "CO₂ poprawia ukrwienie tkanki" },
    ],
  },
  ba: [
    { img: "/media/kategorie/sylwetka/ba-uda.jpg", title: "Fala uderzeniowa: uda", href: "/modelowanie-sylwetki/fala-uderzeniowa" },
    { img: "/media/kategorie/sylwetka/ba-brzuch.jpg", title: "Endermologia Cavi Lipo DEX", href: "/modelowanie-sylwetki/cavi-lipo-dex" },
    { img: "/media/kategorie/sylwetka/ba-karbo.jpg", title: "Karboksyterapia", href: "/modelowanie-sylwetki/karboksyterapia" },
    { img: "/media/kategorie/sylwetka/ba-posladki.jpg", title: "Fala uderzeniowa: pośladki", href: "/modelowanie-sylwetki/fala-uderzeniowa" },
    { img: "/media/kategorie/sylwetka/ba-cellulit.jpg", title: "Fala uderzeniowa: tył ud", href: "/modelowanie-sylwetki/fala-uderzeniowa" },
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

/* ── Kosmetologia estetyczna — 10 podstron (12 zabiegów ze starej strony: osocze+fibryna i mezoterapia ręczna+Vital Injector połączone).
      Układ „guide”: dział pomaga wybrać zabieg (mapa twarzy + „Jak wybrać”), szczegóły są na podstronach.
      Ceny „od” = najniższa pozycja cennika ze starej strony. Przeciwwskazania i przygotowanie: do potwierdzenia przez salon. ── */
export const AESTHETIC: Category = {
  layout: "guide",
  guide: {
    lead: "Pięć wskazówek, które pomagają wybrać zabieg. Resztę dopasujemy na konsultacji, po ocenie skóry.",
    tips: [
      { k: "Sucha, zmęczona skóra", t: "Nawilżenie i blask: mezoterapia albo osocze", txt: "Mezoterapia igłowa dostarcza kwas hialuronowy i witaminy. Osocze i fibryna z Twojej krwi lepiej sprawdzą się, gdy skóra potrzebuje regeneracji.", href: "/kosmetologia-estetyczna/mezoterapia-iglowa", link: "Zobacz mezoterapię" },
      { k: "Wiotkość i zmarszczki", t: "Stymulator, RF czy kolagen?", txt: "Stymulatory poprawiają gęstość i nawilżenie całej skóry. RF mikroigłowa mocniej napina wiotką skórę i owal. Tropokolagen wzmacnia cienką skórę z drobnymi zmarszczkami.", href: "/kosmetologia-estetyczna/stymulatory-tkankowe", link: "Zobacz stymulatory" },
      { k: "Cienie pod oczami", t: "Najpierw sprawdzamy, skąd się biorą", txt: "Na cienką i suchą skórę najlepiej działa mezoterapia pod oczy albo fibryna. Gdy cień daje prześwitujące naczynie, lepiej sprawdzi się karboksyterapia.", href: "/kosmetologia-estetyczna/mezoterapia-pod-oczy", link: "Zobacz mezoterapię pod oczy" },
      { k: "Blizny i rozstępy", t: "Cała powierzchnia czy pojedyncza blizna?", txt: "Pory i ślady po trądziku na całej twarzy wygładza Dermapen 4.0 albo RF mikroigłowa. Pojedyncze blizny i rozstępy opracowujemy punktowo metodą ScarINK.", href: "/kosmetologia-estetyczna/usuwanie-blizn-scarink", link: "Zobacz ScarINK" },
      { k: "Drugi podbródek", t: "Miejscowy tłuszcz: lipoliza", txt: "Preparat rozpuszcza tłuszcz pod brodą albo na małej partii ciała. Gdy skóra jest też wiotka, łączymy lipolizę z RF mikroigłową.", href: "/kosmetologia-estetyczna/lipoliza-iniekcyjna", link: "Zobacz lipolizę" },
    ],
  },
  name: "Kosmetologia", nameEm: "estetyczna", crumb: "Kosmetologia estetyczna",
  promise: "Zabiegi, które pobudzają skórę do odbudowy. Na zmarszczki, wiotkość, blizny i zmęczoną cerę, z efektem, który narasta tygodniami.",
  scene: "estetyczna",
  chips: [],
  video: { title: "Kosmetologia estetyczna", poster: "/media/stills/vid-osocze.jpg", dur: "0:36" },
  facts: [
    { k: "Zabiegi", v: "10 metod" },
    { k: "Odczucia", v: "ze znieczuleniem" },
    { k: "Efekt", v: "narasta tygodniami" },
    { k: "Cena", v: "od 220 zł" },
  ],
  filters: ["Zmarszczki i jędrność", "Okolice oczu", "Nawilżenie", "Blizny i rozstępy", "Ciało"],
  items: [
    { name: "Stymulatory tkankowe", img: "/media/kategorie/estetyczna/stymulatory.jpg", tags: ["Profhilo", "Sunekos"], from: "od 650 zł", goals: ["Zmarszczki i jędrność", "Okolice oczu"], href: "/kosmetologia-estetyczna/stymulatory-tkankowe" },
    { name: "Osocze i fibryna", img: "/media/kategorie/estetyczna/fibryna.jpg", tags: ["PRP lub PRF", "Z Twojej krwi"], from: "od 599 zł", goals: ["Nawilżenie", "Zmarszczki i jędrność", "Okolice oczu"], href: "/kosmetologia-estetyczna/osocze-i-fibryna" },
    { name: "Dermapen 4.0", img: "/media/cards/dermapen.jpg", tags: ["Pory", "Blizny", "Koloryt"], from: "od 799 zł", goals: ["Blizny i rozstępy", "Zmarszczki i jędrność"], href: "/kosmetologia-estetyczna/dermapen" },
    { name: "RF mikroigłowa", img: "/media/kategorie/estetyczna/rf.jpg", tags: ["Ujędrnienie", "Blizny"], from: "od 799 zł", goals: ["Zmarszczki i jędrność", "Blizny i rozstępy", "Ciało"], href: "/kosmetologia-estetyczna/radiofrekwencja-mikroiglowa" },
    { name: "Mezoterapia igłowa", img: "/media/kategorie/estetyczna/mezo.jpg", tags: ["Ręcznie lub Vital Injector", "Nawilżenie"], from: "od 350 zł", goals: ["Nawilżenie", "Ciało"], href: "/kosmetologia-estetyczna/mezoterapia-iglowa" },
    { name: "Mezoterapia pod oczy", img: "/media/stills/vid-okolice-oka.jpg", tags: ["Cienie", "Kurze łapki"], from: "od 350 zł", goals: ["Okolice oczu"], href: "/kosmetologia-estetyczna/mezoterapia-pod-oczy" },
    { name: "Tropokolagen Guna", img: "/media/kategorie/estetyczna/tropokolagen.jpg", tags: ["Kolagen", "Szyja"], from: "od 400 zł", goals: ["Zmarszczki i jędrność", "Okolice oczu"], href: "/kosmetologia-estetyczna/tropokolagen-guna" },
    { name: "Karboksyterapia twarzy", img: "/media/zabiegi/karbof/v-zabieg.jpg", tags: ["Cienie pod oczami", "Skóra głowy"], from: "od 220 zł", goals: ["Okolice oczu", "Zmarszczki i jędrność"], href: "/kosmetologia-estetyczna/karboksyterapia" },
    { name: "Lipoliza iniekcyjna", img: "/media/kategorie/estetyczna/lipoliza.jpg", tags: ["Podbródek", "Brzuch"], from: "od 350 zł", goals: ["Ciało"], href: "/kosmetologia-estetyczna/lipoliza-iniekcyjna" },
    { name: "Usuwanie blizn ScarINK", img: "/media/cards/blizny.jpg", tags: ["Blizny", "Rozstępy"], from: "od 200 zł", goals: ["Blizny i rozstępy", "Ciało"], href: "/kosmetologia-estetyczna/usuwanie-blizn-scarink" },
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
        { name: "Tropokolagen Guna", hit: "wzmacnia rusztowanie skóry, spłyca drobne zmarszczki", from: "od 400 zł", href: "/kosmetologia-estetyczna/tropokolagen-guna" },
        { name: "Stymulatory tkankowe", hit: "pobudzają skórę do produkcji kolagenu", from: "od 650 zł", href: "/kosmetologia-estetyczna/stymulatory-tkankowe" },
        { name: "Radiofrekwencja mikroigłowa", hit: "napina i zagęszcza skórę", from: "od 799 zł", href: "/kosmetologia-estetyczna/radiofrekwencja-mikroiglowa" },
      ] },
      { id: "oczy", name: "Okolice oczu", x: 29, y: 52, items: [
        { name: "Mezoterapia pod oczy", hit: "cienie, opuchlizna, kurze łapki", from: "od 350 zł", href: "/kosmetologia-estetyczna/mezoterapia-pod-oczy" },
        { name: "Karboksyterapia twarzy", hit: "lepsze ukrwienie i jaśniejsze cienie", from: "od 220 zł", href: "/kosmetologia-estetyczna/karboksyterapia" },
        { name: "Fibryna PRF", hit: "regeneracja cienkiej skóry pod oczami", from: "od 799 zł", href: "/kosmetologia-estetyczna/osocze-i-fibryna" },
      ] },
      { id: "policzki", name: "Policzki i skóra twarzy", x: 61, y: 62, items: [
        { name: "Dermapen 4.0", hit: "pory, blizny potrądzikowe, koloryt", from: "od 799 zł", href: "/kosmetologia-estetyczna/dermapen" },
        { name: "Mezoterapia igłowa", hit: "nawilżenie i odżywienie skóry", from: "od 500 zł", href: "/kosmetologia-estetyczna/mezoterapia-iglowa" },
        { name: "Osocze PRP", hit: "regeneracja i blask", from: "od 799 zł", href: "/kosmetologia-estetyczna/osocze-i-fibryna" },
        { name: "ScarINK", hit: "punktowo na blizny potrądzikowe", from: "od 450 zł", href: "/kosmetologia-estetyczna/usuwanie-blizn-scarink" },
      ] },
      { id: "owal", name: "Owal i podbródek", x: 37, y: 76, items: [
        { name: "Stymulatory tkankowe", hit: "jędrność i wyraźniejszy owal", from: "od 650 zł", href: "/kosmetologia-estetyczna/stymulatory-tkankowe" },
        { name: "Lipoliza podbródka", hit: "drugi podbródek", from: "od 350 zł", href: "/kosmetologia-estetyczna/lipoliza-iniekcyjna" },
        { name: "Radiofrekwencja mikroigłowa", hit: "napięcie wiotkiej skóry", from: "od 799 zł", href: "/kosmetologia-estetyczna/radiofrekwencja-mikroiglowa" },
      ] },
      { id: "szyja", name: "Szyja i dekolt", x: 46, y: 90, items: [
        { name: "Mezoterapia igłowa", hit: "twarz, szyja i dekolt", from: "od 700 zł", href: "/kosmetologia-estetyczna/mezoterapia-iglowa" },
        { name: "Tropokolagen Guna", hit: "gęstość i jędrność cienkiej skóry", from: "od 400 zł", href: "/kosmetologia-estetyczna/tropokolagen-guna" },
        { name: "Karboksyterapia twarzy", hit: "szyja i dekolt", from: "od 349 zł", href: "/kosmetologia-estetyczna/karboksyterapia" },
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
    { img: "/media/kategorie/estetyczna/ba-dermapen.jpg", title: "Dermapen 4.0", href: "/kosmetologia-estetyczna/dermapen" },
    { img: "/media/kategorie/estetyczna/ba-fibryna.jpg", title: "Osocze i fibryna", href: "/kosmetologia-estetyczna/osocze-i-fibryna" },
    { img: "/media/kategorie/estetyczna/ba-stymulatory.jpg", title: "Stymulatory tkankowe", href: "/kosmetologia-estetyczna/stymulatory-tkankowe" },
    { img: "/media/kategorie/estetyczna/ba-rf.jpg", title: "RF mikroigłowa", href: "/kosmetologia-estetyczna/radiofrekwencja-mikroiglowa" },
    { img: "/media/kategorie/estetyczna/ba-karbo.jpg", title: "Karboksyterapia twarzy", href: "/kosmetologia-estetyczna/karboksyterapia" },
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
export const CARE: Category = {
  layout: "guide",
  guide: {
    lead: "Zabiegi pielęgnacyjne różnią się tym, co robią ze skórą. Wybierz po tym, czego Twoja skóra potrzebuje najbardziej.",
    tips: [
      { k: "Nie wiesz, od czego zacząć", t: "Analiza skóry Dermo Detector", txt: "Zdjęcia w kilku rodzajach światła pokazują nawilżenie, przebarwienia, naczynka i pory. Na tej podstawie układamy plan zabiegów.", href: "/kosmetologia-pielegnacyjna/analiza-skory", link: "Zobacz analizę skóry" },
      { k: "Zaskórniki i pory", t: "Oczyszczanie: ręczne, oxybrazja albo kawitacja", txt: "Zaskórniki usuwa tylko oczyszczanie manualne. Na rozszerzone pory i szarą cerę wystarczy oxybrazja albo peeling kawitacyjny.", href: "/kosmetologia-pielegnacyjna/oczyszczanie-manualne", link: "Zobacz oczyszczanie manualne" },
      { k: "Sucha lub czerwona skóra", t: "Dottore NMF albo Rossatore", txt: "Ściągnięta, odwodniona skóra potrzebuje NMF Xpress. Rumień i naczynka wycisza Rossatore Xpress.", href: "/kosmetologia-pielegnacyjna/dottore-nmf-xpress", link: "Zobacz NMF Xpress" },
      { k: "Jędrność i owal", t: "Bez igieł: Kobido, Endermolift, Storz, NeoLift", txt: "Masaż Kobido to start i relaks. Endermolift i Storz Medical pobudzają kolagen, a NeoLift jest najmocniejszy, dla skóry dojrzałej.", href: "/kosmetologia-pielegnacyjna/neolift", link: "Zobacz NeoLift" },
      { k: "Trądzik, przebarwienia, zmarszczki", t: "Peeling chemiczny dobrany do skóry", txt: "Odpowiedz na trzy pytania w wyszukiwarce peelingów niżej. Podpowie, od którego zacząć.", href: "#dobierz", link: "Dobierz peeling" },
    ],
  },
  name: "Kosmetologia pielęgnacyjna", nameEm: "i peelingi", crumb: "Pielęgnacja i peelingi",
  promise: "Oczyszczanie, nawilżenie, masaże, zabiegi na jędrność i peelingi chemiczne. Od szybkiego odświeżenia skóry po pracę z trądzikiem i przebarwieniami.",
  scene: "pielegnacja",
  chips: [],
  video: { title: "Kosmetologia pielęgnacyjna", poster: "/media/stills/vid-tradzik.jpg", dur: "0:44" },
  facts: [
    { k: "Na start", v: "analiza skóry" },
    { k: "Zabiegi", v: "15 + 13 peelingów" },
    { k: "Rekonwalescencja", v: "zwykle bez przerwy" },
    { k: "Cena", v: "od 150 zł" },
  ],
  filters: ["Oczyszczanie", "Nawilżenie", "Jędrność", "Peelingi", "Relaks"],
  items: [
    { name: "Analiza skóry Dermo Detector", img: "/media/kategorie/pielegnacja/analiza.jpg", tags: ["AI", "Plan pielęgnacji"], from: "od 299 zł", href: "/kosmetologia-pielegnacyjna/analiza-skory" },
    { name: "Oczyszczanie manualne", img: "/media/kategorie/pielegnacja/oczyszczanie.jpg", tags: ["Zaskórniki", "Pory"], from: "350 zł", goals: ["Oczyszczanie"], href: "/kosmetologia-pielegnacyjna/oczyszczanie-manualne" },
    { name: "Oxybrazja", img: "/media/kategorie/pielegnacja/oxy.jpg", tags: ["Oczyszczenie", "Dotlenienie"], from: "od 220 zł", goals: ["Oczyszczanie", "Nawilżenie"], href: "/kosmetologia-pielegnacyjna/oxybrazja" },
    { name: "Peeling kawitacyjny", img: "/media/kategorie/pielegnacja/kawitacja.jpg", tags: ["Ultradźwięki", "Pory"], from: "od 220 zł", goals: ["Oczyszczanie"], href: "/kosmetologia-pielegnacyjna/peeling-kawitacyjny" },
    { name: "Mikrodermabrazja", img: "/media/kategorie/pielegnacja/mikro.jpg", tags: ["Diament", "Gładkość"], from: "od 220 zł", goals: ["Oczyszczanie"], href: "/kosmetologia-pielegnacyjna/mikrodermabrazja" },
    { name: "Geneo", img: "/media/kategorie/pielegnacja/geneo.jpg", tags: ["Tlen", "Blask"], from: "od 350 zł", goals: ["Nawilżenie", "Oczyszczanie"], href: "/kosmetologia-pielegnacyjna/geneo" },
    { name: "Oxygenating Trio PCA", img: "/media/kategorie/pielegnacja/trio.jpg", tags: ["Dotlenienie", "Antyoksydanty"], from: "od 350 zł", goals: ["Nawilżenie"], href: "/kosmetologia-pielegnacyjna/oxygenating-trio-pca" },
    { name: "Dottore NMF Xpress", img: "/media/kategorie/pielegnacja/dottore.jpg", tags: ["Nawilżenie", "Bariera skóry"], from: "od 350 zł", goals: ["Nawilżenie"], href: "/kosmetologia-pielegnacyjna/dottore-nmf-xpress" },
    { name: "Dottore Rossatore Xpress", img: "/media/kategorie/pielegnacja/rosatore.jpg", tags: ["Naczynka", "Rumień"], from: "od 350 zł", goals: ["Nawilżenie"], href: "/kosmetologia-pielegnacyjna/dottore-rossatore-xpress" },
    { name: "Terapia światłem LED", img: "/media/kategorie/pielegnacja/led.jpg", tags: ["Czerwone", "Niebieskie", "Zielone"], from: "150 zł", goals: ["Relaks"], href: "/kosmetologia-pielegnacyjna/terapia-swiatlem-led" },
    { name: "Masaż Kobido", img: "/media/kategorie/pielegnacja/kobido.jpg", tags: ["Lifting", "Relaks"], from: "280 zł", goals: ["Jędrność", "Relaks"], href: "/kosmetologia-pielegnacyjna/masaz-kobido" },
    { name: "Masaż twarzy", img: "/media/kategorie/pielegnacja/masaz.jpg", tags: ["Relaks", "Obrzęki"], from: "200 zł", goals: ["Relaks"], href: "/kosmetologia-pielegnacyjna/masaz-twarzy" },
    { name: "Endermolift LPG", img: "/media/kategorie/pielegnacja/endermolift.jpg", tags: ["Owal", "Bez igieł"], from: "od 250 zł", goals: ["Jędrność"], href: "/kosmetologia-pielegnacyjna/endermolift" },
    { name: "Storz Medical na twarz", img: "/media/kategorie/pielegnacja/storz.jpg", tags: ["Fala akustyczna", "Kolagen"], from: "250 zł", goals: ["Jędrność"], href: "/kosmetologia-pielegnacyjna/storz-medical-twarz" },
    { name: "NeoLift Fusion Therapy", img: "/media/kategorie/pielegnacja/neolift.jpg", tags: ["Owal twarzy", "Bez igieł"], from: "450 zł", goals: ["Jędrność"], href: "/kosmetologia-pielegnacyjna/neolift" },
    { name: "BioRePeel", img: "/media/kategorie/pielegnacja/biorepeel.jpg", tags: ["Bez złuszczania", "Trądzik"], from: "od 370 zł", goals: ["Peelingi", "Oczyszczanie"], href: "/peelingi-chemiczne/biorepeel" },
    // peelingi chemiczne na końcu listy: widać je we „Wszystkie” i po kliknięciu filtra „Peelingi”
    { name: "PRX-T33", img: "/media/zabiegi/prx/p-koloryt.jpg", tags: ["Bez złuszczania", "Jędrność"], from: "od 370 zł", goals: ["Peelingi", "Jędrność"], href: "/peelingi-chemiczne/prx-t33" },
    { name: "PQAge", img: "/media/zabiegi/pqage/film.jpg", tags: ["Biostymulacja", "Zmarszczki"], from: "od 370 zł", goals: ["Peelingi", "Jędrność"], href: "/peelingi-chemiczne/pqage" },
    { name: "PCA Skin", img: "/media/zabiegi/pca/film.jpg", tags: ["Trądzik", "Przebarwienia"], from: "od 370 zł", goals: ["Peelingi", "Oczyszczanie"], href: "/peelingi-chemiczne/pca-skin" },
    { name: "Ferulic Xpress", img: "/media/zabiegi/feru/film.jpg", tags: ["Blask", "Antyoksydanty"], from: "od 370 zł", goals: ["Peelingi", "Nawilżenie"], href: "/peelingi-chemiczne/ferulic-xpress" },
    { name: "AzelaicPeel DermaQuest", img: "/media/zabiegi/azel/film.jpg", tags: ["Trądzik", "Zaczerwienienia"], from: "od 370 zł", goals: ["Peelingi", "Oczyszczanie"], href: "/peelingi-chemiczne/azelaicpeel" },
    { name: "Zabieg dyniowy DermaQuest", img: "/media/zabiegi/dynia/film.jpg", tags: ["Enzymy", "Szara cera"], from: "od 370 zł", goals: ["Peelingi", "Oczyszczanie"], href: "/peelingi-chemiczne/zabieg-dyniowy" },
    { name: "Hibiscus Mandelic DermaQuest", img: "/media/zabiegi/hibi/film.jpg", tags: ["Cera wrażliwa", "Koloryt"], from: "od 370 zł", goals: ["Peelingi"], href: "/peelingi-chemiczne/hibiscus-mandelic" },
    { name: "MangoLift DermaQuest", img: "/media/zabiegi/mangol/v-serum.jpg", tags: ["Jędrność", "Blask"], from: "od 370 zł", goals: ["Peelingi", "Jędrność"], href: "/peelingi-chemiczne/mangolift" },
    { name: "MangoPeel DermaQuest", img: "/media/zabiegi/mangop/film.jpg", tags: ["Przebarwienia", "Szara cera"], from: "od 370 zł", goals: ["Peelingi"], href: "/peelingi-chemiczne/mangopeel" },
    { name: "Retinol Stem Cell Frax", img: "/media/zabiegi/retin/film.jpg", tags: ["Retinol", "Zmarszczki"], from: "od 370 zł", goals: ["Peelingi", "Jędrność"], href: "/peelingi-chemiczne/retinol-stem-cell" },
    { name: "Peeling Jessnera", img: "/media/zabiegi/jessner/v-peeling.jpg", tags: ["Trądzik", "Blizny"], from: "od 370 zł", goals: ["Peelingi", "Oczyszczanie"], href: "/peelingi-chemiczne/peeling-jessnera" },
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
    lead: "Odpowiedz na 3 krótkie pytania, a dobierzemy peelingi dla Ciebie.",
    goals: [
      { id: "tradzik", label: "Trądzik i pory" },
      { id: "przebarwienia", label: "Przebarwienia" },
      { id: "zmarszczki", label: "Zmarszczki i jędrność" },
      { id: "szara", label: "Szara, zmęczona cera" },
      { id: "blizny", label: "Blizny" },
      { id: "naczynka", label: "Naczynka i zaczerwienienia" },
    ],
    peels: [
      { name: "BioRePeel", href: "/peelingi-chemiczne/biorepeel", from: "od 370 zł", acids: "TCA, kwasy owocowe, witaminy", goals: ["tradzik", "przebarwienia", "szara", "zmarszczki"], sensitive: true, summer: true, power: 2, flake: "bez widocznego złuszczania" },
      { name: "BioRePeel z mikronakłuwaniem", href: "/peelingi-chemiczne/biorepeel", from: "od 370 zł", acids: "BioRePeel i mikroigły", goals: ["blizny", "zmarszczki", "przebarwienia", "tradzik"], sensitive: false, power: 3, flake: "zaczerwienienie do doby" },
      { name: "PRX-T33", href: "/peelingi-chemiczne/prx-t33", from: "od 370 zł", acids: "TCA, nadtlenek wodoru, kwas kojowy", goals: ["zmarszczki", "przebarwienia", "blizny"], sensitive: true, summer: true, power: 2, flake: "bez widocznego złuszczania" },
      { name: "PQAge", href: "/peelingi-chemiczne/pqage", from: "od 370 zł", acids: "peeling rewitalizujący z biostymulacją", goals: ["zmarszczki", "szara"], sensitive: true, summer: true, power: 1, flake: "bez intensywnego złuszczania" },
      { name: "PCA Skin", href: "/peelingi-chemiczne/pca-skin", from: "od 370 zł", acids: "migdałowy, mlekowy, salicylowy, TCA", goals: ["tradzik", "naczynka", "przebarwienia", "blizny"], sensitive: false, power: 2, flake: "delikatne, krótkie" },
      { name: "Ferulic Xpress", href: "/peelingi-chemiczne/ferulic-xpress", from: "od 370 zł", acids: "ferulowy, fitowy, laktobionowy", goals: ["szara", "przebarwienia", "zmarszczki"], sensitive: true, summer: true, power: 1, flake: "lekkie zaczerwienienie" },
      { name: "AzelaicPeel DermaQuest", href: "/peelingi-chemiczne/azelaicpeel", from: "od 370 zł", acids: "kwas azelainowy", goals: ["tradzik", "naczynka", "przebarwienia"], sensitive: true, power: 1, flake: "zwykle delikatne" },
      { name: "Zabieg dyniowy DermaQuest", href: "/peelingi-chemiczne/zabieg-dyniowy", from: "od 370 zł", acids: "enzymy z dyni, witaminy A i C", goals: ["szara", "tradzik"], sensitive: true, power: 1, flake: "bez intensywnego złuszczania" },
      { name: "Hibiscus Mandelic DermaQuest", href: "/peelingi-chemiczne/hibiscus-mandelic", from: "od 370 zł", acids: "migdałowy i kwasy z hibiskusa", goals: ["naczynka", "szara", "zmarszczki", "tradzik"], sensitive: true, power: 1, flake: "bez intensywnego złuszczania" },
      { name: "MangoLift DermaQuest", href: "/peelingi-chemiczne/mangolift", from: "od 370 zł", acids: "mango, witamina C", goals: ["zmarszczki", "szara"], sensitive: true, power: 1, flake: "łagodny" },
      { name: "MangoPeel DermaQuest", href: "/peelingi-chemiczne/mangopeel", from: "od 370 zł", acids: "mango, kwasy owocowe", goals: ["szara", "przebarwienia"], sensitive: true, summer: true, power: 1, flake: "delikatne" },
      { name: "Retinol Stem Cell Frax", href: "/peelingi-chemiczne/retinol-stem-cell", from: "od 370 zł", acids: "retinol, roślinne komórki macierzyste", goals: ["zmarszczki", "przebarwienia"], sensitive: false, summer: false, power: 3, flake: "łuszczenie przez kilka dni" },
      { name: "Peeling Jessnera", href: "/peelingi-chemiczne/peeling-jessnera", from: "od 370 zł", acids: "salicylowy, mlekowy, rezorcyna", goals: ["tradzik", "blizny", "przebarwienia"], sensitive: false, summer: false, power: 3, flake: "łuszczenie przez kilka dni" },
    ],
  },
  ba: [
    { img: "/media/kategorie/pielegnacja/ba-neolift.jpg", title: "NeoLift Fusion Therapy", href: "/kosmetologia-pielegnacyjna/neolift" },
    { img: "/media/kategorie/pielegnacja/ba-biorepeel.jpg", title: "BioRePeel z mikronakłuwaniem", href: "/peelingi-chemiczne/biorepeel" },
    { img: "/media/kategorie/pielegnacja/ba-rosatore.jpg", title: "Dottore Rossatore Xpress", href: "/kosmetologia-pielegnacyjna/dottore-rossatore-xpress" },
    { img: "/media/kategorie/pielegnacja/ba-mangopeel.jpg", title: "MangoPeel DermaQuest", href: "/peelingi-chemiczne/mangopeel" },
    { img: "/media/kategorie/pielegnacja/ba-azelaic.jpg", title: "AzelaicPeel DermaQuest", href: "/peelingi-chemiczne/azelaicpeel" },
    { img: "/media/kategorie/pielegnacja/ba-endermolift.jpg", title: "Endermolift", href: "/kosmetologia-pielegnacyjna/endermolift" },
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

/* ── Salon fryzjerski — usługi i ceny z podstron prive-club.pl/fryzjer, /przedluzanie-wlosow, /rekonstrukcja-wlosow,
      /prostowanie-keratynowe (12.2026). Ceny „od” = najniższa pozycja; przy koloryzacji w cenie strzyżenie i modelowanie. ── */
const F = "/fryzjer";
export const HAIRSALON: Category = {
  layout: "guide",
  guide: {
    lead: "Pięć wskazówek, które pomagają wybrać usługę. Resztę ustalimy na konsultacji.",
    tips: [
      { k: "Puszące się włosy", t: "Keratyna czy True Keratin?", txt: "Chcesz prostych włosów, wybierz prostowanie keratynowe. Chcesz tylko gładkości, a włosy mają zachować ruch, wybierz True Keratin.", href: `${F}/prostowanie-keratynowe`, link: "Zobacz prostowanie keratynowe" },
      { k: "Zniszczone włosy", t: "Najpierw odbudowa, potem reszta", txt: "Po rozjaśnianiu zacznij od rekonstrukcji. Kolor i stylizacja lepiej wyglądają na mocnych włosach.", href: `${F}/rekonstrukcja-wlosow`, link: "Zobacz rekonstrukcję" },
      { k: "Zapuszczanie", t: "Nie ścinaj długości", txt: "Rozdwojone końce usunie polerowanie Split-Ender, a brakującą długość od razu dadzą pasma.", href: `${F}/polerowanie-split-ender`, link: "Zobacz Split-Ender" },
      { k: "Kolor", t: "Chcesz rzadziej bywać w salonie?", txt: "Balejaż, sombre i Air Touch zostawiają naturalną nasadę, więc odrost rośnie łagodnie i nie widać linii.", href: `${F}/koloryzacja`, link: "Zobacz techniki koloryzacji" },
      { k: "Panowie", t: "Własna strefa dla mężczyzn", txt: "Fade, undercut, odsiwianie i trwała męska. Strzyżenie od 60 zł.", href: `${F}/strefa-dla-mezczyzn`, link: "Zobacz strefę dla mężczyzn" },
    ],
  },
  salon: true,
  words: {
    film: "Zobacz salon",
    itemsLead: "Wybierz, co chcesz zrobić z włosami, a pokażemy, jak wygląda wizyta i ile kosztuje.",
    helpT: "Nie wiesz, co wybrać?",
    helpTxt: "Na konsultacji obejrzymy Twoje włosy i podpowiemy, co da najlepszy efekt.",
    baLead: "Prawdziwe efekty z naszego salonu. Po lewej przed, po prawej po wizycie.",
    tipLink: "Zobacz usługę",
  },
  name: "Salon", nameEm: "fryzjerski", crumb: "Salon fryzjerski",
  promise: "Strzyżenie, koloryzacja, keratyna, przedłużanie i odbudowa włosów. Dla kobiet i mężczyzn, w tym samym miejscu co kosmetologia.",
  scene: "fryzjer",
  chips: [],
  video: { title: "Salon fryzjerski", poster: "/media/reels/strzyzenie-loop.jpg", dur: "0:27" },
  facts: [
    { k: "Strzyżenie", v: "od 160 zł" },
    { k: "Koloryzacja", v: "od 350 zł" },
    { k: "W cenie koloru", v: "strzyżenie i modelowanie" },
    { k: "Panowie", v: "od 60 zł" },
  ],
  filters: ["Cięcie i styl", "Kolor", "Wygładzanie", "Regeneracja", "Długość"],
  items: [
    { name: "Koloryzacja", img: "/media/fryzjer/koloryzacja.jpg", tags: ["Balejaż", "Air Touch", "Sombre"], from: "od 350 zł", goals: ["Kolor"], href: `${F}/koloryzacja` },
    { name: "Strzyżenie i modelowanie", img: "/media/fryzjer/strzyzenie.jpg", tags: ["Dobór do twarzy", "Fale Hollywood"], from: "od 160 zł", goals: ["Cięcie i styl"], href: `${F}/strzyzenie-i-modelowanie` },
    { name: "Prostowanie keratynowe", img: "/media/fryzjer/keratyna.jpg", tags: ["Bez puszenia", "Brazylijskie"], from: "od 250 zł", goals: ["Wygładzanie"], href: `${F}/prostowanie-keratynowe` },
    { name: "Terapia True Keratin", img: "/media/fryzjer/true-keratin/card.jpg", tags: ["Wygładzenie", "Połysk"], from: "od 400 zł", goals: ["Wygładzanie", "Regeneracja"], href: `${F}/true-keratin` },
    { name: "Przedłużanie włosów", img: "/media/fryzjer/przedluzanie.jpg", tags: ["Taśmy", "Keratyna", "Nano ringi"], goals: ["Długość"], href: `${F}/przedluzanie-wlosow` },
    { name: "Rekonstrukcja włosów", img: "/media/fryzjer/rekonstrukcja.jpg", tags: ["Odbudowa", "Nawilżenie"], from: "od 200 zł", goals: ["Regeneracja"], href: `${F}/rekonstrukcja-wlosow` },
    { name: "Rytuał SPA dla włosów", img: "/media/fryzjer/spa.jpg", tags: ["Peeling", "Maska", "Masaż"], from: "od 250 zł", goals: ["Regeneracja"], href: `${F}/rytual-spa` },
    { name: "Polerowanie Split-Ender", img: "/media/fryzjer/split-ender.jpg", tags: ["Bez skracania", "Końcówki"], from: "od 49 zł", goals: ["Regeneracja", "Długość"], href: `${F}/polerowanie-split-ender` },
    { name: "Flising i trwała", img: "/media/fryzjer/trwala.jpg", tags: ["Loki", "Objętość"], from: "od 400 zł", goals: ["Cięcie i styl"], href: `${F}/flising-i-trwala` },
    { name: "Strefa dla mężczyzn", img: "/media/fryzjer/meskie.jpg", tags: ["Fade", "Odsiwianie"], from: "od 60 zł", href: `${F}/strefa-dla-mezczyzn` },
  ],
  feature: {
    kind: "needs",
    title: ["Co potrzebują", "Twoje włosy"],
    lead: "Wybierz, co Ci przeszkadza, a pokażemy usługę, która to rozwiąże.",
    list: [
      { id: "puszenie", label: "Puszą się i nie układają", name: "Prostowanie keratynowe", why: "Keratyna wygładza łuski i utrwala się ciepłem. Włosy są proste i gładkie przez kilka tygodni.", from: "od 250 zł", href: `${F}/prostowanie-keratynowe`, img: "/media/fryzjer/keratyna.jpg",
        alt: { name: "True Keratin", why: "Gdy chcesz gładkości, ale bez prostowania na blachę.", href: `${F}/true-keratin` } },
      { id: "zniszczone", label: "Zniszczone po rozjaśnianiu", name: "Rekonstrukcja włosów", why: "Cztery preparaty odbudowują wnętrze włosa. Poprawę widać po pierwszej wizycie.", from: "od 200 zł", href: `${F}/rekonstrukcja-wlosow`, img: "/media/fryzjer/rekonstrukcja.jpg",
        alt: { name: "Rytuał SPA", why: "Gdy włosy są przede wszystkim suche i zmęczone.", href: `${F}/rytual-spa` } },
      { id: "koncowki", label: "Rozdwojone końcówki", name: "Polerowanie Split-Ender", why: "Usuwamy zniszczone końce na całej długości, bez skracania włosów.", from: "od 49 zł", href: `${F}/polerowanie-split-ender`, img: "/media/fryzjer/split-ender.jpg",
        alt: { name: "Strzyżenie", why: "Gdy chcesz też zmienić kształt fryzury.", href: `${F}/strzyzenie-i-modelowanie` } },
      { id: "dlugosc", label: "Za krótkie albo za rzadkie", name: "Przedłużanie włosów", why: "Pasma z naturalnych włosów dają długość i gęstość od razu. Metodę dobieramy do Twoich włosów.", href: `${F}/przedluzanie-wlosow`, img: "/media/fryzjer/przedluzanie.jpg" },
      { id: "kolor", label: "Kolor bez wyrazu", name: "Koloryzacja", why: "Od jednego koloru po Air Touch. Strzyżenie i modelowanie są w cenie.", from: "od 350 zł", href: `${F}/koloryzacja`, img: "/media/fryzjer/koloryzacja.jpg" },
      { id: "objetosc", label: "Brak objętości", name: "Flising i trwała", why: "Skręt od delikatnej fali po loki podnosi włosy od nasady na kilka tygodni.", from: "od 400 zł", href: `${F}/flising-i-trwala`, img: "/media/fryzjer/trwala.jpg" },
      { id: "zmiana", label: "Chcę nowej fryzury", name: "Strzyżenie i modelowanie", why: "Dobieramy cięcie do kształtu twarzy i tego, ile masz czasu rano.", from: "od 160 zł", href: `${F}/strzyzenie-i-modelowanie`, img: "/media/fryzjer/strzyzenie.jpg" },
    ],
  },
  ba: [],
  visitLead: "Każdą usługę zaczynamy od rozmowy o efekcie i oceny kondycji włosów.",
  visit: [
    { k: "Przed", title: "Konsultacja", txt: "Oglądamy włosy, rozmawiamy o efekcie i dobieramy technikę oraz pielęgnację.", img: "/media/kategorie/fryzjer/konsultacja.jpg" },
    { k: "W trakcie", title: "Usługa", txt: "Kolor, cięcie albo odbudowa. Przy koloryzacji strzyżenie i modelowanie są w cenie.", img: "/media/kategorie/fryzjer/zabieg.jpg" },
    { k: "Po", title: "Efekt i pielęgnacja", txt: "Pokażemy, jak odtworzyć fryzurę w domu i jakich kosmetyków używać.", img: "/media/kategorie/fryzjer/efekt.jpg" },
  ],
  devices: [],
  safety: { no: [], prep: [] },
  faq: [
    { q: "Czy w cenie koloryzacji jest strzyżenie?", a: "Tak. Ceny koloryzacji obejmują strzyżenie i modelowanie." },
    { q: "Czym różni się keratyna od True Keratin i rekonstrukcji?", a: "Prostowanie keratynowe daje proste włosy. True Keratin wygładza, ale nie prostuje na blachę. Rekonstrukcja odbudowuje włosy zniszczone rozjaśnianiem i stylizacją." },
    { q: "Ile trwa koloryzacja?", a: "Od godziny do kilku godzin przy rozjaśnianiu. Czas zależy od techniki i długości włosów." },
    { q: "Jaką metodą przedłużacie włosy?", a: "Taśmową, keratynową albo nano ringami. Metodę dobieramy do rodzaju i kondycji Twoich włosów, a cenę podajemy na konsultacji." },
    { q: "Czy strzyżecie panów?", a: "Tak. Klasyczne strzyżenie, fade, undercut, odsiwianie i trwała, od 60 zł." },
  ],
};

/* ── Zabiegi dla panów — lista z prive-club.pl/zabiegi-dla-panow + strefa męska z /fryzjer/strefa-dla-mezczyzn (12.2026).
      Zabiegi prowadzą do istniejących podstron działów. ── */
export const MEN: Category = {
  layout: "guide",
  guideKnowledge: true,
  guide: {
    lead: "Panowie robią te same zabiegi co panie, tylko z innych powodów. Zacznij od tego, co Ci przeszkadza.",
    tips: [
      { k: "Włosy na plecach, klatce lub karku", t: "Depilacja laserowa", txt: "Trwale zmniejsza owłosienie i kończy z podrażnieniem i wrastającymi włosami po goleniu. Seria 4–6 zabiegów.", href: "/laseroterapia/depilacja-laserowa", link: "Zobacz depilację" },
      { k: "Wypadające włosy i zakola", t: "Dr Cyj albo osocze, potem trychopigmentacja", txt: "Póki mieszki działają, wzmacniamy je preparatami i czynnikami wzrostu. Gdzie włosy już nie odrosną, pigment optycznie zagęści fryzurę.", href: "/leczenie-wypadajacych-wlosow", link: "Zobacz leczenie włosów" },
      { k: "Boczki, brzuch, drugi podbródek", t: "Cavi Lipo DEX albo lipoliza", txt: "Cavi Lipo DEX działa na większe partie ciała, a lipoliza punktowo, na przykład na podbródek. Na oporny tłuszczyk, gdy dieta i ruch już nie wystarczają.", href: "/modelowanie-sylwetki/cavi-lipo-dex", link: "Zobacz Cavi Lipo DEX" },
      { k: "Pory, przetłuszczanie, trądzik", t: "Oczyszczanie i peeling", txt: "Męska skóra produkuje więcej sebum. Oczyszczanie manualne usuwa zaskórniki, a peeling dobierzesz w 3 pytaniach.", href: "/kosmetologia-pielegnacyjna#dobierz", link: "Dobierz peeling" },
      { k: "Zmarszczki i zmęczona twarz", t: "Stymulatory, osocze albo Dermapen", txt: "Pobudzają skórę do produkcji kolagenu. Efekt jest naturalny, bez zmiany rysów twarzy.", href: "/kosmetologia-estetyczna", link: "Zobacz kosmetologię estetyczną" },
    ],
  },
  name: "Zabiegi", nameEm: "dla panów", crumb: "Dla panów",
  promise: "Kosmetologia nie jest tylko dla kobiet. Depilacja, skóra, sylwetka i włosy, w salonie, w którym panowie mają też własną strefę fryzjerską.",
  scene: "panowie",
  chips: [],
  video: { title: "Zabiegi dla panów", poster: "/media/reels/panowie-loop.jpg", dur: "0:33" },
  facts: [
    { k: "Zabiegi", v: "twarz, ciało, włosy" },
    { k: "Strzyżenie", v: "od 60 zł" },
    { k: "Depilacja", v: "od 199 zł" },
    { k: "Rekonwalescencja", v: "zwykle bez przerwy" },
  ],
  filters: ["Twarz", "Ciało", "Włosy"],
  items: [
    { name: "Depilacja laserowa", img: "/media/kategorie/panowie/depilacja.jpg", tags: ["Plecy", "Klatka", "Kark"], from: "od 199 zł", goals: ["Ciało", "Twarz"], href: "/laseroterapia/depilacja-laserowa" },
    { name: "Dr Cyj Hair Filler", img: "/media/kategorie/wlosy/cyj.jpg", tags: ["Wypadanie włosów", "LED"], goals: ["Włosy"], href: "/leczenie-wypadajacych-wlosow/dr-cyj" },
    { name: "Osocze i fibryna", img: "/media/stills/vid-osocze.jpg", tags: ["Skóra głowy", "Twarz"], from: "od 599 zł", goals: ["Włosy", "Twarz"], href: "/kosmetologia-estetyczna/osocze-i-fibryna" },
    { name: "Trychopigmentacja", img: "/media/kategorie/wlosy/trycho.jpg", tags: ["Zakola", "Blizny po przeszczepie"], from: "od 600 zł", goals: ["Włosy"], href: "/leczenie-wypadajacych-wlosow/trychopigmentacja" },
    { name: "Cavi Lipo DEX", img: "/media/kategorie/sylwetka/cavi.jpg", tags: ["Boczki", "Brzuch"], from: "od 189 zł", goals: ["Ciało"], href: "/modelowanie-sylwetki/cavi-lipo-dex" },
    { name: "Lipoliza iniekcyjna", img: "/media/kategorie/estetyczna/lipoliza.jpg", tags: ["Podbródek", "Brzuch"], from: "od 350 zł", goals: ["Ciało", "Twarz"], href: "/kosmetologia-estetyczna/lipoliza-iniekcyjna" },
    { name: "Oczyszczanie manualne", img: "/media/kategorie/pielegnacja/oczyszczanie.jpg", tags: ["Zaskórniki", "Pory"], from: "350 zł", goals: ["Twarz"], href: "/kosmetologia-pielegnacyjna/oczyszczanie-manualne" },
    { name: "Peelingi", img: "/media/kategorie/pielegnacja/biorepeel.jpg", tags: ["Pory", "Trądzik", "Blizny"], from: "od 370 zł", goals: ["Twarz"], href: "/kosmetologia-pielegnacyjna#dobierz" },
    { name: "Stymulatory tkankowe", img: "/media/cards/stymulatory.jpg", tags: ["Jędrność", "Zmarszczki"], from: "od 650 zł", goals: ["Twarz"], href: "/kosmetologia-estetyczna/stymulatory-tkankowe" },
    { name: "Dermapen 4.0", img: "/media/cards/dermapen.jpg", tags: ["Pory", "Blizny potrądzikowe"], from: "od 799 zł", goals: ["Twarz"], href: "/kosmetologia-estetyczna/dermapen" },
    { name: "Laser na trądzik i naczynka", img: "/media/cards/peelingi-laser.jpg", tags: ["Trądzik", "Naczynka"], goals: ["Twarz"], href: "/laseroterapia/tradzik" },
    { name: "Karboksyterapia", img: "/media/cards/karboksyterapia.jpg", tags: ["Cienie pod oczami", "Skóra głowy"], from: "od 220 zł", goals: ["Twarz", "Włosy"], href: "/kosmetologia-estetyczna/karboksyterapia" },
    { name: "Strzyżenie męskie", img: "/media/kategorie/panowie/fade.jpg", tags: ["Fade", "Undercut", "Klasyczne"], from: "od 60 zł", goals: ["Włosy"], href: "/fryzjer/strefa-dla-mezczyzn" },
    { name: "Odsiwianie i koloryzacja", img: "/media/kategorie/panowie/strzyzenie.jpg", tags: ["Siwizna", "Kolor"], from: "od 200 zł", goals: ["Włosy"], href: "/fryzjer/strefa-dla-mezczyzn" },
    { name: "Trwała dla panów", img: "/media/kategorie/panowie/trwala.jpg", tags: ["Loki", "Objętość"], from: "od 350 zł", goals: ["Włosy"], href: "/fryzjer/strefa-dla-mezczyzn" },
  ],
  feature: {
    kind: "myths",
    title: ["Mit czy", "fakt?"],
    lead: "Najczęstsze obawy panów przed pierwszą wizytą. Kliknij kartę, żeby sprawdzić, jak jest naprawdę.",
    list: [
      { myth: "Kosmetologia jest tylko dla kobiet.", fact: "Męska skóra też się starzeje, przetłuszcza i reaguje na golenie. Zabiegi dobieramy do niej inaczej, bo jest grubsza i produkuje więcej sebum." },
      { myth: "Depilacja laserowa to zabieg dla kobiet.", fact: "Panowie depilują plecy, klatkę, kark i brzuch. To też skuteczny sposób na wrastające włosy po goleniu." },
      { myth: "Na wypadanie włosów nic nie pomoże.", fact: "W badaniach osocze zwiększało gęstość włosów przy łysieniu androgenowym. Ważne, żeby zacząć, zanim mieszki zanikną." },
      { myth: "Po zabiegu wszyscy zobaczą, że coś robiłem.", fact: "Większość zabiegów nie zostawia śladów. Po mezoterapii czy peelingu skóra bywa zaczerwieniona najwyżej przez dobę." },
      { myth: "Boczki znikną tylko na siłowni.", fact: "Ruch to podstawa, ale miejscowy tłuszczyk bywa oporny. Lipoliza i Cavi Lipo DEX działają punktowo na brzuch, boczki i podbródek." },
    ],
  },
  ba: [],
  knowledge: {
    lead: "Fakty o męskiej skórze i włosach, na których opieramy zabiegi.",
    list: [
      { stat: { v: "30–50%", l: "mężczyzn do 50. roku życia ma łysienie androgenowe" }, q: "Wypadanie włosów to nie wyrok", a: [
        "To najczęstsza przyczyna wypadania włosów u mężczyzn. Z czasem mieszki się zmniejszają i przestają odrastać, dlatego im wcześniej zaczniesz działać, tym więcej da się zachować.",
      ], src: [{ label: "Endotext, NCBI", href: "https://www.ncbi.nlm.nih.gov/books/NBK278957" }, { label: "Przegląd, 2015", href: "https://pubmed.ncbi.nlm.nih.gov/25905192" }] },
      { stat: { v: "ok. 25%", l: "grubsza jest skóra mężczyzn" }, q: "Męska skóra jest inna", a: [
        "Jest grubsza, ma więcej kolagenu i produkuje więcej sebum. Dlatego łatwiej o rozszerzone pory i błyszczenie, a parametry zabiegów dobieramy inaczej niż u kobiet.",
      ], src: [{ label: "Rahrovan i in., Int J Womens Dermatol, 2018", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6116811" }] },
      { stat: { v: "4–6", l: "zabiegów depilacji to minimum dla trwałego efektu" }, q: "Koniec z podrażnieniem po goleniu", a: [
        "Golenie brody, karku czy klatki często kończy się podrażnieniem i wrastającymi włosami. Depilacja laserowa trwale zmniejsza owłosienie i jest jedną z najskuteczniejszych metod na ten problem.",
      ], src: [{ label: "StatPearls: Laser Hair Removal", href: "https://www.ncbi.nlm.nih.gov/books/NBK507861" }, { label: "Dermatol Ther, 2004", href: "https://pubmed.ncbi.nlm.nih.gov/15113283/" }] },
      { stat: { v: "0 dni", l: "przerwy po większości zabiegów" }, q: "Dyskretnie i bez przerwy w pracy", a: [
        "Depilacja, peeling czy endermologia nie wymagają przerwy. Wizytę umówisz rano i od razu wrócisz do swoich zajęć.",
      ] },
    ],
  },
  visitLead: "Zaczynamy od krótkiej rozmowy o tym, co chcesz poprawić. Zabieg dobieramy do męskiej skóry.",
  visit: [
    { k: "Przed", title: "Konsultacja", txt: "Rozmawiamy o celu i oceniamy skórę lub włosy. Bez zbędnych formalności.", img: "/media/kategorie/panowie/konsultacja.jpg" },
    { k: "W trakcie", title: "Zabieg", txt: "Konkretnie i komfortowo. Większość zabiegów nie wymaga przygotowania ani przerwy.", img: "/media/kategorie/panowie/zabieg.jpg" },
    { k: "Po", title: "Efekt", txt: "Wracasz do pracy od razu. Fryzurę warto odświeżać co 3–6 tygodni.", img: "/media/kategorie/panowie/efekt.jpg" },
  ],
  devices: [],
  safety: {
    no: ["Stany zapalne i infekcje skóry w miejscu zabiegu", "Świeża opalenizna przed depilacją i laserem", "Choroby nowotworowe i zaburzenia krzepnięcia", "Rozrusznik serca (przy części urządzeń)"],
    prep: ["Przed depilacją ogol miejsce zabiegu dzień wcześniej", "Nie opalaj się przed laserem", "Przed zabiegiem na twarz ogol się dzień wcześniej, nie tuż przed wizytą", "Przy zabiegach na sylwetkę pij więcej wody"],
  },
  faq: [
    { q: "Czy depilacja pleców boli?", a: "Przy każdym błysku czujesz krótkie ciepło lub szczypnięcie. Większość panów dobrze to znosi." },
    { q: "Ile zabiegów depilacji potrzebuję?", a: "Zwykle minimum 4–6 co 4–6 tygodni, bo światło działa tylko na włosy w fazie wzrostu." },
    { q: "Czy po zabiegu na twarz mogę iść do pracy?", a: "Zwykle tak. Po mezoterapii czy peelingu skóra może być zaczerwieniona przez dobę." },
    { q: "Co pomoże na wypadające włosy?", a: "Zaczynamy od oceny skóry głowy. Najczęściej proponujemy osocze, mezoterapię lub Dr Cyj Hair Filler." },
    { q: "Czy strzyżecie brody?", a: "Zapytaj przy rezerwacji. W strefie dla mężczyzn robimy strzyżenie, odsiwianie, koloryzację i trwałą." },
    { q: "Czy zabiegi dla panów są inne niż dla pań?", a: "To te same metody, ale parametry dobieramy do męskiej skóry: jest grubsza i bardziej tłusta, a zarost wymaga innego przygotowania." },
  ],
};
