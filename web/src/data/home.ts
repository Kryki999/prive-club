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
  { ph: "hair", title: "Koloryzacja", cat: "Włosy", dur: "0:12" },
  { ph: "skin", title: "Blizny", cat: "Twarz", dur: "0:46" },
  { ph: "salon", title: "Rekonstrukcja włosów", cat: "Włosy", dur: "0:21" },
  { ph: "neon", title: "Laser na przebarwienia", cat: "Twarz", dur: "0:32" },
  { ph: "studio", title: "True Keratin", cat: "Włosy", dur: "0:12" },
  { ph: "plum", title: "Fala uderzeniowa", cat: "Ciało", dur: "0:48" },
  { ph: "hair", title: "Strzyżenie i modelowanie", cat: "Włosy", dur: "0:12" },
  { ph: "skin", title: "Konsultacja i analiza skóry", cat: "Salon", dur: "0:42" },
  { ph: "salon", title: "Trwała ondulacja", cat: "Włosy", dur: "0:12" },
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
    id: "wlosy", tone: "nude", n: "01", cat: "Włosy", h: "Fryzjerstwo i pielęgnacja *włosów*",
    lead: "Strzyżenie i koloryzacja w rękach doświadczonych stylistek oraz zabiegi, które odbudowują włosy od środka.",
    ph: "hair", reel: "Koloryzacja",
    cards: [
      ["Fryzjer", "Strzyżenie i modelowanie, koloryzacja, polerowanie końcówek, trwała ondulacja."],
      ["Rekonstrukcja i keratyna", "Odbudowa włosa, rytuał SPA dla włosów i wygładzanie True Keratin."],
      ["Przedłużanie włosów", "Długość i objętość dobrane kolorem i strukturą do Twoich włosów."],
    ],
  },
  {
    id: "twarz", tone: "rose", n: "02", cat: "Twarz", h: "Zabiegi dobrane do *skóry*",
    lead: "Kosmetologia pielęgnacyjna i estetyczna, peelingi, laser i makijaż permanentny. Plan zabiegów powstaje po diagnozie skóry.",
    ph: "skin", reel: "Diagnoza skóry",
    cards: [
      ["Kosmetologia", "Oczyszczanie, Geneo, masaż Kobido; mezoterapia, stymulatory tkankowe, osocze, RF mikroigłowa."],
      ["Peelingi i laser", "PCA Skin, DermaQuest, PRX-T33; laser na przebarwienia, naczynka, trądzik, fotoodmładzanie."],
      ["Makijaż permanentny", "Brwi i usta wykonywane przez Anastasia PMU, z wizytą korygującą."],
    ],
  },
  {
    id: "cialo", tone: "lilac", n: "03", cat: "Ciało", h: "Modelowanie i pielęgnacja *ciała*",
    lead: "Technologie na cellulit, ujędrnienie i sylwetkę oraz depilacja. Serię zabiegów układamy pod Twój cel.",
    ph: "plum", reel: "Fala uderzeniowa",
    cards: [
      ["Modelowanie sylwetki", "Endermologia LPG Alliance, Cavi Lipo DEX, fala uderzeniowa BTL X-Wave i Storz Medical."],
      ["Karboksyterapia i lipoliza", "Na cellulit i miejscową tkankę tłuszczową, w serii dobranej do celu."],
      ["Depilacja", "Depilacja laserowa i woskiem, dla niej i dla niego."],
    ],
  },
  {
    id: "panowie", tone: "dark", n: "", cat: "Dla panów", h: "Zabiegi dla *panów*",
    lead: "Twarz, ciało i włosy w wersji dla mężczyzn. Krótkie wizyty, konkretne efekty, ten sam standard co dla naszych klientek.",
    ph: "studio", reel: "Strefa dla mężczyzn", btn: "Oferta dla panów", href: "https://prive-club.pl/zabiegi-dla-panow/",
    cards: [
      ["Twarz", "Peelingi chemiczne, stymulatory tkankowe i osocze bogatopłytkowe."],
      ["Ciało", "Lipoliza, endermologia i karboksyterapia na brzuch i sylwetkę."],
      ["Włosy", "Strefa dla mężczyzn: strzyżenie i stylizacja oraz kuracja wzmacniająca Dr Cyj."],
    ],
  },
];

/** Opinie — prawdziwe, z profilu Booksy (19.11.2026). null = karta zbiorcza 4,9 / 2 170. todo = do uzupełnienia. */
export type Opinion = { who: string; svc: string; tag: string; tone: "nude" | "rose" | "lilac"; by: string; txt: string; whoTodo?: boolean; todo?: boolean } | null;
export const OPINIONS: Opinion[] = [
  { who: "Emilia", svc: "Koloryzacja 1 kolor", tag: "Włosy", tone: "nude", by: "stylistka Agata", txt: "Bardzo miła wizyta, wszystko przebiegło sprawnie w przyjemnej atmosferze. Kolor wyszedł dokładnie tak, jak oczekiwałam." },
  { who: "Weronika", svc: "Stylizacja rzęs i brwi", tag: "Twarz", tone: "rose", by: "stylistka Monika", txt: "Bardzo polecam!" },
  null,
  { who: "Klientka Booksy", svc: "Stylizacja rzęs i brwi", tag: "Twarz", tone: "rose", by: "o stylistce Agacie", whoTodo: true, txt: "Z całego serca polecam Panią Agatę! Pełen profesjonalizm, ogromny talent i cudowne podejście do klienta." },
  { who: "Imię", svc: "Usługa", tag: "Opinia", tone: "lilac", by: "do uzupełnienia", whoTodo: true, todo: true, txt: "Miejsce na kolejną prawdziwą opinię z Booksy: pełna treść, imię, usługa i data." },
  { who: "Imię", svc: "Usługa", tag: "Opinia", tone: "lilac", by: "do uzupełnienia", whoTodo: true, todo: true, txt: "Miejsce na kolejną prawdziwą opinię z Booksy: pełna treść, imię, usługa i data." },
];

/** Przed / po — pliki w /media/ba/{slug}-przed.jpg i -po.jpg (suwak).
    split = jedno zdjęcie, na którym przed i po są już obok siebie (np. pół głowy po keratynie) — bez suwaka,
    tylko linia w miejscu podziału (wartość w % szerokości). Na stronie głównej tylko estetyczne przykłady —
    mocniejsze „przed” (np. naczynka) zostają na podstronach zabiegów. */
export type BeforeAfter = { slug: string; title: string; cat: string; start: number; split?: number };
export const BEFORE_AFTER: BeforeAfter[] = [
  { slug: "keratyna", title: "Prostowanie keratynowe", cat: "Włosy", start: 50, split: 53 },
  { slug: "oczy", title: "Fibryna pod oczy", cat: "Twarz", start: 60 },
  { slug: "cialo", title: "Modelowanie sylwetki", cat: "Ciało", start: 50 },
];

/** Realizacje wideo — tytuł = klucz w MEDIA.reels */
export type VideoItem = { ph: Ph; title: string; meta: string; cat: string };
export const VIDEOS: VideoItem[] = [
  { ph: "skin", title: "Blizny i rozstępy", meta: "Film z zabiegu · 0:42", cat: "Twarz i ciało" },
  { ph: "neon", title: "Trądzik i stany zapalne", meta: "Film z zabiegu · 0:44", cat: "Twarz" },
  { ph: "plum", title: "Endermologia LPG", meta: "Specjalistka opowiada · 0:46", cat: "Ciało" },
];

/** Pasek zaufania pod rolkami. Same potwierdzone fakty (Booksy, oferta, godziny ze stopki) — kolejne liczby
    (np. obserwujący na Instagramie, lata działalności) dopisz tutaj, gdy salon je poda. */
export const TRUST: { value: string; label: string }[] = [
  { value: "4,9", label: "średnia ocen w Booksy" },
  { value: "2 170", label: "opinii klientek" },
  { value: "3", label: "specjalizacje: włosy, twarz i ciało" },
  { value: "6 dni", label: "w tygodniu, w centrum Gdańska" },
];

/** „Jak wygląda wizyta” — sekcja między rolkami a sceną oferty (zamiast paska liczb TRUST, który można przywrócić). */
export const VISIT_STEPS: { title: string; text: string }[] = [
  { title: "Konsultacja i diagnoza", text: "Rozmawiamy o tym, czego potrzebujesz, i sprawdzamy stan skóry lub włosów." },
  { title: "Plan dobrany do Ciebie", text: "Proponujemy zabieg albo serię zabiegów i mówimy, czego się spodziewać." },
  { title: "Zabieg i opieka po", text: "Wykonujemy zabieg i podpowiadamy, jak dbać o efekt w domu." },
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
export const REEL_OFFER: Record<string, { label: string; href: string }> = {
  "Włosy": { label: "Oferta: włosy", href: "#wlosy" },
  "Twarz": { label: "Oferta: twarz", href: "#twarz" },
  "Twarz i ciało": { label: "Oferta: twarz", href: "#twarz" },
  "Ciało": { label: "Oferta: ciało", href: "#cialo" },
  "Dla panów": { label: "Oferta dla panów", href: "#panowie" },
  "Salon": { label: "Zobacz ofertę", href: "#oferta" },
};
