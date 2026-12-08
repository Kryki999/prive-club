/* Privé — treści strony głównej (przeniesione z lookdevu: build.py + gen2.py).
   Kategorie i zabiegi z prive-club.pl (odczyt 19.11.2026); opinie z profilu Booksy. Ceny celowo pominięte. */

export const HANDLE = "@prive_beauty_hair";
export const BOOKSY = "https://booksy.com/pl-pl/98864_prive-beauty-hair_salon-kosmetyczny_20383_gdansk";
export const PHONE = { href: "tel:+48506815708", label: "+48 506 815 708" };
export const INSTAGRAM = "https://www.instagram.com/prive_beauty_hair_official/";

export type Ph = "hair" | "skin" | "salon" | "plum" | "studio" | "neon" | "nails";

/** Rolki 9:16 w pasku pod hero: tytuł = klucz w MEDIA.reels */
export type ReelItem = { ph: Ph; title: string; cat: string; dur: string };
export const REELS: ReelItem[] = [
  { ph: "neon", title: "Depilacja laserowa", cat: "Laseroterapia", dur: "0:45" },
  { ph: "neon", title: "Laser na przebarwienia", cat: "Laseroterapia", dur: "0:32" },
  { ph: "skin", title: "Blizny i rozstępy", cat: "Kosmetologia estetyczna", dur: "0:42" },
  { ph: "skin", title: "Kosmetologia nie tylko dla kobiet", cat: "Zabiegi dla panów", dur: "0:33" },
  { ph: "plum", title: "Endermologia LPG", cat: "Modelowanie sylwetki", dur: "0:46" },
  { ph: "plum", title: "Fala uderzeniowa", cat: "Modelowanie sylwetki", dur: "0:48" },
  { ph: "skin", title: "Trądzik i stany zapalne", cat: "Kosmetologia estetyczna", dur: "0:44" },
  { ph: "hair", title: "Koloryzacja", cat: "Fryzjer", dur: "0:29" },
  { ph: "hair", title: "Rytuał SPA dla włosów", cat: "Fryzjer", dur: "0:52" },
  { ph: "hair", title: "Strzyżenie i modelowanie", cat: "Fryzjer", dur: "0:27" },
  { ph: "hair", title: "True Keratin", cat: "Fryzjer", dur: "0:31" },
];

/** Trzy filary — karty-wejścia do oferty */
export type World = { tone: "nude" | "rose" | "lilac"; ph: Ph; name: string; desc: string; chips: string[]; href: string };
export const WORLDS: World[] = [
  { tone: "nude", ph: "hair", name: "Włosy", desc: "Fryzjerstwo, rekonstrukcja i przedłużanie.", chips: ["Fryzjer", "Rekonstrukcja i keratyna", "Przedłużanie"], href: "#wlosy" },
  { tone: "rose", ph: "skin", name: "Twarz", desc: "Kosmetologia, peelingi, laser i PMU.", chips: ["Kosmetologia", "Peelingi i laser", "Makijaż permanentny"], href: "#twarz" },
  { tone: "lilac", ph: "plum", name: "Ciało", desc: "Modelowanie sylwetki i depilacja.", chips: ["Modelowanie sylwetki", "Karboksyterapia i lipoliza", "Depilacja"], href: "#cialo" },
];

/** Panele oferty: trzy filary + dodatek „dla panów” (bez numeru, ciemny) */
export type OfferPanel = {
  id: string; tone: "nude" | "rose" | "lilac" | "dark"; n: string; cat: string;
  /** nagłówek; fragment w *gwiazdkach* = kursywa szeryfowa */
  h: string; lead: string; ph: Ph; reel: string;
  cards: [title: string, desc: string][];
  btn?: string; href?: string;
};
export const PANELS: OfferPanel[] = [
  {
    id: "technologie", tone: "rose", n: "01", cat: "Laser i sylwetka", h: "Laseroterapia i modelowanie *sylwetki*",
    lead: "Naczynka, przebarwienia, zbędne owłosienie i cellulit. Pracujemy na oryginalnych urządzeniach E‑Light, SHR, BTL i LPG.",
    ph: "neon", reel: "Laser na przebarwienia", btn: "Oferta laser i sylwetka",
    cards: [
      ["Laser na naczynka i przebarwienia", "E-Light IPL+RF: naczynka, rumień, przebarwienia, trądzik i fotoodmładzanie."],
      ["Depilacja laserowa", "SHR Epil Motion: szybka i komfortowa depilacja dla niej i dla niego."],
      ["Modelowanie sylwetki", "BTL X-Wave, Storz Medical, endermologia LPG Alliance i Cavi Lipo DEX na cellulit i jędrność."],
    ],
  },
  {
    id: "kosmetologia", tone: "lilac", n: "02", cat: "Kosmetologia", h: "Kosmetologia *zaawansowana*",
    lead: "Gdy domowa pielęgnacja już nie wystarcza. Mikroigłową RF, stymulatory tkankowe i osocze dobieramy po analizie skóry.",
    ph: "skin", reel: "Diagnoza skóry", btn: "Oferta kosmetologia",
    cards: [
      ["Mikronakłuwanie i peelingi", "RF mikroigłowa, Dermapen 4.0 oraz peelingi PCA Skin, DermaQuest i PRX-T33."],
      ["Stymulatory i osocze", "Stymulatory tkankowe, osocze bogatopłytkowe, mezoterapia, karboksyterapia i lipoliza."],
      ["Makijaż permanentny", "Brwi i usta wykonywane przez Anastasia PMU, z wizytą korygującą."],
    ],
  },
  {
    id: "panowie", tone: "dark", n: "03", cat: "Dla panów", h: "Strefa dla *panów*",
    lead: "Depilacja laserowa, skóra twarzy i sylwetka. Krótkie wizyty i jasny plan, bez zbędnych rytuałów.",
    ph: "studio", reel: "Strefa dla mężczyzn", btn: "Oferta dla panów", href: "/zabiegi-dla-panow",
    cards: [
      ["Ciało i depilacja", "Depilacja laserowa, lipoliza, endermologia i karboksyterapia."],
      ["Kosmetolog dla panów", "Peelingi chemiczne, stymulatory tkankowe i osocze bogatopłytkowe."],
      ["Fryzjer męski", "Strzyżenie i stylizacja, a gdy włosy słabną, kuracja wzmacniająca Dr Cyj."],
    ],
  },
  {
    id: "wlosy", tone: "nude", n: "04", cat: "Włosy", h: "Włosy i skóra *głowy*",
    lead: "Najpierw skóra głowy, potem fryzura. Kuracje na wypadanie, odbudowa włosa, strzyżenie i koloryzacja.",
    ph: "hair", reel: "Koloryzacja i stylizacja", btn: "Oferta włosy",
    cards: [
      ["Skóra głowy i wypadanie włosów", "Mezoterapia skóry głowy i kuracja wzmacniająca Dr Cyj z lampą LED."],
      ["Rekonstrukcja i keratyna", "Odbudowa włosa, rytuał SPA dla włosów i wygładzanie True Keratin."],
      ["Fryzjer", "Strzyżenie, koloryzacja, modelowanie i przedłużanie włosów."],
    ],
  },
];

/** Opinie w sekcji „Co mówią o nas” — karty przewijają się same; opinie przeplatane kamieniami milowymi z platform.
    Kamień milowy (kind: "ms") pokazuje się tylko z prawdziwą liczbą — Google / Facebook / Instagram dopisz, gdy salon poda dane:
      { kind: "ms", p: "Google", big: "4,9", unit: "/ 5", line: "średnia z 312 opinii w Google", fade: "orchid" },
      { kind: "ms", p: "Facebook", big: "5 200", line: "obserwujących na Facebooku", fade: "lilac" },
      { kind: "ms", p: "Instagram", big: "12 tys.", line: "obserwujących na Instagramie", fade: "night" },
    (liczby powyżej to tylko przykład formatu) */
export type Review = { kind?: "op"; who: string; svc: string; by: string; txt: string; whoTodo?: boolean; todo?: boolean };
export type Milestone = { kind: "ms"; p: string; big: string; unit?: string; line: string; fade: "sunset" | "orchid" | "lilac" | "night" };
export type Opinion = Review | Milestone;
// Prawdziwe opinie 5★ z profilu salonu na Booksy (pobrane 23.11.2026). Treść bez zmian; usunięte tylko emoji i spacje przed kropką.
export const OPINIONS: Opinion[] = [
  { who: "Emilia", svc: "Koloryzacja 1 kolor", by: "Agata", txt: "Bardzo miła wizyta, wszystko przebiegło sprawnie w przyjemnej atmosferze. Kolor wyszedł dokładnie tak, jak oczekiwałam. Polecam" },
  { who: "Karolina", svc: "Makijaż permanentny brwi", by: "Anastazja", txt: "Brwi wyszły cudowne! Jestem bardzo zadowolona z pracy Pani Anastazji, mogę serdecznie polecić!" },
  { kind: "ms", p: "Booksy", big: "4,9", unit: "/ 5", line: "średnia ocen klientek na Booksy", fade: "sunset" },
  { who: "Magdalena", svc: "Depilacja laserowa", by: "Julia", txt: "Super miejsce, Pani Julia najlepsza!! Spokojnie i jasno tłumaczy, wprowadza bezpieczną atmosferę, polecam każdemu!!" },
  { who: "Paula", svc: "Koloryzacja sombre/ombre", by: "Nikola", txt: "Jestem bardzo zadowolona z koloryzacji u Pani Nikoli. Zależało mi na naturalnych i nie za jasnych pasemkach i wyszło obłędnie. Dziękuję" },
  { who: "Natalia", svc: "Fotoodmładzanie laserowe", by: "Anastazja", txt: "Wizyty w Prive to zawsze świetnie wykonana usługa. Wracam i będę wracać. Polecam :)" },
  { kind: "ms", p: "Booksy", big: "2 100+", line: "opinii klientek salonu na Booksy", fade: "night" },
  { who: "Anna", svc: "Laserowe zamykanie naczynek", by: "Julia", txt: "Czułam się zaopiekowana na każdym etapie, profesjonalizm i opieka, super" },
  { who: "Kasia", svc: "Tonowanie włosów", by: "Nikola", txt: "W lepsze ręce nie mogłam trafić, Pani Nikola perfekcyjnie dobrała kolor i zrobiła idealne cięcie. Jestem zachwycona!" },
  { who: "Emilia", svc: "Korekta brwi", by: "Anastazja", txt: "Pani Anastazja, przemiła osoba, robi cudne i bardzo naturalne brwi. Polecam gorąco i serdecznie pozdrawiam" },
  { who: "Izabela", svc: "Fala uderzeniowa Storz Medical", by: "Julia", txt: "Polecam serdecznie. Pani Julia jest cudowna. Efekty zabiegów 100%. Profesjonalizm" },
  { who: "Kamila", svc: "Strzyżenie damskie", by: "Luda", txt: "Super! Obcinam włosy u Pani Ludy już 3 raz. Wszystko jest wykonane perfekcyjnie!" },
  { who: "Monika", svc: "Makijaż permanentny ust", by: "Anastazja", txt: "Profesjonalnie i z ogromną uwagą na moje potrzeby i oczekiwania. Polecam." },
  { who: "Kaja", svc: "Koloryzacja balejaż", by: "Agata", txt: "Kolejna bardzo udana wizyta, przepiękny blond, świetne cięcie a to wszystko w bardzo przyjemnej atmosferze" },
  { kind: "ms", p: "Booksy", big: "4,9", unit: "/ 5", line: "średnia ocen klientek na Booksy", fade: "sunset" },
  { who: "Dominika", svc: "Depilacja laserowa", by: "Monika", txt: "U Pani Moniki jak zawsze super profesjonalnie, dokładnie, a przy tym miło i sympatycznie :)" },
  { who: "Wiktoria", svc: "Stylizacja rzęs i brwi", by: "Julia", txt: "Bardzo polecam Panią Julię. Profesjonalnie wykonana usługa i bardzo miła atmosfera :)" },
  { who: "Marianna", svc: "Koloryzacja balejaż", by: "Luda", txt: "Pani Luda jest perfekcjonistką i za każdym razem kolor wychodzi przepięknie. Serdecznie dziękuję i polecam z całego serca!" },
  { who: "Ewa", svc: "Peeling azelainowy", by: "Monika", txt: "Zabieg dobrany do moich potrzeb, jak zawsze w miłej atmosferze" },
  { who: "Małgorzata", svc: "Odświeżenie brwi", by: "Anastazja", txt: "To moja kolejna wizyta w PRIVE, tym razem odświeżenie brwi. Kształt i wykonanie świetne, polecam bardzo" },
  { kind: "ms", p: "Booksy", big: "2 100+", line: "opinii klientek salonu na Booksy", fade: "night" },
  { who: "Kasia", svc: "Endermologia LPG Alliance", by: "Julia", txt: "Polecam Panią Julię. Duża wiedza i świetny kontakt z klientem." },
  { who: "Jolanta", svc: "Strzyżenie damskie", by: "Kasia", txt: "Jestem bardzo zadowolona z usługi fryzjerskiej. Polecam. Jestem już umówiona na następną wizytę" },
  { who: "Alla", svc: "Zamykanie naczynek", by: "Julia", txt: "Bardzo profesjonalna oraz miła obsługa. Zabieg wykonany perfekcyjnie. Polecam" },
];

/** Przed / po — pliki w /media/ba/{slug}-przed.jpg i -po.jpg (suwak).
    split = jedno zdjęcie, na którym przed i po są już obok siebie (np. pół głowy po keratynie) — bez suwaka,
    tylko linia w miejscu podziału (wartość w % szerokości). Na stronie głównej tylko estetyczne przykłady —
    mocniejsze „przed” (np. naczynka) zostają na podstronach zabiegów. */
export type BeforeAfter = { slug: string; title: string; cat: string; start: number; split?: number };
export const BEFORE_AFTER: BeforeAfter[] = [
  // trzy najbardziej widoczne efekty z podstron (te same proporcje 9:8, układ obok siebie): twarz, twarz, ciało
  { slug: "tradzik", title: "Laser na zmiany trądzikowe", cat: "Laseroterapia", start: 50, split: 50 },
  { slug: "rossatore-rumien", title: "Dottore Rossatore: rumień i naczynka", cat: "Kosmetologia pielęgnacyjna", start: 50, split: 50 },
  { slug: "cellulit", title: "Fala uderzeniowa: cellulit", cat: "Modelowanie sylwetki", start: 50, split: 50 },
];

/** Realizacje wideo — tytuł = klucz w MEDIA.reels */
export type VideoItem = { ph: Ph; title: string; meta: string; cat: string };
export const VIDEOS: VideoItem[] = [
  { ph: "skin", title: "Osocze i peptydy", meta: "Film z zabiegu", cat: "Skóra głowy" },
  { ph: "skin", title: "Okolice oczu", meta: "Film z zabiegu", cat: "Twarz" },
  { ph: "skin", title: "Mezoterapia skóry głowy", meta: "Film z zabiegu", cat: "Włosy" },
];

/** Pasek zaufania pod rolkami. Same potwierdzone fakty (Booksy, oferta, godziny ze stopki) — kolejne liczby
    (np. obserwujący na Instagramie, lata działalności) dopisz tutaj, gdy salon je poda. */
export const TRUST: { value: string; label: string }[] = [
  { value: "4,9", label: "średnia ocen w Booksy" },
  { value: "2 100+", label: "opinii klientek" },
  { value: "4", label: "specjalizacje: laser, kosmetologia, panowie i włosy" },
  { value: "6 dni", label: "w tygodniu, w centrum Gdańska" },
];

/** „Jak wygląda wizyta” — sekcja między rolkami a sceną oferty (zamiast paska liczb TRUST, który można przywrócić). */
export const VISIT_LEAD = "Nie dobieramy zabiegów na oko. Plan powstaje dopiero wtedy, gdy wiemy, z czym pracujemy.";
export const VISIT_STEPS: { title: string; text: string; proof: string[]; img: string }[] = [
  { title: "Badanie skóry", img: "/media/diag/analiza.jpg", text: "Zaczynamy od analizy na DermoDetector AI Pro. Urządzenie pokazuje stan skóry i zmiany, których nie widać w lustrze, a wynik omawiamy z Tobą przy ekranie.", proof: ["Analiza skóry AI", "Wynik omawiany na miejscu"] },
  { title: "Plan zabiegów", img: "/media/diag/konsultacja.jpg", text: "Na konsultacji specjalistka dobiera technologię, liczbę zabiegów i odstępy między nimi. Od początku wiesz, jakiego efektu się spodziewać.", proof: ["Konsultacja ze specjalistką", "Plan krok po kroku"] },
  { title: "Zabieg i opieka po nim", img: "/media/diag/zabieg.jpg", text: "Pracujemy na oryginalnym sprzęcie, m.in. BTL, Storz Medical i LPG. Wychodzisz z zaleceniami, jak utrzymać efekt do kolejnej wizyty.", proof: ["Sprzęt renomowanych marek", "Zalecenia pozabiegowe"] },
];
/** Pasek „Na czym pracujemy” pod krokami — nazwy urządzeń z obecnej strony salonu (prive-club.pl). */
/** Plakietki pod paskiem sprzętu. „Serwisowane u producenta” dopisać dopiero po potwierdzeniu przez salon. */
export const VISIT_GEAR_BADGES = ["300 m² salonu w centrum Gdańska", "Kosmetologia, laseroterapia i modelowanie sylwetki pod jednym dachem"];
export const VISIT_GEAR: [name: string, what: string][] = [
  ["DermoDetector AI Pro", "analiza skóry"],
  ["BTL X-Wave", "cellulit i jędrność"],
  ["Storz Medical", "fala uderzeniowa"],
  ["LPG Alliance", "endermologia"],
  ["E-Light IPL+RF", "przebarwienia"],
  ["SHR Epil Motion", "depilacja laserowa"],
  ["Dermapen 4.0", "mikronakłuwanie"],
  ["Geneo", "dotlenienie skóry"],
];

/** FAQ przed sekcją rezerwacji. todo: true = odpowiedź do potwierdzenia z salonem (ceny, czasy, płatności).
    Odpowiedzi trafiają też do danych strukturalnych FAQPage (wyniki Google). */
export type FaqItem = { q: string; a: string; link?: [string, string]; todo?: boolean };
export const FAQ: FaqItem[] = [
  { q: "Czy konsultacja jest płatna i ile trwa?", a: "Konsultacja trwa ok. 30 minut. Jeśli zdecydujesz się na zabieg, jej koszt odliczamy od ceny zabiegu.", todo: true },
  { q: "Jak mogę się umówić na wizytę?", a: "Najszybciej przez Booksy, gdzie widzisz wolne terminy na bieżąco. Możesz też zadzwonić: +48 506 815 708 albo zostawić numer w formularzu poniżej, oddzwonimy.", link: ["Zarezerwuj w Booksy", "https://booksy.com/pl-pl/98864_prive-beauty-hair_salon-kosmetyczny_20383_gdansk"] },
  { q: "Gdzie jest salon i gdzie zaparkować?", a: "Jesteśmy przy ul. Rajskiej 1/5F.G w centrum Gdańska, obok Galerii Madison i kilka minut pieszo od dworca Gdańsk Główny. Samochód najwygodniej zostawić na parkingu Galerii Madison.", todo: true },
  { q: "Czy zabiegi bolą?", a: "Przy zabiegach, które mogą być nieprzyjemne (np. makijaż permanentny, mezoterapia), stosujemy znieczulenie miejscowe. O odczuciach i przebiegu zabiegu rozmawiamy zawsze na konsultacji." , todo: true },
  { q: "Jak przygotować się do makijażu permanentnego?", a: "Kilka dni przed zabiegiem nie przyjmuj leków rozrzedzających krew i nie pij alkoholu, a w dniu zabiegu przyjdź bez makijażu w miejscu pigmentacji. Pełną listę zaleceń dostaniesz przy rezerwacji.", todo: true },
  { q: "Czy macie vouchery podarunkowe?", a: "Tak, voucher możesz kupić w salonie na konkretny zabieg albo na dowolną kwotę.", todo: true },
  { q: "Czy prowadzicie szkolenia?", a: "Tak. Anastazja Brusnitsena, certyfikowana trenerka makijażu permanentnego, prowadzi szkolenia stacjonarne i kursy online z makijażu permanentnego brwi i ust.", link: ["Zobacz szkolenia", "https://permanentny-anastazja.pl/szkolenia-stacjonarne/"] },
];

/** Odtwarzacz rolek (wspólny modal): opis pod tytułem w panelu na komputerze. Klucz = tytuł rolki.
    Brak wpisu = REEL_DESC. Do uzupełnienia przez salon — po jednym zdaniu na rolkę. */
export const REEL_DESC = "Zobacz, jak wygląda ten zabieg w naszym salonie.";
export const REEL_INFO: Record<string, { desc?: string; poster?: string }> = {
  "Poznaj nasz salon": { desc: "Krótki film o salonie Privé Beauty & Hair przy ul. Rajskiej w Gdańsku." },
  "O mnie": { desc: "Anastazja Brusnitsena opowiada o salonie i swojej pracy.", poster: "/media/stills/anastazja.jpg" },
};
/** Drugi przycisk w odtwarzaczu: kategoria rolki → panel oferty na stronie */
/** Rolki ze strony głównej → konkretna podstrona zabiegu (przycisk w odtwarzaczu). Gdy rolki tu nie ma, przycisk prowadzi do działu (REEL_OFFER). */
export const REEL_PAGE: Record<string, { label: string; href: string }> = {
  "Depilacja laserowa": { label: "Depilacja laserowa", href: "/laseroterapia/depilacja-laserowa" },
  "Laser na przebarwienia": { label: "Usuwanie przebarwień", href: "/laseroterapia/usuwanie-przebarwien" },
  "Blizny i rozstępy": { label: "Usuwanie blizn ScarINK", href: "/kosmetologia-estetyczna/usuwanie-blizn-scarink" },
  "Kosmetologia nie tylko dla kobiet": { label: "Zabiegi dla panów", href: "/zabiegi-dla-panow" },
  "Endermologia LPG": { label: "Endermologia LPG", href: "/modelowanie-sylwetki/endermologia-lpg" },
  "Fala uderzeniowa": { label: "Fala uderzeniowa", href: "/modelowanie-sylwetki/fala-uderzeniowa" },
  "Trądzik i stany zapalne": { label: "Kosmetologia pielęgnacyjna", href: "/kosmetologia-pielegnacyjna" },
  "Koloryzacja": { label: "Koloryzacja", href: "/fryzjer/koloryzacja" },
  "Rytuał SPA dla włosów": { label: "Rytuał SPA", href: "/fryzjer/rytual-spa" },
  "Strzyżenie i modelowanie": { label: "Strzyżenie i modelowanie", href: "/fryzjer/strzyzenie-i-modelowanie" },
  "True Keratin": { label: "True Keratin", href: "/fryzjer/true-keratin" },
};

export const REEL_OFFER: Record<string, { label: string; href: string }> = {
  // działy ze starej strony salonu (kafle oferty) — docelowo nowe podstrony
  "Laseroterapia": { label: "Laseroterapia", href: "/laseroterapia" },
  "Modelowanie sylwetki": { label: "Modelowanie sylwetki", href: "/modelowanie-sylwetki" },
  "Kosmetologia estetyczna": { label: "Kosmetologia estetyczna", href: "/kosmetologia-estetyczna" },
  "Włosy": { label: "Oferta włosy", href: "#wlosy" },
  "Twarz": { label: "Oferta kosmetologia", href: "#kosmetologia" },
  "Kosmetologia": { label: "Oferta kosmetologia", href: "#kosmetologia" },
  "Laser i sylwetka": { label: "Oferta laser i sylwetka", href: "#technologie" },
  "Twarz i ciało": { label: "Oferta kosmetologia", href: "#kosmetologia" },
  "Ciało": { label: "Oferta laser i sylwetka", href: "#technologie" },
  "Dla panów": { label: "Oferta dla panów", href: "#panowie" },
  "Salon": { label: "Zobacz ofertę", href: "#oferta" },
};

/** Zabiegi flagowe — jeden panel z karuzelą pod kafelkami oferty. Konkretne zabiegi (nazwy jak w gabinecie),
    nie działy. Kolejność = to, co salon chce sprzedawać najbardziej. Wybór i opisy do potwierdzenia przez salon.
    href: na razie podstrona działu na starej stronie; docelowo podstrona zabiegu. */
export type Flagship = { name: string; cat: string; for: string; img: string; href: string };
const OLD = "https://prive-club.pl";
export const FLAGSHIP: Flagship[] = [
  { name: "Laserowe zamykanie naczynek", cat: "Laseroterapia", for: "Naczynka, rumień i trądzik różowaty", img: "/media/cards/peelingi-laser.jpg", href: "/laseroterapia/zamykanie-naczynek" },
  { name: "Depilacja laserowa SHR", cat: "Laseroterapia", for: "Trwała redukcja owłosienia, także dla panów", img: "/media/cards/depilacja.jpg", href: "/laseroterapia/depilacja-laserowa" },
  { name: "Usuwanie przebarwień", cat: "Laseroterapia", for: "Plamy słoneczne i przebarwienia na twarzy i dłoniach", img: "/media/kategorie/laser/przebarwienia.jpg", href: "/laseroterapia/usuwanie-przebarwien" },
  { name: "Usuwanie blizn potrądzikowych", cat: "Kosmetologia estetyczna", for: "Wygładzenie blizn i nierównej tekstury skóry", img: "/media/cards/blizny.jpg", href: "/kosmetologia-estetyczna/usuwanie-blizn-scarink" },
  { name: "Dermapen 4.0", cat: "Kosmetologia estetyczna", for: "Mezoterapia mikroigłowa z egzosomami: tekstura, pory, blask", img: "/media/cards/dermapen.jpg", href: "/kosmetologia-estetyczna/dermapen" },
  { name: "Radiofrekwencja mikroigłowa", cat: "Kosmetologia estetyczna", for: "Blizny, rozszerzone pory i utrata jędrności", img: "/media/cards/mikroiglowa.jpg", href: "/kosmetologia-estetyczna/radiofrekwencja-mikroiglowa" },
  { name: "Stymulatory tkankowe", cat: "Kosmetologia estetyczna", for: "Jędrność, gęstość i nawilżenie skóry", img: "/media/cards/stymulatory.jpg", href: "/kosmetologia-estetyczna/stymulatory-tkankowe" },
  { name: "Fala uderzeniowa", cat: "Modelowanie sylwetki", for: "Cellulit i wiotkość skóry", img: "/media/cards/modelowanie.jpg", href: "/modelowanie-sylwetki/fala-uderzeniowa" },
  { name: "Endermologia LPG Alliance", cat: "Modelowanie sylwetki", for: "Cellulit, obrzęki i modelowanie sylwetki", img: "/media/stills/vid-endermologia.jpg", href: "/modelowanie-sylwetki/endermologia-lpg" },
  { name: "Karboksyterapia", cat: "Kosmetologia estetyczna", for: "Cienie pod oczami, rozstępy i cellulit", img: "/media/cards/karboksyterapia.jpg", href: "/kosmetologia-estetyczna/karboksyterapia" },
  { name: "Kuracja Dr Cyj", cat: "Włosy", for: "Wypadanie i osłabienie włosów", img: "/media/cards/skora-glowy.jpg", href: "/leczenie-wypadajacych-wlosow/dr-cyj" },
];

/** Fryzjer — jedna karuzela na stronie głównej (pod kosmetologią): karta „Cała oferta fryzjerska” + 4 usługi wskazane przez salon.
    Podstrony z obecnej strony prive-club.pl (12.2026); zdjęcia z materiałów salonu (FRYZJER). Docelowo: /fryzjer (strona działu) i podstrony usług. */
export const HAIR_TOP: { name: string; for: string; img: string; href: string }[] = [
  { name: "Przedłużanie włosów", for: "Długość i gęstość, które wyglądają naturalnie", img: "/media/fryzjer/przedluzanie.jpg", href: "/fryzjer/przedluzanie-wlosow" },
  { name: "Rekonstrukcja włosów", for: "Odbudowa włosów zniszczonych rozjaśnianiem i stylizacją", img: "/media/fryzjer/rekonstrukcja.jpg", href: "/fryzjer/rekonstrukcja-wlosow" },
  { name: "Prostowanie keratynowe", for: "Gładkie, lśniące włosy bez puszenia się", img: "/media/fryzjer/keratyna.jpg", href: "/fryzjer/prostowanie-keratynowe" },
  { name: "Fryzjer męski", for: "Strzyżenie i stylizacja w strefie dla mężczyzn", img: "/media/fryzjer/meskie.jpg", href: "/zabiegi-dla-panow" },
];

/** Diagnostyka — pierwszy z dwóch paneli pod ofertą. DO POTWIERDZENIA przez salon: czy kontrola efektów na analizatorze
    jest standardem i czy dochodzą inne badania (np. skóry głowy). href: na razie podstrona kosmetologii pielęgnacyjnej
    (tam DermoDetector na starej stronie); docelowo podstrona diagnostyki. */
export const DIAG: { name: string; for: string; img: string; href: string }[] = [
  { name: "Analiza skóry DermoDetector AI Pro", for: "Mapa przebarwień, naczynek, porów i nawilżenia. Pokazuje zmiany, których nie widać w lustrze.", img: "/media/diag/analiza-skory.jpg", href: "/kosmetologia-pielegnacyjna/analiza-skory" },
  { name: "Konsultacja kosmetologiczna", for: "Wywiad, ocena skóry i plan zabiegów dopasowany do Ciebie, z liczbą wizyt i odstępami.", img: "/media/diag/konsultacja.jpg", href: "#kontakt" },
  { name: "Kontrola efektów", for: "Porównanie wyników z analizatora przed serią zabiegów i po niej. Efekt widać w liczbach.", img: "/media/diag/kontrola.jpg", href: "#kontakt" },
];
