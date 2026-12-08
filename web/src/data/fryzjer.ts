/** Podstrony usług fryzjerskich — szablon src/components/zabieg/HairPage.tsx, treść tutaj.
    Treść i ceny ze starych podstron prive-club.pl (12.2026): /fryzjer/koloryzacja, /strzyzenie-modelowanie,
    /polerowanie-wlosow-hair-dusting-split-ender, /FLISING, /strefa-dla-mezczyzn, /prostowanie-keratynowe,
    /przedluzanie-wlosow, /rekonstrukcja-wlosow/{rekonstrukcja, terapia-true-keratin, rytual-spa…}.
    Wiedza „Okiem stylistki” z badań (src tylko w danych, na stronie ich nie pokazujemy).
    Zdjęcia: materiały/FRYZJER, każde zdjęcie efektu tylko na jednej podstronie. */
import type { Category, Feature } from "./kategorie";
import type { StrandVariant } from "@/components/zabieg/StrandArt";
import type { LabStep } from "@/components/zabieg/LabTabs";
import type { HairPriceData } from "@/components/zabieg/HairPrice";

type ColorItem = Extract<Feature, { kind: "color" }>["list"][number];

export type HairService = {
  slug: string;
  name: string; nameEm: string; promise: string;
  /** title "" = brak filmu w materiałach, w hero samo zdjęcie */
  video: { title: string; poster: string; dur: string };
  facts: { k: string; v: string }[];
  problemsTitle?: [string, string];
  problemsLead: string;
  problems: { name: string; img: string; txt: string }[];
  /** efekty: ba = zdjęcie przed i po (lewa/prawa połowa), bez ba = sam efekt */
  looks: { img: string; title: string; ba?: boolean }[];
  looksLead?: string;
  how?: { variant: StrandVariant; intro: string; lead: string; points: string[] };
  lab?: { kind: "color" | "ext" | "curl"; title: [string, string]; lead: string; note?: string; steps?: LabStep[]; color?: ColorItem[] };
  visitLead: string;
  visit: { k: string; title: string; txt: string; img: string }[];
  series?: { title: string; packs?: [string, string][]; steps: { k: string; when: string; txt: string; lvl: number }[] };
  knowledge: NonNullable<Category["knowledge"]>;
  before: string[]; after: string[];
  price: HairPriceData & { from: string; note: string };
  who?: string;
  faq: { q: string; a: string }[];
  related: { name: string; for: string; img: string; href: string }[];
};

const H = "/fryzjer";
const M = "/media/fryzjer";
const LEN4 = ["Krótkie", "Średnie", "Długie", "Bardzo długie"];
const TEAM = { name: "Zespół fryzjerski Privé", sub: "stylistki z doświadczeniem w koloryzacji i pielęgnacji włosów", photos: ["/media/team/kasia.jpg", "/media/team/luda.jpg", "/media/team/nikola.jpg", "/media/team/angelika.jpg"] };
const KNO = (lead: string, list: NonNullable<Category["knowledge"]>["list"]) => ({ title: ["Okiem", "stylistki"] as [string, string], team: TEAM, lead, list });

/* źródła wiedzy */
const S = {
  cortex: { label: "Indian J Plast Surg, 2021 (Gavazzoni Dias i wsp.)", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8719955/" },
  cosm: { label: "Int J Trichology, 2015 (Gavazzoni Dias, Hair cosmetics: an overview)", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4387693/" },
  ph: { label: "Int J Trichology, 2014 (pH szamponu)", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4158629/" },
  grow: { label: "American Family Physician, 2009", href: "https://www.aafp.org/pubs/afp/issues/2009/0815/p373.html" },
  cut: { label: "J Soc Cosmet Chem (łuski włosa)", href: "https://library.scconline.org/v038n04/53" },
  heat: { label: "J Cosmet Sci, 2011", href: "https://library.scconline.org/v062n02/181" },
  massage: { label: "Eplasty, 2016 (Koyama i wsp.)", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4740347/" },
  traction: { label: "Clin Cosmet Investig Dermatol, 2018 (Billero, Miteva)", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5896661/" },
  ext: { label: "Alessandrini, Starace, Piraccini: rozdział o przedłużaniu włosów (Taylor & Francis)", href: "https://taylorandfrancis.com/knowledge/Medicine_and_healthcare/Dermatology/Traction_alopecia" },
};

/* karty „Może Cię też zainteresować” */
const R = {
  kolor: { name: "Koloryzacja", for: "Od jednego koloru po Air Touch, strzyżenie w cenie", img: `${M}/koloryzacja.jpg`, href: `${H}/koloryzacja` },
  ciecie: { name: "Strzyżenie i modelowanie", for: "Fryzura, którą łatwo ułożysz w domu", img: `${M}/strzyzenie.jpg`, href: `${H}/strzyzenie-i-modelowanie` },
  kera: { name: "Prostowanie keratynowe", for: "Proste, gładkie włosy na tygodnie", img: `${M}/keratyna.jpg`, href: `${H}/prostowanie-keratynowe` },
  tk: { name: "Terapia True Keratin", for: "Gładkość bez prostowania na blachę", img: "/media/fryzjer/true-keratin/card.jpg", href: `${H}/true-keratin` },
  rekon: { name: "Rekonstrukcja włosów", for: "Odbudowa po rozjaśnianiu i stylizacji", img: `${M}/rekonstrukcja.jpg`, href: `${H}/rekonstrukcja-wlosow` },
  spa: { name: "Rytuał SPA dla włosów", for: "Peeling, maska w parze i masaż głowy", img: `${M}/spa.jpg`, href: `${H}/rytual-spa` },
  ext: { name: "Przedłużanie włosów", for: "Długość i gęstość od razu", img: `${M}/przedluzanie.jpg`, href: `${H}/przedluzanie-wlosow` },
  split: { name: "Polerowanie Split-Ender", for: "Bez rozdwojonych końców, bez skracania", img: `${M}/split-ender.jpg`, href: `${H}/polerowanie-split-ender` },
  trwala: { name: "Flising i trwała", for: "Loki i fale na kilka tygodni", img: `${M}/trwala.jpg`, href: `${H}/flising-i-trwala` },
  men: { name: "Strefa dla mężczyzn", for: "Fade, odsiwianie i trwała męska", img: `${M}/meskie.jpg`, href: `${H}/strefa-dla-mezczyzn` },
};

/* techniki koloryzacji: moduł przeniesiony z działu na podstronę koloryzacji */
export const COLOR_TECH: ColorItem[] = [
  { id: "jednolita", name: "Jeden kolor", price: "350–600 zł", desc: "Jednolity kolor od nasady po końce. Także krycie siwizny i odświeżenie odcienia.", for: "gdy chcesz zmienić odcień albo ukryć siwe włosy." },
  { id: "balejaz", name: "Balejaż", price: "380–800 zł", desc: "Ręcznie malowane rozjaśnienia, jak muśnięte słońcem. Robimy balejaż amerykański i balejaż z pasemkami.", for: "gdy chcesz rozjaśnić włosy naturalnie, bez wyraźnej linii odrostu." },
  { id: "ombre", name: "Sombre i ombre", price: "360–750 zł", desc: "Ciemniejsza nasada płynnie przechodzi w jaśniejsze końce. Sombre robi to delikatniej niż ombre.", for: "gdy chcesz efektu na długości i rzadszych wizyt." },
  { id: "airtouch", name: "Air Touch", price: "800–1400 zł", desc: "Najdelikatniejsze, rozproszone rozjaśnienia. Cienkie pasma oddzielamy strumieniem powietrza, więc odrost jest prawie niewidoczny.", for: "gdy marzysz o naturalnym blondzie i miękkim przejściu." },
  { id: "wielotonowa", name: "Wielotonowa", price: "540–1000 zł", desc: "Kilka odcieni naraz daje głębię, ruch i połysk.", for: "gdy jeden kolor wygląda zbyt płasko." },
  { id: "dekoloryzacja", name: "Dekoloryzacja", price: "500–1000 zł", desc: "Usuwamy sztuczny pigment przed zmianą koloru, na przykład z czerni na jaśniejszy odcień.", for: "gdy chcesz wyjść z ciemnej farby." },
];

/* ── 1. Koloryzacja ── */
export const KOLORYZACJA: HairService = {
  slug: "koloryzacja", name: "Koloryzacja", nameEm: "włosów",
  promise: "Od jednego koloru po naturalny blond z Air Touch. Kolor dobieramy do Twojej karnacji i stylu życia, a strzyżenie i modelowanie są w cenie.",
  video: { title: "Koloryzacja", poster: "/media/reels/koloryzacja-loop.jpg", dur: "0:13" },
  facts: [{ k: "Czas", v: "od 1 do kilku godzin" }, { k: "W cenie", v: "strzyżenie i modelowanie" }, { k: "Techniki", v: "od balejażu po Air Touch" }, { k: "Cena", v: "od 350 zł" }],
  problemsLead: "Kolor dobieramy na konsultacji do Twojego naturalnego odcienia, karnacji i tego, jak często chcesz bywać w salonie.",
  problems: [
    { name: "Chcesz zmienić odcień", img: `${M}/koloryzacja/p-odcien.jpg`, txt: "Przechodzisz na cieplejszy, chłodniejszy albo ciemniejszy kolor. Kryjemy też siwe włosy." },
    { name: "Marzysz o blondzie", img: `${M}/koloryzacja/p-blond.jpg`, txt: "Rozjaśniamy stopniowo i dbamy o kondycję włosów, żeby blond był miękki, a nie żółty." },
    { name: "Kolor wygląda płasko", img: `${M}/koloryzacja/p-glebia.jpg`, txt: "Kilka odcieni naraz albo refleksy dodają włosom głębi, ruchu i połysku." },
    { name: "Masz ciemną farbę", img: `${M}/koloryzacja/p-ciemna.jpg`, txt: "Dekoloryzacja usuwa sztuczny pigment, więc możesz przejść na jaśniejszy kolor." },
  ],
  looks: [
    { img: `${M}/koloryzacja/g-1.jpg`, title: "Ciepły blond z falami" },
    { img: `${M}/koloryzacja/g-2.jpg`, title: "Rozjaśnione długości" },
    { img: `${M}/koloryzacja/g-3.jpg`, title: "Miedziany brąz" },
    { img: `${M}/koloryzacja/g-4.jpg`, title: "Jasny, chłodny blond" },
  ],
  lab: {
    kind: "color", title: ["Techniki", "koloryzacji"], color: COLOR_TECH,
    lead: "Wybierz technikę, a zobaczysz, gdzie trafia kolor i ile kosztuje.",
    note: "Ceny obejmują strzyżenie i modelowanie. Dokładną cenę podajemy na konsultacji, bo zależy od długości i gęstości włosów.",
  },
  visitLead: "Wizyta trwa od godziny do kilku godzin. Najdłużej trwa rozjaśnianie.",
  visit: [
    { k: "Przed", title: "Dobór koloru", txt: "Oglądamy Twoje włosy i rozmawiamy o efekcie. Dobieramy odcień i technikę.", img: `${M}/koloryzacja/v-konsultacja.jpg` },
    { k: "W trakcie", title: "Kolor", txt: "Nakładamy farbę albo rozjaśniacz. Przy balejażu i Air Touch pracujemy pasmo po paśmie.", img: `${M}/koloryzacja/v-kolor.jpg` },
    { k: "Na koniec", title: "Pielęgnacja i stylizacja", txt: "Myjemy włosy, nakładamy pielęgnację, strzyżemy i modelujemy. Podpowiadamy, jak dbać o kolor w domu.", img: `${M}/koloryzacja/v-efekt.jpg` },
  ],
  knowledge: KNO("Kilka faktów, które pomagają wybrać technikę i dłużej cieszyć się kolorem.", [
    { stat: { v: "75%", l: "masy włosa to kora, w której powstaje kolor" }, q: "Gdzie trafia farba?", a: [
      "Trwała farba otwiera łuski i wnika do kory, czyli wnętrza włosa. Tam powstaje nowy kolor. Dlatego po koloryzacji ważna jest odżywka, która domyka łuski, i ochrona przed słońcem.",
    ], src: [S.cortex, S.cosm] },
    { stat: { v: "1 cm", l: "miesięcznie rośnie włos" }, q: "Kolor, który rośnie z Tobą", a: [
      "Przy jednym kolorze odrost widać po kilku tygodniach. Balejaż, sombre i Air Touch zostawiają naturalną nasadę, więc kolor rośnie łagodnie i możesz rzadziej odwiedzać salon.",
    ], src: [S.grow] },
  ]),
  before: ["Jeśli farbowałaś włosy w domu albo henną", "Jeśli miałaś kiedyś reakcję na farbę", "Jeśli skóra głowy jest podrażniona", "Pokaż zdjęcia kolorów, które Ci się podobają"],
  after: ["Używaj kosmetyków do włosów farbowanych", "Chroń kolor przed słońcem", "Kosmetyki do domu podpowie Ci stylistka"],
  price: {
    from: "od 350 zł", note: "Cena obejmuje strzyżenie i modelowanie. Dokładną cenę podajemy na konsultacji, bo zależy też od gęstości włosów.",
    lengths: LEN4,
    rows: [
      { name: "Jeden kolor", v: ["350 zł", "380–400 zł", "450–500 zł", "520–600 zł"] },
      { name: "Balejaż amerykański", v: ["380 zł", "460–600 zł", "520–700 zł", "650–800 zł"] },
      { name: "Balejaż z pasemkami", v: ["380 zł", "460–600 zł", "520–700 zł", "650–800 zł"] },
      { name: "Sombre i ombre", v: ["360 zł", "440–500 zł", "480–600 zł", "620–750 zł"] },
      { name: "Air Touch", v: [null, "800–1200 zł", "800–1200 zł", "1100–1400 zł"] },
      { name: "Wielotonowa", v: [null, "540–600 zł", "680–800 zł", "800–1000 zł"] },
      { name: "Dekoloryzacja całościowa", v: ["500 zł", "650–750 zł", "750–850 zł", "830–1000 zł"] },
      { name: "Dekoloryzacja odrostu z kolorem", v: ["500 zł", "520–600 zł", "600–700 zł", "670–800 zł"] },
    ],
    extra: [["Dekoloryzacja kwasowa (dodatek)", "300 zł"]],
  },
  faq: [
    { q: "Czy w cenie jest strzyżenie?", a: "Tak. Każda koloryzacja obejmuje strzyżenie i modelowanie." },
    { q: "Ile trwa koloryzacja?", a: "Od godziny do kilku godzin. Najdłużej trwa rozjaśnianie i Air Touch." },
    { q: "Czy koloryzacja niszczy włosy?", a: "Każdy kolor obciąża włos, dlatego pracujemy na dobrych produktach i dobieramy technikę do kondycji włosów. Po wizycie podpowiemy, jak dbać o kolor w domu." },
    { q: "Jak dobieracie kolor?", a: "Na konsultacji. Patrzymy na Twój naturalny odcień, karnację, strukturę włosów i to, jak często chcesz bywać w salonie." },
    { q: "Czy kryjecie siwe włosy?", a: "Tak. Siwe włosy kryjemy przy koloryzacji jednym kolorem." },
  ],
  related: [R.ciecie, R.rekon, R.split, R.spa],
};

/* ── 2. Strzyżenie i modelowanie ── */
export const STRZYZENIE: HairService = {
  slug: "strzyzenie-i-modelowanie", name: "Strzyżenie", nameEm: "i modelowanie",
  promise: "Fryzura dobrana do kształtu twarzy i rodzaju włosów, którą bez trudu ułożysz w domu. Także grzywki, cięcia warstwowe i fale Hollywood na wielkie okazje.",
  video: { title: "Strzyżenie i modelowanie", poster: "/media/reels/strzyzenie-loop.jpg", dur: "0:27" },
  facts: [{ k: "Strzyżenie", v: "od 160 zł" }, { k: "Modelowanie", v: "od 100 zł" }, { k: "Fale Hollywood", v: "od 350 zł" }, { k: "Odświeżenie", v: "co 6–10 tygodni" }],
  problemsTitle: ["Z czym", "przychodzisz"],
  problemsLead: "Zaczynamy od krótkiej rozmowy. Dobieramy cięcie do twarzy, włosów i tego, ile czasu masz rano.",
  problems: [
    { name: "Nowa fryzura", img: `${M}/strzyzenie-modelowanie/p-twarz.jpg`, txt: "Chcesz zmiany, ale nie wiesz jakiej. Podpowiemy cięcie, które pasuje do kształtu Twojej twarzy." },
    { name: "Codzienne modelowanie", img: `${M}/strzyzenie-modelowanie/p-codzien.jpg`, txt: "Włosy z objętością i ruchem po jednej wizycie. Pokażemy, jak powtórzyć to w domu." },
    { name: "Fale Hollywood", img: `${M}/strzyzenie-modelowanie/p-fale.jpg`, txt: "Gładkie, błyszczące fale, które trzymają się przez cały wieczór." },
    { name: "Fryzura na okazję", img: `${M}/strzyzenie-modelowanie/p-okazja.jpg`, txt: "Wesele, uroczystość, sesja zdjęciowa. Uczeszemy Cię tak, żeby fryzura wyglądała dobrze do końca dnia." },
  ],
  looks: [
    { img: `${M}/strzyzenie-modelowanie/ba-1.jpg`, title: "Cięcie i wygładzenie", ba: true },
    { img: `${M}/strzyzenie-modelowanie/ba-2.jpg`, title: "Fale Hollywood", ba: true },
    { img: `${M}/strzyzenie-modelowanie/g-1.jpg`, title: "Bob z grzywką" },
    { img: `${M}/strzyzenie-modelowanie/g-2.jpg`, title: "Grzywka i warstwy" },
  ],
  looksLead: "Prawdziwe fryzury naszych klientek. Na zdjęciach przed i po: po lewej przed, po prawej po wizycie.",
  visitLead: "Każda wizyta zaczyna się od rozmowy. Na koniec pokażemy Ci, jak ułożyć włosy w domu.",
  visit: [
    { k: "Przed", title: "Rozmowa i mycie", txt: "Ustalamy, czego chcesz, i myjemy włosy kosmetykami dobranymi do ich rodzaju.", img: `${M}/strzyzenie-modelowanie/v-mycie.jpg` },
    { k: "W trakcie", title: "Strzyżenie", txt: "Strzyżemy tak, żeby fryzura dobrze się układała także wtedy, gdy włosy podrosną.", img: `${M}/strzyzenie-modelowanie/v-ciecie.jpg` },
    { k: "Na koniec", title: "Modelowanie", txt: "Suszymy i modelujemy. Pokazujemy, jakich kosmetyków i jakiej szczotki używać w domu.", img: `${M}/strzyzenie-modelowanie/v-stylizacja.jpg` },
  ],
  knowledge: KNO("Dwie rzeczy, które sprawiają, że fryzura dłużej wygląda dobrze.", [
    { stat: { v: "6–10 tyg.", l: "co tyle warto odświeżyć fryzurę" }, q: "Jak często do fryzjera?", a: [
      "Krótkie fryzury tracą kształt szybciej, długie wolniej. Termin zależy od cięcia i tego, jak szybko rosną Ci włosy. Podpowiemy go na koniec wizyty.",
    ] },
    { stat: { v: "200°C", l: "i więcej osiągają prostownice" }, q: "Ciepło też niszczy włosy", a: [
      "W takiej temperaturze keratyna we włosie zmienia strukturę, a włos słabiej trzyma wodę. Dlatego do modelowania zawsze używamy ochrony termicznej. Używaj jej też w domu.",
    ], src: [S.heat] },
  ]),
  before: ["Pokaż zdjęcia fryzur, które Ci się podobają", "Powiedz, ile czasu rano masz na układanie", "Jeśli zapuszczasz włosy, powiedz o tym na początku"],
  after: ["Do suszenia i prostowania używaj ochrony termicznej", "Kosmetyki do stylizacji podpowie Ci stylistka", "Na odświeżenie umów się za 6–10 tygodni"],
  price: {
    from: "od 160 zł", note: "Cena zależy od długości włosów i zakresu usługi.",
    lengths: ["Krótkie", "Średnie", "Długie"],
    rows: [
      { name: "Strzyżenie", v: ["160 zł", "180 zł", "190 zł"] },
      { name: "Strzyżenie z cieniowaniem", v: [null, null, "200 zł"] },
      { name: "Modelowanie", v: ["100 zł", "110 zł", "130 zł"] },
      { name: "Fale Hollywood", v: ["350 zł", "400 zł", "500 zł"] },
    ],
    extra: [["Strzyżenie włosów kręconych", "190 zł"], ["Modelowanie włosów przedłużanych", "170 zł"]],
  },
  faq: [
    { q: "Czy przed strzyżeniem jest konsultacja?", a: "Tak, krótka rozmowa jest na początku każdej wizyty." },
    { q: "Jak często strzyc włosy?", a: "Zwykle co 6–10 tygodni. Termin zależy od fryzury i tego, jak szybko rosną Ci włosy." },
    { q: "Czy robicie fryzury na wesele?", a: "Tak. Uczeszemy Cię na wesele, uroczystość albo sesję zdjęciową. Termin warto zarezerwować wcześniej." },
    { q: "Czy strzyżecie też mężczyzn?", a: "Tak. Męskie fryzury robimy w strefie dla mężczyzn, od 60 zł." },
  ],
  related: [R.kolor, R.split, R.kera, R.men],
};

/* ── 3. Prostowanie keratynowe ── */
export const KERATYNA: HairService = {
  slug: "prostowanie-keratynowe", name: "Prostowanie", nameEm: "keratynowe",
  promise: "Gładkie, proste włosy bez puszenia na wiele tygodni. Rano układasz je w kilka minut.",
  video: { title: "Prostowanie keratynowe", poster: "/media/reels/keratyna.jpg", dur: "0:30" },
  facts: [{ k: "Efekt", v: "od razu" }, { k: "Trwałość", v: "kilka tygodni" }, { k: "Odmiany", v: "klasyczne i brazylijskie" }, { k: "Cena", v: "od 250 zł" }],
  problemsLead: "Prostowanie keratynowe najlepiej sprawdza się przy włosach kręconych, falowanych i puszących się.",
  problems: [
    { name: "Puszące się włosy", img: `${M}/prostowanie-keratynowe/p-puszenie.jpg`, txt: "Po zabiegu włosy są gładkie i mniej reagują na wilgoć." },
    { name: "Kręcone i falowane", img: `${M}/prostowanie-keratynowe/p-krecone.jpg`, txt: "Włosy stają się proste i posłuszne. Łatwo je ułożysz bez prostownicy." },
    { name: "Długie układanie", img: `${M}/prostowanie-keratynowe/p-czas.jpg`, txt: "Zamiast pół godziny z prostownicą wystarczy suszarka." },
    { name: "Afro loki", img: `${M}/prostowanie-keratynowe/p-afro.jpg`, txt: "Wygładzamy też bardzo kręcone włosy. Przy afro lokach cenę ustalamy na konsultacji." },
  ],
  looks: [
    { img: `${M}/prostowanie-keratynowe/ba-1.jpg`, title: "Jedno pasmo przed, drugie po", ba: true },
    { img: `${M}/prostowanie-keratynowe/g-1.jpg`, title: "Gładki brąz" },
    { img: `${M}/prostowanie-keratynowe/g-2.jpg`, title: "Proste, lśniące długości" },
    { img: `${M}/prostowanie-keratynowe/g-3.jpg`, title: "Długie włosy po keratynie" },
  ],
  how: {
    variant: "kera",
    intro: "Preparat z keratyną nakładamy na umyte włosy i utrwalamy ciepłem prostownicy, pasmo po paśmie.",
    lead: "Keratyna wnika we włos i wygładza łuski. Włos przestaje się puszyć, łatwiej się układa i odbija światło. Po kilku tygodniach efekt stopniowo słabnie.",
    points: ["Efekt widać od razu po wizycie", "Klasyczne albo mocniejsze brazylijskie", "Dłużej trzyma się z szamponem bez siarczanów"],
  },
  visitLead: "Zabieg robimy na umytych włosach. Efekt widzisz od razu.",
  visit: [
    { k: "Przed", title: "Mycie", txt: "Myjemy włosy, żeby keratyna dobrze w nie wniknęła.", img: `${M}/prostowanie-keratynowe/v-mycie.jpg` },
    { k: "W trakcie", title: "Keratyna", txt: "Nakładamy preparat pasmo po paśmie i zostawiamy go na czas działania.", img: `${M}/prostowanie-keratynowe/v-preparat.jpg` },
    { k: "Na koniec", title: "Prostowanie", txt: "Utrwalamy preparat ciepłem prostownicy. Wychodzisz z gładkimi, prostymi włosami.", img: `${M}/prostowanie-keratynowe/v-prostowanie.jpg` },
  ],
  series: {
    title: "Jak zmienia się efekt",
    steps: [
      { k: "Po wizycie", when: "od razu", txt: "Włosy są proste, gładkie i lśniące.", lvl: .05 },
      { k: "Kolejne tygodnie", when: "szampon bez siarczanów", txt: "Efekt się trzyma, a układanie zajmuje kilka minut.", lvl: .15 },
      { k: "Po kilku tygodniach", when: "stopniowo", txt: "Keratyna się wypłukuje i włosy wracają do swojej struktury.", lvl: .6 },
      { k: "Odświeżenie", when: "gdy efekt słabnie", txt: "Powtarzamy zabieg i znów masz gładkie włosy.", lvl: .08 },
    ],
  },
  knowledge: KNO("Dlaczego włosy się puszą i jak przedłużyć efekt keratyny.", [
    { stat: { v: "do 10", l: "warstw łusek osłania zdrowy włos" }, q: "Dlaczego włosy się puszą?", a: [
      "Gdy łuski się unoszą, włos łapie wilgoć z powietrza, puszy się i matowieje. Keratyna wygładza łuski, więc włos jest gładki i lśni.",
    ], src: [S.cut] },
    { stat: { v: "1 cm", l: "nowych włosów co miesiąc" }, q: "Dlaczego efekt słabnie?", a: [
      "Keratyna stopniowo wypłukuje się przy myciu, a przy skórze rosną nowe, nieprostowane włosy. Szampon bez siarczanów myje łagodniej, więc efekt zostaje dłużej.",
    ], src: [S.grow] },
  ]),
  before: ["Jeśli jesteś w ciąży, bo wtedy keratyny nie robimy", "Jeśli rozjaśniałaś włosy albo są zniszczone", "Jakiego efektu chcesz: całkiem prostych czy tylko gładkich włosów"],
  after: ["Używaj szamponu bez siarczanów", "Przez pierwsze dni nie spinaj włosów", "Kosmetyki do domu podpowie Ci stylistka"],
  price: {
    from: "od 250 zł", note: "Cena zależy od długości i gęstości włosów. Dokładną cenę podajemy na konsultacji.",
    lengths: LEN4,
    rows: [
      { name: "Prostowanie keratynowe", v: ["250–300 zł", "350–450 zł", "450–550 zł", "550–600 zł"] },
      { name: "Prostowanie brazylijskie", v: ["400–450 zł", "550–600 zł", "700–750 zł", "800–900 zł"] },
    ],
    extra: [["Brazylijskie, afro loki", "1000–1500 zł"]],
  },
  faq: [
    { q: "Na czym polega zabieg?", a: "Nakładamy keratynę na włosy i utrwalamy ją ciepłem prostownicy. Efekt widzisz od razu." },
    { q: "Jak długo trzyma się efekt?", a: "Zwykle kilka tygodni, potem stopniowo słabnie. Szampon bez siarczanów pomaga go przedłużyć." },
    { q: "Czym różni się od True Keratin?", a: "Prostowanie keratynowe daje proste włosy. True Keratin wygładza i ujarzmia puszenie, ale nie prostuje na stałe." },
    { q: "Dla kogo jest zabieg?", a: "Dla włosów kręconych, falowanych, puszących się i niesfornych." },
    { q: "Czy mogę zrobić keratynę w ciąży?", a: "Nie, w ciąży tego zabiegu nie wykonujemy." },
  ],
  related: [R.tk, R.rekon, R.split, R.kolor],
};

/* ── 4. Terapia True Keratin ── */
export const TRUE_KERATIN: HairService = {
  slug: "true-keratin", name: "Terapia", nameEm: "True Keratin",
  promise: "Wygładza i ujarzmia puszące się włosy, ale nie prostuje ich na blachę. Włosy są miękkie, lśniące i łatwiej się układają.",
  video: { title: "True Keratin", poster: "/media/reels/true-keratin-loop.jpg", dur: "0:12" },
  facts: [{ k: "Efekt", v: "od razu" }, { k: "Trwałość", v: "kilka tygodni" }, { k: "Dla włosów", v: "puszących się" }, { k: "Cena", v: "od 400 zł" }],
  problemsLead: "True Keratin powstaje na bazie naturalnej keratyny. Najlepiej działa na włosach, które się puszą i nie chcą się układać.",
  problems: [
    { name: "Puszenie", img: `${M}/true-keratin/p-puszenie.jpg`, txt: "Włosy mniej się puszą i dłużej wyglądają na zadbane." },
    { name: "Niesforne włosy", img: `${M}/true-keratin/p-niesforne.jpg`, txt: "Łatwiej je rozczesać, wysuszyć i ułożyć." },
    { name: "Zniszczone długości", img: `${M}/true-keratin/p-zniszczone.jpg`, txt: "Keratyna wypełnia ubytki, więc włos jest gładszy i bardziej lśniący." },
  ],
  looks: [
    { img: `${M}/true-keratin/g-1.jpg`, title: "Gładki blond bob" },
    { img: `${M}/true-keratin/g-2.jpg`, title: "Lśniący jasny blond" },
    { img: `${M}/true-keratin/g-3.jpg`, title: "Wygładzone długości" },
  ],
  how: {
    variant: "true",
    intro: "Na umyte włosy nakładamy preparat z keratyną, a po czasie działania wygładzamy go ciepłem prostownicy.",
    lead: "Keratyna wypełnia ubytki we włosie, wygładza łuski i zostawia na nim cienką warstwę ochronną. To nie jest trwałe prostowanie, więc włosy zachowują swój ruch.",
    points: ["Efekt widać od razu", "Bez efektu „na blachę”", "Najlepiej dla włosów puszących się"],
  },
  visitLead: "Zabieg zajmuje jedną wizytę. Wychodzisz z gładkimi, lśniącymi włosami.",
  visit: [
    { k: "Przed", title: "Mycie", txt: "Myjemy włosy, żeby keratyna mogła w nie wniknąć.", img: `${M}/true-keratin/v-mycie.jpg` },
    { k: "W trakcie", title: "Keratyna", txt: "Nakładamy preparat i zostawiamy go na czas działania.", img: `${M}/true-keratin/v-preparat.jpg` },
    { k: "Na koniec", title: "Wygładzenie", txt: "Utrwalamy keratynę ciepłem. Włosy od razu są gładsze i łatwiej się układają.", img: `${M}/true-keratin/v-wygladzenie.jpg` },
  ],
  knowledge: KNO("Skąd bierze się puszenie i co z nim robi keratyna.", [
    { stat: { v: "18-MEA", l: "tłuszcz, który odpycha wodę od włosa" }, q: "Dlaczego włosy po rozjaśnianiu się puszą?", a: [
      "Zdrowy włos pokrywa cienka warstwa tłuszczu, która odpycha wodę. Rozjaśnianie i farbowanie ją usuwają, więc włos chłonie wilgoć i się puszy. Keratyna zostawia na włosie warstwę ochronną, która pomaga to opanować.",
    ], src: [S.cosm] },
    { stat: { v: "75%", l: "masy włosa to kora pod łuskami" }, q: "Co wypełnia keratyna?", a: [
      "Kora decyduje o tym, czy włos jest mocny i elastyczny. Rozjaśnianie i gorące narzędzia robią w niej ubytki. Keratyna je wypełnia, więc włos jest gładszy i mniej się łamie.",
    ], src: [S.cortex] },
  ]),
  before: ["Jeśli chcesz zachować loki, bo wtedy dobierzemy inny zabieg", "Jeśli rozjaśniałaś albo farbowałaś włosy", "Jakiego efektu oczekujesz"],
  after: ["Używaj szamponu bez siarczanów", "Kosmetyki, które przedłużą efekt, podpowie Ci stylistka", "Do suszenia używaj ochrony termicznej"],
  price: {
    from: "od 400 zł", note: "Cena zależy od długości i gęstości włosów.",
    lengths: LEN4,
    rows: [{ name: "Terapia True Keratin", v: ["400–500 zł", "550–600 zł", "650–750 zł", "800–900 zł"] }],
  },
  faq: [
    { q: "Czy True Keratin prostuje włosy?", a: "Wygładza je i ułatwia prostowanie, ale to nie jest trwałe prostowanie. Jeśli chcesz prostych włosów, wybierz prostowanie keratynowe." },
    { q: "Czy to zabieg dla włosów kręconych?", a: "Nie, jeśli chcesz zachować skręt. True Keratin wygładza, więc loki mogą się rozluźnić." },
    { q: "Jak długo trzyma się efekt?", a: "Zwykle kilka tygodni, potem stopniowo słabnie. Dużo zależy od pielęgnacji w domu." },
    { q: "Jak dbać o włosy po zabiegu?", a: "Używaj kosmetyków bez siarczanów. Konkretne produkty podpowie Ci stylistka." },
  ],
  related: [R.kera, R.rekon, R.spa, R.split],
};

/* ── 5. Rekonstrukcja włosów ── */
export const REKONSTRUKCJA: HairService = {
  slug: "rekonstrukcja-wlosow", name: "Rekonstrukcja", nameEm: "włosów",
  promise: "Odbudowa włosów zniszczonych rozjaśnianiem, farbą i prostownicą. Już po pierwszej wizycie są mocniejsze, gładsze i bardziej lśniące.",
  video: { title: "Rekonstrukcja włosów", poster: "/media/reels/rekonstrukcja-loop.jpg", dur: "0:21" },
  facts: [{ k: "Efekt", v: "po 1. wizycie" }, { k: "Preparaty", v: "4 w jednym zabiegu" }, { k: "Najlepiej", v: "seria + pielęgnacja w domu" }, { k: "Cena", v: "od 200 zł" }],
  problemsLead: "Rekonstrukcja jest dla włosów, które łamią się, puszą i straciły blask.",
  problems: [
    { name: "Po rozjaśnianiu", img: `${M}/rekonstrukcja/p-rozjasniane.jpg`, txt: "Rozjaśnianie robi we włosie ubytki. Wypełniamy je, więc włos przestaje się łamać." },
    { name: "Suche i matowe", img: `${M}/rekonstrukcja/p-suche.jpg`, txt: "Nawilżamy włosy od środka i przywracamy im połysk." },
    { name: "Łamliwe i słabe", img: `${M}/rekonstrukcja/p-lamliwe.jpg`, txt: "Włosy są mocniejsze i bardziej elastyczne, więc mniej się kruszą przy czesaniu." },
  ],
  looks: [
    { img: `${M}/rekonstrukcja/g-1.jpg`, title: "Lśniący blond" },
    { img: `${M}/rekonstrukcja/g-2.jpg`, title: "Ciepły blond" },
    { img: `${M}/rekonstrukcja/g-3.jpg`, title: "Gładkie długości" },
    { img: `${M}/rekonstrukcja/g-4.jpg`, title: "Ciemny brąz z połyskiem" },
  ],
  how: {
    variant: "rekon",
    intro: "Rekonstrukcja łączy cztery preparaty: odbudowę, wzmocnienie, połysk i nawilżenie. Działają razem, we wnętrzu i na powierzchni włosa.",
    lead: "Preparaty z keratyną i proteinami wnikają we włos i wypełniają ubytki po rozjaśnianiu, farbie i gorących narzędziach. Łuski się domykają, więc włos jest gładki, elastyczny i lśniący.",
    points: ["Poprawę widać po pierwszej wizycie", "Najlepszy efekt daje seria", "Efekt przedłuża pielęgnacja w domu"],
  },
  visitLead: "Zaczynamy od oceny włosów. Plan wizyt zależy od tego, jak bardzo są zniszczone.",
  visit: [
    { k: "Przed", title: "Ocena włosów", txt: "Oglądamy włosy na całej długości i dobieramy preparaty.", img: `${M}/rekonstrukcja/v-ocena.jpg` },
    { k: "W trakcie", title: "Odbudowa", txt: "Nakładamy preparaty jeden po drugim i zostawiamy je na czas działania.", img: `${M}/rekonstrukcja/v-preparaty.jpg` },
    { k: "Na koniec", title: "Pielęgnacja i stylizacja", txt: "Myjemy, nakładamy pielęgnację i modelujemy włosy.", img: `${M}/rekonstrukcja/v-stylizacja.jpg` },
  ],
  series: {
    title: "Efekt buduje seria",
    steps: [
      { k: "1. wizyta", when: "start", txt: "Włosy są gładsze, lżejsze i mniej się łamią.", lvl: .6 },
      { k: "Kolejne wizyty", when: "według planu", txt: "Odbudowujemy włos krok po kroku. Liczbę wizyt ustalamy na konsultacji.", lvl: .28 },
      { k: "W domu", when: "między wizytami", txt: "Kosmetyki dobrane przez stylistkę przedłużają efekt.", lvl: .08 },
    ],
  },
  knowledge: KNO("Co dzieje się z włosem po rozjaśnianiu i dlaczego odbudowa działa.", [
    { stat: { v: "3 z 4", l: "części włosa to kora, którą odbudowujemy" }, q: "Co dzieje się we wnętrzu włosa?", a: [
      "Kora decyduje o tym, czy włos jest mocny i elastyczny. Rozjaśnianie rozrywa w niej wiązania białek, więc włos słabnie i się łamie. Preparaty z proteinami i keratyną wypełniają te miejsca.",
    ], src: [S.cortex, S.cosm] },
    { stat: { v: "do 10", l: "warstw łusek chroni zdrowy włos" }, q: "Dlaczego włos traci blask?", a: [
      "Szczotkowanie, słońce i rozjaśnianie unoszą łuski i je ścierają, najbardziej na końcach. Rekonstrukcja domyka łuski, więc włos znów odbija światło.",
    ], src: [S.cut] },
  ]),
  before: ["Kiedy ostatnio rozjaśniałaś albo farbowałaś włosy", "Jakich kosmetyków i narzędzi używasz w domu", "Czy planujesz koloryzację w najbliższym czasie"],
  after: ["Używaj kosmetyków poleconych przez stylistkę", "Do suszenia i prostowania używaj ochrony termicznej", "Kolejną wizytę umów według planu"],
  price: {
    from: "od 200 zł", note: "Cena zależy od długości włosów i tego, jak bardzo są zniszczone.",
    lengths: LEN4,
    rows: [{ name: "Rekonstrukcja włosów", v: ["200 zł", "200 zł", "250 zł", "300 zł"] }],
  },
  faq: [
    { q: "Kiedy zobaczę efekt?", a: "Poprawę widać po pierwszej wizycie. Najlepszy i najtrwalszy efekt daje seria połączona z pielęgnacją w domu." },
    { q: "Ile wizyt potrzebuję?", a: "To zależy od tego, jak bardzo zniszczone są włosy. Plan ustalamy na konsultacji." },
    { q: "Czy efekt jest trwały?", a: "Nie na zawsze. Utrzymuje się przez jakiś czas, a jak długo, zależy od pielęgnacji w domu." },
    { q: "Czym różni się od keratyny?", a: "Rekonstrukcja odbudowuje włos od środka. Keratyna przede wszystkim wygładza i prostuje." },
  ],
  related: [R.spa, R.tk, R.kolor, R.split],
};

/* ── 6. Rytuał SPA dla włosów ── */
export const SPA: HairService = {
  slug: "rytual-spa", name: "Rytuał SPA", nameEm: "dla włosów",
  promise: "Peeling skóry głowy, maska w cieple pary i masaż głowy. Włosy są nawilżone i lśniące, a Ty wychodzisz wypoczęta.",
  video: { title: "Rytuał SPA dla włosów", poster: "/media/reels/rytual-spa-loop.jpg", dur: "0:52" },
  facts: [{ k: "Etapy", v: "peeling, maska, masaż" }, { k: "Dla włosów", v: "suchych i zmęczonych" }, { k: "Łączysz z", v: "koloryzacją lub strzyżeniem" }, { k: "Cena", v: "od 250 zł" }],
  problemsLead: "Rytuał regeneruje włosy, które męczą stylizacja, farba, smog i zmiany temperatury.",
  problems: [
    { name: "Przesuszona skóra głowy", img: `${M}/rytual-spa/p-skora.jpg`, txt: "Peeling delikatnie oczyszcza i koi skórę głowy." },
    { name: "Suche, zmęczone włosy", img: `${M}/rytual-spa/p-suche.jpg`, txt: "Maska dobrana do Twoich włosów nawilża je i odżywia." },
    { name: "Chwila dla siebie", img: `${M}/rytual-spa/p-relaks.jpg`, txt: "Kawa, ciepła para i masaż głowy. Czas tylko dla Ciebie." },
  ],
  looks: [
    { img: `${M}/rytual-spa/g-1.jpg`, title: "Lśniący blond bob" },
    { img: `${M}/rytual-spa/g-2.jpg`, title: "Nawilżone długości" },
    { img: `${M}/rytual-spa/g-3.jpg`, title: "Miękki, ciepły blond" },
  ],
  how: {
    variant: "spa",
    intro: "Rytuał ma trzy etapy: peeling skóry głowy, maskę w cieple i parze oraz relaksujący masaż głowy.",
    lead: "Peeling oczyszcza i koi skórę głowy. Ciepło i para pomagają składnikom maski wniknąć we włosy, a masaż rozluźnia. Na koniec myjemy i modelujemy włosy.",
    points: ["Maskę dobieramy do włosów i skóry głowy", "Możesz połączyć go z koloryzacją albo strzyżeniem", "Efekt: nawilżone, gładkie i lśniące włosy"],
  },
  visitLead: "Rytuał możesz zrobić osobno albo dodać do koloryzacji czy strzyżenia.",
  visit: [
    { k: "Etap 1", title: "Peeling skóry głowy", txt: "Oczyszczamy skórę głowy i przygotowujemy ją na maskę.", img: `${M}/rytual-spa/v-peeling.jpg` },
    { k: "Etap 2", title: "Maska i para", txt: "Maska działa w cieple i parze. W tym czasie odpoczywasz przy kawie.", img: `${M}/rytual-spa/v-maska.jpg` },
    { k: "Na koniec", title: "Masaż i stylizacja", txt: "Masujemy głowę, myjemy i modelujemy włosy.", img: `${M}/rytual-spa/v-stylizacja.jpg` },
  ],
  knowledge: KNO("Dlaczego skóra głowy i dobór kosmetyków mają znaczenie dla włosów.", [
    { stat: { v: "24 tyg.", l: "codziennego masażu pogrubiło włosy w badaniu" }, q: "Masaż to nie tylko relaks", a: [
      "W badaniu japońskich naukowców 4 minuty masażu skóry głowy dziennie przez 24 tygodnie pogrubiły włosy. Masaż w czasie rytuału rozluźnia, a jego ruchy łatwo powtórzysz w domu.",
    ], src: [S.massage] },
    { stat: { v: "5,5", l: "tyle najwyżej powinno mieć pH szamponu" }, q: "Dlaczego dobór kosmetyków ma znaczenie?", a: [
      "Szampon o zbyt wysokim pH uwrażliwia włos na tarcie, więc łatwiej się plącze i puszy. W czasie rytuału dobieramy kosmetyki do Twoich włosów i skóry głowy, a potem podpowiadamy, czego używać w domu.",
    ], src: [S.ph] },
  ]),
  before: ["Jeśli skóra głowy jest podrażniona albo swędzi", "Jeśli tego dnia planujesz koloryzację, powiedz o tym przy rezerwacji", "Jakich kosmetyków używasz w domu"],
  after: ["Kosmetyki do domu podpowie Ci stylistka", "Jak często powtarzać rytuał, ustalimy po wizycie", "Do suszenia używaj ochrony termicznej"],
  price: {
    from: "od 250 zł", note: "Cena zależy od długości włosów. Do koloryzacji dodajesz rytuał taniej.",
    lengths: ["Krótkie", "Średnie", "Długie"],
    rows: [{ name: "Rytuał SPA dla włosów", v: ["250 zł", "300 zł", "350 zł"] }],
    extra: [["Do koloryzacji, włosy krótkie i średnie", "150 zł"], ["Do koloryzacji, włosy długie i bardzo długie", "200 zł"]],
  },
  faq: [
    { q: "Co obejmuje rytuał?", a: "Peeling skóry głowy, maskę w cieple i parze, masaż głowy, a na koniec mycie i modelowanie." },
    { q: "Dla kogo jest rytuał?", a: "Dla każdego, kto chce zregenerować włosy i odpocząć. Najlepiej sprawdza się przy włosach suchych, zmęczonych i osłabionych." },
    { q: "Czy mogę połączyć go z koloryzacją?", a: "Tak. Do koloryzacji rytuał kosztuje 150 albo 200 zł, zależnie od długości włosów." },
    { q: "Jak często go robić?", a: "To zależy od kondycji włosów. Podpowiemy po pierwszej wizycie." },
  ],
  related: [R.rekon, R.kolor, R.tk, R.ciecie],
};

/* ── 7. Przedłużanie włosów ── */
export const PRZEDLUZANIE: HairService = {
  slug: "przedluzanie-wlosow", name: "Przedłużanie", nameEm: "włosów",
  promise: "Dłuższe i gęstsze włosy od razu po wizycie. Pasma z naturalnych włosów dobieramy kolorem i strukturą do Twoich, więc efekt wygląda naturalnie.",
  video: { title: "Przedłużanie taśmowe", poster: "/media/reels/przedluzanie.jpg", dur: "0:30" },
  facts: [{ k: "Efekt", v: "od razu" }, { k: "Metody", v: "taśmy, keratyna, nano ringi" }, { k: "Trwałość", v: "kilka miesięcy z korektami" }, { k: "Cena", v: "wycena na konsultacji" }],
  problemsLead: "Metodę dobieramy do rodzaju i kondycji Twoich włosów.",
  problems: [
    { name: "Za krótkie włosy", img: `${M}/przedluzanie/p-krotkie.jpg`, txt: "Długość, na którą czekałabyś latami, masz po jednej wizycie." },
    { name: "Cienkie, rzadkie włosy", img: `${M}/przedluzanie/p-cienkie.jpg`, txt: "Dodatkowe pasma dają gęstość, a końce przestają być przezroczyste." },
    { name: "Efekt na okazję", img: `${M}/przedluzanie/p-okazja.jpg`, txt: "Długie fale na ślub albo sesję, które wyglądają jak Twoje własne włosy." },
    { name: "Nieudane cięcie", img: `${M}/przedluzanie/p-zapuszczanie.jpg`, txt: "Wyrównujemy długość, gdy zapuszczasz włosy po zbyt krótkim strzyżeniu." },
  ],
  looks: [
    { img: `${M}/przedluzanie/ba-1.jpg`, title: "Blond z falami", ba: true },
    { img: `${M}/przedluzanie/ba-2.jpg`, title: "Ciemne, proste długości", ba: true },
    { img: `${M}/przedluzanie/ba-3.jpg`, title: "Brąz z falami", ba: true },
    { img: `${M}/przedluzanie/ba-4.jpg`, title: "Naturalny brąz", ba: true },
  ],
  looksLead: "Prawdziwe efekty z naszego salonu. Po lewej przed, po prawej po przedłużeniu.",
  lab: {
    kind: "ext", title: ["Trzy metody", "mocowania"],
    lead: "Wybierz metodę, a zobaczysz, jak łączymy pasmo z Twoimi włosami.",
    steps: [
      { k: "Taśmy", title: "Metoda taśmowa", txt: "Cienkie pasma na taśmach przyklejamy z dwóch stron Twojego pasma. To najszybsza metoda, lekka i wygodna na co dzień." },
      { k: "Keratyna", title: "Zgrzewy keratynowe", txt: "Każde pasmo łączymy z Twoim małym, płaskim zgrzewem z keratyny. Zgrzewy są trwałe i dyskretne." },
      { k: "Nano ringi", title: "Nano ringi", txt: "Pasmo mocujemy maleńkim pierścieniem zaciśniętym na Twoich włosach. To precyzyjna i bardzo dyskretna metoda." },
    ],
    note: "Metodę wybieramy razem na konsultacji. Zależy od gęstości, długości i kondycji Twoich włosów.",
  },
  visitLead: "Pierwsza wizyta to konsultacja. Ustalamy metodę, długość i kolor pasm, a potem umawiamy mocowanie.",
  visit: [
    { k: "Przed", title: "Dobór pasm", txt: "Dopasowujemy kolor i strukturę pasm do Twoich włosów. Mieszamy odcienie, żeby nie było widać łączenia.", img: `${M}/przedluzanie/v-pasma.jpg` },
    { k: "W trakcie", title: "Mocowanie", txt: "Łączymy pasma z Twoimi włosami wybraną metodą, kawałek po kawałku.", img: `${M}/przedluzanie/v-mocowanie.jpg` },
    { k: "Na koniec", title: "Strzyżenie i stylizacja", txt: "Strzyżemy całość, żeby pasma zlały się z Twoimi włosami, i układamy fryzurę.", img: `${M}/przedluzanie/v-efekt.jpg` },
  ],
  series: {
    title: "Noszenie i korekty",
    steps: [
      { k: "Mocowanie", when: "dzień 1", txt: "Od razu masz długie, gęste włosy, przycięte i ułożone.", lvl: .05 },
      { k: "Noszenie", when: "kolejne tygodnie", txt: "Twoje włosy rosną, więc łączenia powoli zsuwają się w dół.", lvl: .3 },
      { k: "Korekta", when: "według planu", txt: "Przesuwamy pasma wyżej, żeby były niewidoczne i nie ciągnęły włosów.", lvl: .08 },
    ],
  },
  knowledge: KNO("O co dbamy, żeby przedłużanie było bezpieczne dla Twoich włosów.", [
    { stat: { v: "2×", l: "najwyżej tyle dłuższe od Twoich włosów warto dobrać pasma" }, q: "Jak długie pasma wybrać?", a: [
      "Specjaliści od włosów radzą, żeby pasma nie były dłuższe niż dwukrotność Twoich własnych włosów. Wtedy fryzura wygląda naturalnie, a pasma mniej obciążają cebulki.",
    ], src: [S.ext] },
    { stat: { v: "lżej", l: "znaczy bezpieczniej dla cebulek" }, q: "Dlaczego pilnujemy ciężaru pasm?", a: [
      "Zbyt ciężkie albo mocno spięte pasma stale ciągną za cebulki. Z czasem włosy mogą przez to wypadać. Dlatego liczbę pasm dobieramy do Twoich włosów, a korekty robimy, zanim łączenia za bardzo się obsuną.",
    ], src: [S.traction] },
  ]),
  before: ["Jakiej długości i gęstości oczekujesz", "Jeśli wypadają Ci włosy albo masz wrażliwą skórę głowy", "Jeśli farbujesz włosy, żeby dobrać pasma do koloru"],
  after: ["Rozczesuj włosy delikatnie, zaczynając od końców", "Używaj kosmetyków poleconych przez stylistkę", "Przychodź na korekty, gdy łączenia się obsuną"],
  price: {
    from: "Wycena", note: "Cena zależy od metody, liczby pasm i ich długości. Dokładną wycenę dostajesz na konsultacji.",
    rows: [{ name: "Metoda taśmowa", v: ["na konsultacji"] }, { name: "Zgrzewy keratynowe", v: ["na konsultacji"] }, { name: "Nano ringi", v: ["na konsultacji"] }],
    extra: [["Modelowanie włosów przedłużanych", "170 zł"]],
  },
  faq: [
    { q: "Jakimi metodami przedłużacie włosy?", a: "Taśmową, keratynową i nano ringami. Metodę dobieramy do rodzaju i kondycji Twoich włosów." },
    { q: "Czy przedłużanie niszczy włosy?", a: "Dobrze wykonane i pielęgnowane nie obciąża ich nadmiernie. Dlatego dobieramy liczbę pasm do Twoich włosów i pilnujemy korekt." },
    { q: "Jak długo utrzymuje się przedłużenie?", a: "Zwykle kilka miesięcy, z korektami po drodze. Zależy od metody i tego, jak szybko rosną Ci włosy." },
    { q: "Czy to wygląda naturalnie?", a: "Tak. Pasma dobieramy do Twoich włosów kolorem i strukturą, a na koniec strzyżemy i układamy całość." },
    { q: "Ile to kosztuje?", a: "Cenę ustalamy na konsultacji, bo zależy od metody, liczby pasm i ich długości." },
  ],
  related: [R.ciecie, R.kolor, R.rekon, R.split],
};

/* ── 8. Polerowanie Split-Ender ── */
export const SPLIT_ENDER: HairService = {
  slug: "polerowanie-split-ender", name: "Polerowanie", nameEm: "Split-Ender",
  promise: "Usuwamy rozdwojone końcówki na całej długości, bez skracania włosów. Idealne, gdy zapuszczasz włosy.",
  video: { title: "", poster: `${M}/split-ender.jpg`, dur: "" },
  facts: [{ k: "Długość", v: "bez skracania" }, { k: "Efekt", v: "od razu" }, { k: "Powtarzaj", v: "co kilka miesięcy" }, { k: "Cena", v: "od 49 zł" }],
  problemsLead: "Zabieg jest dla kobiet i mężczyzn, szczególnie przy rozdwojonych końcówkach i zapuszczaniu.",
  problems: [
    { name: "Rozdwojone końcówki", img: `${M}/split-ender/p-koncowki.jpg`, txt: "Usuwamy je na całej długości, a nie tylko na samym dole." },
    { name: "Zapuszczasz włosy", img: `${M}/split-ender/p-zapuszczanie.jpg`, txt: "Dbasz o kondycję włosów i nie tracisz długości." },
    { name: "Puszące się pasma", img: `${M}/split-ender/p-puszenie.jpg`, txt: "Bez odstających końców włosy są gładsze i mniej się puszą." },
    { name: "Przy koloryzacji", img: `${M}/split-ender/p-kolor.jpg`, txt: "Dodane do koloryzacji polerowanie kosztuje tylko 49 zł." },
  ],
  looks: [],
  how: {
    variant: "split",
    intro: "Split-Ender to urządzenie, które stylistka prowadzi po kolejnych pasmach włosów.",
    lead: "Pasmo przechodzi przez urządzenie, a ono wychwytuje i ścina tylko końce, które odstają: rozdwojone i połamane. Zdrowe włosy zostają, więc nie tracisz długości.",
    points: ["Efekt widać od razu", "Włosy są gładsze i mniej się puszą", "Dla kobiet i mężczyzn"],
  },
  visitLead: "Zabieg jest krótki i możesz go dodać do koloryzacji.",
  visit: [
    { k: "Przed", title: "Ocena końcówek", txt: "Sprawdzamy, jak bardzo zniszczone są końce i na jakiej długości.", img: `${M}/split-ender/v-ocena.jpg` },
    { k: "W trakcie", title: "Polerowanie", txt: "Prowadzimy urządzenie po kolejnych pasmach. Ścinamy tylko to, co odstaje.", img: `${M}/split-ender/v-polerowanie.jpg` },
    { k: "Na koniec", title: "Stylizacja", txt: "Układamy włosy i podpowiadamy, jak chronić końce w domu.", img: `${M}/split-ender/v-efekt.jpg` },
  ],
  knowledge: KNO("Dlaczego rozdwojone końce trzeba usuwać i jak nie stracić przy tym długości.", [
    { stat: { v: "0", l: "kosmetyków skleja rozdwojony koniec na stałe" }, q: "Odżywka tylko maskuje problem", a: [
      "Odżywki wygładzają łuski i na chwilę sklejają rozdwojone końce, ale po kilku myciach rozchodzą się znowu. Rozdwojenie idzie dalej w górę włosa, dlatego trzeba je odciąć.",
    ], src: [S.cosm] },
    { stat: { v: "1 cm", l: "miesięcznie rośnie włos" }, q: "Zapuszczasz? Szkoda każdego centymetra", a: [
      "Zwykłe ścięcie kilku centymetrów cofa Cię o kilka miesięcy zapuszczania. Polerowanie usuwa tylko zniszczone końce, więc długość zostaje.",
    ], src: [S.grow] },
  ]),
  before: ["Jeśli zapuszczasz włosy", "Jeśli tego dnia planujesz koloryzację", "Czy chcesz też odświeżyć kształt fryzury"],
  after: ["Do suszenia i prostowania używaj ochrony termicznej", "Rozczesuj włosy, zaczynając od końców", "Powtórz zabieg za kilka miesięcy"],
  price: {
    from: "od 49 zł", note: "Cena zależy od długości i gęstości włosów.",
    lengths: ["Krótkie", "Długie", "Bardzo długie"],
    rows: [{ name: "Polerowanie Split-Ender", v: ["90 zł", "145 zł", "160 zł"] }],
    extra: [["Do koloryzacji", "49 zł"]],
  },
  faq: [
    { q: "Na czym polega zabieg?", a: "Urządzenie Split-Ender precyzyjnie usuwa rozdwojone końce na całej długości, bez skracania włosów." },
    { q: "Czy polerowanie skraca włosy?", a: "Nie. Usuwamy tylko odstające, zniszczone końcówki." },
    { q: "Jak często powtarzać zabieg?", a: "Zwykle co kilka miesięcy. Dokładnie podpowie Ci stylistka, bo zależy to od kondycji włosów." },
    { q: "Czy to zabieg dla każdego?", a: "Tak, dla kobiet i mężczyzn. Szczególnie gdy masz rozdwojone końcówki albo zapuszczasz włosy." },
  ],
  related: [R.rekon, R.ciecie, R.kolor, R.ext],
};

/* ── 9. Flising i trwała ── */
export const TRWALA: HairService = {
  slug: "flising-i-trwala", name: "Flising", nameEm: "i trwała",
  promise: "Loki i fale, które zostają na tygodnie. Rano wystarczy je odświeżyć. Dla kobiet i mężczyzn.",
  video: { title: "Trwała ondulacja", poster: "/media/reels/trwala-loop.jpg", dur: "0:12" },
  facts: [{ k: "Skręt", v: "od fali po loki" }, { k: "Trwałość", v: "kilka tygodni" }, { k: "Dla", v: "kobiet i mężczyzn" }, { k: "Cena", v: "od 400 zł" }],
  problemsLead: "Rodzaj i mocność skrętu dobieramy na konsultacji do Twoich włosów i oczekiwań.",
  problems: [
    { name: "Płaskie włosy", img: `${M}/trwala/p-objetosc.jpg`, txt: "Skręt podnosi włosy od nasady i dodaje im sprężystości." },
    { name: "Loki bez lokówki", img: `${M}/trwala/p-loki.jpg`, txt: "Nie musisz kręcić włosów każdego ranka." },
    { name: "Trwała męska", img: `${M}/trwala/p-meska.jpg`, txt: "Loki i tekstura u panów, połączone ze strzyżeniem." },
    { name: "Tekstura na krótkich włosach", img: `${M}/trwala/p-fale.jpg`, txt: "Lekki skręt, dzięki któremu krótka fryzura ma ruch i objętość." },
  ],
  looks: [
    { img: `${M}/trwala/g-1.jpg`, title: "Naturalne loki" },
    { img: `${M}/trwala/g-2.jpg`, title: "Loki na blond" },
    { img: `${M}/trwala/g-3.jpg`, title: "Fale na rozjaśnionych włosach" },
    { img: `${M}/trwala/g-4.jpg`, title: "Gęste, długie loki" },
  ],
  lab: {
    kind: "curl", title: ["Od fali", "do loka"],
    lead: "Wybierz skręt, a zobaczysz, jak zmienia się włos i jakiego wałka używamy.",
    steps: [
      { k: "Fala", title: "Delikatna fala", txt: "Grube wałki dają miękką, luźną falę. Włosy zyskują objętość, ale wyglądają naturalnie." },
      { k: "Loki", title: "Sprężyste loki", txt: "Średnie wałki dają wyraźne loki, które rano odświeżysz odrobiną wody i pianki." },
      { k: "Mocny skręt", title: "Drobne, mocne loki", txt: "Cienkie wałki dają gęste, drobne loki. To najmocniejszy efekt, popularny także u panów." },
    ],
    note: "Flising to łagodniejsza i nowocześniejsza wersja trwałej. Dodaje objętości i dba o kondycję włosów.",
  },
  visitLead: "Wizyta zaczyna się od konsultacji, a kończy stylizacją loków.",
  visit: [
    { k: "Przed", title: "Dobór skrętu", txt: "Ustalamy, jaki efekt chcesz, i dobieramy wałki do długości włosów.", img: `${M}/trwala/v-dobor.jpg` },
    { k: "W trakcie", title: "Nawijanie i utrwalanie", txt: "Nawijamy włosy na wałki i utrwalamy skręt preparatem.", img: `${M}/trwala/v-walki.jpg` },
    { k: "Na koniec", title: "Pielęgnacja i stylizacja", txt: "Myjemy, nakładamy pielęgnację i układamy loki. Pokażemy Ci, jak dbać o nie w domu.", img: `${M}/trwala/v-efekt.jpg` },
  ],
  knowledge: KNO("Jak powstaje trwały skręt i jak długo się utrzymuje.", [
    { stat: { v: "2 etapy", l: "płyn i utrwalacz" }, q: "Jak powstaje trwały skręt?", a: [
      "Płyn rozluźnia wiązania, które trzymają kształt włosa. Gdy włos jest nawinięty na wałek, utrwalacz łączy je na nowo, już w kształcie loka. Dlatego skręt zostaje także po myciu.",
    ], src: [S.cosm] },
    { stat: { v: "1 cm", l: "prostych włosów odrasta co miesiąc" }, q: "Dlaczego skręt z czasem słabnie?", a: [
      "Nowe włosy przy skórze rosną już bez skrętu, a loki na długości stopniowo się rozluźniają. Kosmetyki do włosów kręconych pomagają utrzymać je dłużej.",
    ], src: [S.grow] },
  ]),
  before: ["Jeśli rozjaśniałaś albo farbowałaś włosy", "Jeśli miałaś keratynę albo prostowanie", "Pokaż zdjęcia loków, które Ci się podobają"],
  after: ["Używaj kosmetyków do włosów kręconych", "Unikaj częstego prostowania", "Konkretne kosmetyki podpowie Ci stylistka"],
  price: {
    from: "od 400 zł", note: "Cena zależy od długości i gęstości włosów. Dokładną cenę podajemy na konsultacji.",
    lengths: ["Średnie", "Długie", "Bardzo długie"], start: 0,
    rows: [{ name: "Flising i trwała", v: ["400 zł", "450 zł", "500 zł"] }],
    extra: [["Trwała męska", "350–500 zł"]],
  },
  faq: [
    { q: "Czym różni się flising od trwałej?", a: "Flising jest łagodniejszy i bardziej dba o kondycję włosów. Obie metody dają skręt na kilka tygodni." },
    { q: "Jak długo utrzymuje się efekt?", a: "Zwykle kilka tygodni. Potem stopniowo słabnie, zależnie od rodzaju włosów i pielęgnacji." },
    { q: "Czy zabieg niszczy włosy?", a: "Używamy preparatów, które dbają o kondycję włosów, a skręt dobieramy tak, żeby ich nie osłabiać." },
    { q: "Czy robicie trwałą dla mężczyzn?", a: "Tak. Trwałą męską robimy też w strefie dla mężczyzn." },
    { q: "Jak dbać o loki?", a: "Używaj kosmetyków do włosów kręconych i unikaj częstego prostowania. Konkretne produkty podpowiemy po wizycie." },
  ],
  related: [R.ciecie, R.men, R.rekon, R.kolor],
};

/* ── 10. Strefa dla mężczyzn ── */
export const STREFA_MESKA: HairService = {
  slug: "strefa-dla-mezczyzn", name: "Strefa", nameEm: "dla mężczyzn",
  promise: "Fade, undercut, klasyka, odsiwianie i trwała. Fryzura dobrana do rysów twarzy, rodzaju włosów i Twojego stylu życia.",
  video: { title: "Strefa dla mężczyzn", poster: "/media/loops/strefa-meska.jpg", dur: "0:30" },
  facts: [{ k: "Strzyżenie", v: "od 60 zł" }, { k: "Odsiwianie", v: "od 200 zł" }, { k: "Trwała", v: "od 350 zł" }, { k: "Odświeżenie", v: "co 3–6 tygodni" }],
  problemsTitle: ["Co", "robimy"],
  problemsLead: "Każda wizyta zaczyna się od krótkiej rozmowy o tym, czego chcesz.",
  problems: [
    { name: "Fade i undercut", img: `${M}/strefa-meska/p-fade.jpg`, txt: "Precyzyjne przejścia maszynką i nożyczkami." },
    { name: "Klasyczne strzyżenie", img: `${M}/strefa-meska/p-klasyczne.jpg`, txt: "Fryzura, którą ułożysz rano w minutę." },
    { name: "Kolor i rozjaśnianie", img: `${M}/strefa-meska/p-kolor.jpg`, txt: "Odsiwianie, jeden kolor albo rozjaśnienie, dobrane do Twojego naturalnego odcienia." },
    { name: "Trwała męska", img: `${M}/strefa-meska/p-trwala.jpg`, txt: "Loki i tekstura, które trzymają się tygodniami." },
  ],
  looks: [
    { img: `${M}/strefa-meska/g-1.jpg`, title: "Loki i broda" },
    { img: `${M}/strefa-meska/g-2.jpg`, title: "Trwała na krótkich włosach" },
    { img: `${M}/strefa-meska/g-3.jpg`, title: "Loki z fade" },
    { img: `${M}/strefa-meska/g-4.jpg`, title: "Fade z teksturą" },
  ],
  visitLead: "Wizyta jest krótka, a fryzura ma się dobrze układać także bez fryzjera.",
  visit: [
    { k: "Przed", title: "Rozmowa", txt: "Dobieramy fryzurę do rysów twarzy, rodzaju włosów i stylu życia.", img: `${M}/strefa-meska/v-rozmowa.jpg` },
    { k: "W trakcie", title: "Strzyżenie", txt: "Maszynka, nożyczki albo jedno i drugie, zależnie od fryzury.", img: `${M}/strefa-meska/v-strzyzenie.jpg` },
    { k: "Na koniec", title: "Stylizacja", txt: "Układamy włosy i podpowiadamy, jakich kosmetyków używać.", img: `${M}/strefa-meska/v-efekt.jpg` },
  ],
  knowledge: KNO("Krótkie fryzury rządzą się swoimi prawami.", [
    { stat: { v: "3–6 tyg.", l: "co tyle warto odświeżyć męskie strzyżenie" }, q: "Jak często do fryzjera?", a: [
      "Krótkie fryzury tracą kształt najszybciej, zwłaszcza fade, w którym liczy się każdy milimetr. Przy dłuższych włosach wystarczy rzadziej.",
    ] },
    { stat: { v: "2 etapy", l: "tak powstaje trwały skręt" }, q: "Jak działa trwała męska?", a: [
      "Płyn rozluźnia wiązania, które trzymają kształt włosa, a utrwalacz łączy je na nowo w kształcie loka. Dlatego loki zostają także po myciu.",
    ], src: [S.cosm] },
  ]),
  before: ["Pokaż zdjęcie fryzury, która Ci się podoba", "Jeśli farbujesz włosy albo brodę", "Ile czasu chcesz poświęcać na układanie"],
  after: ["Na odświeżenie umów się za 3–6 tygodni", "Kosmetyki do stylizacji podpowie Ci stylistka", "Po trwałej używaj kosmetyków do loków"],
  price: {
    from: "od 60 zł", note: "Cena zależy od zakresu usługi.",
    rows: [
      { name: "Strzyżenie męskie", v: ["60 zł"] },
      { name: "Strzyżenie maszynką", v: ["70 zł"] },
      { name: "Strzyżenie nożyczkami", v: ["80 zł"] },
      { name: "Maszynka i nożyczki", v: ["80 zł"] },
      { name: "Odsiwianie", v: ["200–250 zł"] },
      { name: "Odsiwianie ze strzyżeniem", v: ["200 zł"] },
      { name: "Koloryzacja, jeden kolor", v: ["250 zł"] },
      { name: "Rozjaśnianie", v: ["300–350 zł"] },
      { name: "Dekoloryzacja krótkich włosów", v: ["300 zł"] },
      { name: "Trwała ondulacja", v: ["350–400 zł"] },
    ],
  },
  faq: [
    { q: "Jak często poprawiać fryzurę?", a: "Zwykle co 3–6 tygodni. Zależy od fryzury i tego, jak szybko rosną Ci włosy." },
    { q: "Czy kryjecie siwiznę?", a: "Tak. Odsiwianie dobieramy do Twojego naturalnego koloru, żeby efekt wyglądał naturalnie." },
    { q: "Czy robicie trwałą dla mężczyzn?", a: "Tak, od 350 zł." },
    { q: "Czy macie też kosmetologię dla panów?", a: "Tak. Depilację, zabiegi na skórę i sylwetkę znajdziesz w zakładce Zabiegi dla panów." },
  ],
  related: [R.trwala, R.split, R.ciecie, { name: "Zabiegi dla panów", for: "Depilacja, skóra i sylwetka", img: "/media/kategorie/panowie/depilacja.jpg", href: "/zabiegi-dla-panow" }],
};

export const HAIR: HairService[] = [KOLORYZACJA, STRZYZENIE, KERATYNA, TRUE_KERATIN, REKONSTRUKCJA, SPA, PRZEDLUZANIE, SPLIT_ENDER, TRWALA, STREFA_MESKA];

/* ── Strona działu jako wizytówka salonu (12.2026): najczęściej wybierane, cennik dla długości, galeria, zespół ── */
const LEN_ALL = ["Krótkie", "Średnie", "Długie", "Bardzo długie"];
const at = (s: HairService) => (row: { name: string; v: (string | null)[] }) => {
  const L = s.price.lengths ?? [];
  return { name: row.name, v: LEN_ALL.map((l) => { const i = L.indexOf(l); return i < 0 ? null : row.v[i]; }) };
};
const rowsOf = (s: HairService, rename?: (n: string) => string) => s.price.rows.map((r) => at(s)({ ...r, name: rename ? rename(r.name) : r.name }));

export type SalonTop = { s: HairService; title: [string, string]; lead: string; chips: string[]; price: string; looks: { img: string; ba?: boolean }[]; alt?: { name: string; href: string } };
export type SalonPriceCard = { title: string; href: string; rows: { name: string; v: (string | null)[] }[]; flat?: [string, string][] };
export type SalonLook = { img: string; title: string; ba?: boolean; tag: string; svc: string; href: string };

const TAG: Record<string, string> = {
  "koloryzacja": "Kolor", "strzyzenie-i-modelowanie": "Cięcie i styl", "prostowanie-keratynowe": "Gładkie włosy", "true-keratin": "Gładkie włosy",
  "rekonstrukcja-wlosow": "Gładkie włosy", "rytual-spa": "Gładkie włosy", "przedluzanie-wlosow": "Przedłużanie", "flising-i-trwala": "Loki", "strefa-dla-mezczyzn": "Panowie",
};
const NAME = (s: HairService) => `${s.name} ${s.nameEm}`.replace("Terapia True Keratin", "True Keratin");

export const SALON = {
  top: [
    { s: PRZEDLUZANIE, title: ["Przedłużanie", "włosów"], price: "wycena na konsultacji",
      lead: "Pasma z naturalnych włosów dobieramy kolorem i strukturą do Twoich. Mocujemy je taśmami, keratyną albo nano ringami, a na koniec strzyżemy całość, żeby nie było widać łączenia.",
      chips: ["Długość i gęstość od razu", "3 metody mocowania", "Kilka miesięcy z korektami"],
      looks: [{ img: `${M}/przedluzanie/ba-1.jpg`, ba: true }, { img: `${M}/przedluzanie/ba-2.jpg`, ba: true }, { img: `${M}/przedluzanie/ba-3.jpg`, ba: true }] },
    { s: REKONSTRUKCJA, title: ["Rekonstrukcja", "włosów"], price: "od 200 zł",
      lead: "Cztery preparaty wypełniają ubytki we wnętrzu włosa i domykają łuski. Włosy przestają się łamać, są gładkie i odzyskują połysk już po pierwszej wizycie.",
      chips: ["Efekt po 1. wizycie", "4 preparaty w jednym zabiegu", "Po rozjaśnianiu i prostownicy"],
      looks: [{ img: `${M}/rekonstrukcja/g-1.jpg` }, { img: `${M}/rekonstrukcja/g-2.jpg` }, { img: `${M}/rekonstrukcja/g-3.jpg` }],
      alt: { name: "Rytuał SPA dla włosów", href: `${H}/rytual-spa` } },
    { s: KERATYNA, title: ["Prostowanie", "keratynowe"], price: "od 250 zł",
      lead: "Keratyna wygładza łuski i utrwala się ciepłem prostownicy. Włosy są proste i nie puszą się, a rano układasz je w kilka minut.",
      chips: ["Efekt od razu", "Klasyczne i brazylijskie", "Kilka tygodni gładkości"],
      looks: [{ img: `${M}/prostowanie-keratynowe/ba-1.jpg`, ba: true }, { img: `${M}/prostowanie-keratynowe/g-1.jpg` }, { img: `${M}/prostowanie-keratynowe/g-2.jpg` }],
      alt: { name: "True Keratin, gdy chcesz gładkości bez prostowania", href: `${H}/true-keratin` } },
    { s: STRZYZENIE, title: ["Strzyżenie", "i stylizacja"], price: "od 160 zł",
      lead: "Cięcie dobrane do kształtu twarzy i tego, ile masz czasu rano. Do tego modelowanie na co dzień i fale Hollywood na wielkie okazje.",
      chips: ["Dobór fryzury do twarzy", "Grzywki i cięcia warstwowe", "Fale Hollywood"],
      looks: [{ img: `${M}/strzyzenie-modelowanie/ba-2.jpg`, ba: true }, { img: `${M}/strzyzenie-modelowanie/g-1.jpg` }, { img: `${M}/strzyzenie-modelowanie/g-2.jpg` }] },
    { s: KOLORYZACJA, title: ["Koloryzacja", "włosów"], price: "od 350 zł",
      lead: "Od jednego koloru i krycia siwizny po balejaż, sombre i Air Touch. Kolor dobieramy do Twojej karnacji, a strzyżenie i modelowanie są w cenie.",
      chips: ["Strzyżenie i modelowanie w cenie", "Balejaż, sombre, Air Touch", "Krycie siwizny"],
      looks: [{ img: `${M}/koloryzacja/g-1.jpg` }, { img: `${M}/koloryzacja/g-3.jpg` }, { img: `${M}/koloryzacja/g-4.jpg` }] },
  ] as SalonTop[],
  prices: [
    { title: "Koloryzacja", href: `${H}/koloryzacja`, rows: rowsOf(KOLORYZACJA), flat: KOLORYZACJA.price.extra },
    { title: "Strzyżenie i modelowanie", href: `${H}/strzyzenie-i-modelowanie`, rows: rowsOf(STRZYZENIE), flat: STRZYZENIE.price.extra },
    { title: "Wygładzanie", href: `${H}/prostowanie-keratynowe`, rows: [...rowsOf(KERATYNA), ...rowsOf(TRUE_KERATIN, () => "True Keratin")], flat: KERATYNA.price.extra },
    { title: "Regeneracja", href: `${H}/rekonstrukcja-wlosow`, rows: [...rowsOf(REKONSTRUKCJA), ...rowsOf(SPA), ...rowsOf(SPLIT_ENDER)], flat: [...(SPA.price.extra ?? []).map(([k, v]) => [`Rytuał SPA ${k.toLowerCase()}`, v] as [string, string]), ...(SPLIT_ENDER.price.extra ?? []).map(([k, v]) => [`Split-Ender ${k.toLowerCase()}`, v] as [string, string])] },
    { title: "Flising i trwała", href: `${H}/flising-i-trwala`, rows: rowsOf(TRWALA), flat: TRWALA.price.extra },
    { title: "Przedłużanie", href: `${H}/przedluzanie-wlosow`, rows: [], flat: [["Taśmy, keratyna, nano ringi", "na konsultacji"], ...(PRZEDLUZANIE.price.extra ?? [])] },
    { title: "Panowie", href: `${H}/strefa-dla-mezczyzn`, rows: [], flat: [["Strzyżenie męskie", "od 60 zł"], ["Odsiwianie", "200–250 zł"], ["Koloryzacja, jeden kolor", "250 zł"], ["Trwała ondulacja", "350–400 zł"]] },
  ] as SalonPriceCard[],
  gallery: HAIR.flatMap((s) => s.looks.map((l) => ({ img: l.img, title: l.title, ba: l.ba, tag: TAG[s.slug], svc: NAME(s), href: `${H}/${s.slug}` }))) as SalonLook[],
  team: [
    { name: "Kasia", role: "Fryzjerka, managerka salonu", img: "/media/team/kasia.jpg" },
    { name: "Luda", role: "Fryzjerka", img: "/media/team/luda.jpg" },
    { name: "Nikola", role: "Fryzjerka", img: "/media/team/nikola.jpg" },
    { name: "Agata", role: "Fryzjerka", img: "/media/team/agata.jpg" },
    { name: "Angelika", role: "Fryzjerka", img: "/media/team/angelika.jpg" },
  ],
};
