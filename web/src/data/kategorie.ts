/** Strony działów (kategorie zabiegów) — jeden szablon (src/components/zabieg/CategoryPage.tsx), treść tutaj.
    Laseroterapia: zabiegi, urządzenia i ceny z obecnych podstron prive-club.pl (12.2026). */
const OLD = "https://prive-club.pl";

export type Category = {
  name: string; nameEm: string; promise: string; scene: string;
  chips: { label: string; href: string }[];
  video: { title: string; poster: string; dur: string };
  facts: { k: string; v: string }[];
  items: { name: string; img: string; tags: string[]; from: string; href: string }[];
  targets: { lead: string; list: { name: string; hit: string; tone: string }[] };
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
