/** Strony działów (kategorie zabiegów) — jeden szablon (src/components/zabieg/CategoryPage.tsx), treść tutaj.
    Laseroterapia: zabiegi, urządzenia i ceny z obecnych podstron prive-club.pl (12.2026). */
const OLD = "https://prive-club.pl";

export type Category = {
  name: string; nameEm: string; promise: string; scene: string;
  chips: { label: string; href: string }[];
  video: { title: string; poster: string; dur: string };
  facts: { k: string; v: string }[];
  items: { name: string; img: string; tags: string[]; from?: string; href: string }[];
  /** „Jak to działa” z animacją (opcjonalne) */
  how?: { art: "hair"; intro: string; lead: string; points: string[] };
  targets: { title?: [string, string]; lead: string; list: { name: string; hit: string; tone: string }[] };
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
  name: "Leczenie wypadających", nameEm: "włosów",
  promise: "Zabiegi, które wzmacniają cebulki i pobudzają odrost. Dla kobiet i mężczyzn, przy przerzedzeniu, wypadaniu po stresie i łysieniu androgenowym.",
  scene: "wlosy",
  chips: [],
  video: { title: "Mezoterapia skóry głowy", poster: "/media/stills/vid-mezoterapia-glowy.jpg", dur: "0:40" },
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
  faq: [
    { q: "Czy zabiegi bolą?", a: "Większość osób znosi je dobrze. Przy zabiegach z igłą czujesz krótkie ukłucia, a uczucie zależy od wrażliwości skóry głowy." },
    { q: "Ile zabiegów potrzebuję?", a: "Zwykle serię kilku zabiegów. Ich liczbę i odstępy dobieramy na konsultacji, w zależności od przyczyny i nasilenia wypadania." },
    { q: "Kiedy zobaczę efekty?", a: "Najpierw zwykle słabnie wypadanie. Nowe, mocniejsze włosy widać po kilku miesiącach, bo tyle potrzebują, żeby odrosnąć." },
    { q: "Czy to pomoże przy łysieniu androgenowym?", a: "Zabiegi mogą wzmocnić włosy i spowolnić wypadanie. Przy zaawansowanym łysieniu lepszym wyjściem bywa przeszczep lub trychopigmentacja." },
    { q: "Czy robicie przeszczepy włosów?", a: "Przeszczepy FUE i DHI wykonują lekarze w Hair Clinic Privé w Gdańsku. U nas możesz przygotować skórę głowy przed przeszczepem i wzmacniać włosy po nim." },
  ],
};
