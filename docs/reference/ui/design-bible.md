# UI Bible: Privé (salon) + Akademia Privé (szkolenia)

**v0.2.7 z 19.11.2026** (v0.2 tego samego dnia, v0.1 z 06.11.2026). Jeden kit obsługuje **trzy powierzchnie marki**:

- **Privé Beauty & Hair**: strona salonu w Gdańsku (fryzjer, kosmetologia, trychologia).
- **Ekspertka**: sekcja lub podstrona właścicielki, z twarzą i historią.
- **Akademia Privé**: platforma szkoleń online i stacjonarnych.

Źródła prawdy:

| Co | Gdzie |
|---|---|
| Wartości (kolor, typografia, odstępy, ruch) | `lookdev/tokens.css` |
| Komponenty | `lookdev/components.css` (jeden blok na komponent; bloki v0.2 na końcu pliku, sekcja „FLOW”) |
| Zachowania (kursor, latające rolki, sceny scrollowe, akordeon, lightbox, stopka) | `lookdev/kit.js` |
| Wzorzec strony głównej **v0.2.2** | `lookdev/home-v2.html` → `golden/home-v2-desktop.png`, `golden/home-v2-mobile.png` |
| Wzorzec strony głównej v0.1 (archiwum) | `lookdev/home.html` → `golden/home-*.png` |
| Plansza komponentów (v0.1, do odświeżenia) | `lookdev/kit-sheet.html` |
| Inspiracja v0.2 (mechanika i rytm, nie wygląd 1:1) | **ploy.ai**: hero w ramce, pigułkowa nawigacja, zwężone mega-nagłówki, zdanie odsłaniane scrollem, pastelowe panele nachodzące na siebie, karuzela ze strzałkami, „ONE PLATFORM / THREE ENGINES”, akordeon z kropkami w rogach, stopka z dużym wordmarkiem |
| Inspiracja (MOTH) | mothstories.pl: **prosty pasek rolek** pod hero, **„Wybrane realizacje”** (3 duże karty z play → pionowy odtwarzacz z kontrolkami), pływające CTA, kropka-kursor |

Jeśli ten dokument i CSS się różnią, **wygrywa CSS**, a dokument trzeba poprawić.

---

## 0. Co zmieniło się w v0.2

| Było (v0.1) | Jest (v0.2) |
|---|---|
| Nagłówki Archivo 800, **rozszerzone** (stretch 112%) | Archivo **900, zwężone** (stretch 66%), interlinia 0.86. Ta sama rodzina, inna oś szerokości |
| Przyciski i nawigacja wersalikami, rozstrzelone | **Zwykłe zdania**, Archivo 600 (`--t-ui`). Wersaliki zostają w kickerach, tagach, caption |
| Hero na pełny ekran, nagłówek wyrównany do lewej | **Hero w ramce**: zaokrąglony panel (`--r-xl`) z odstępem `--frame`, nagłówek wyśrodkowany, wjeżdża liniami |
| Pasek nawigacji przez całą szerokość | **Pływające pigułki**: logo + linki w jednej, akcje w drugiej; tło pigułki pojawia się po zjechaniu |
| Białe sekcje na zmianę z `--bg-2` | **Płótno `--bg-2`**, na nim białe karty i **pastelowe panele** (`--tint-nude/rose/lilac`) |
| Pasek rolek jako sekcja „Rolki” (marquee CSS) | **Latające rolki** zaraz pod hero: ciągły ruch, fala + przechył, scroll przyspiesza, hover zwalnia, przeciąganie |
| Zwykłe wejście sekcji (`.reveal`) | Dodatkowo **sceny sterowane scrollem**: zdanie, stack paneli, trzy światy, akordeon |
| Stopka z wordmarkiem | Wordmark „PRIVÉ *club*” z literami, które **wskakują sprężyście** |

## 0.1 Poprawki v0.2.1 (feedback 19.11)

- **Pasek rolek pod hero jest prosty**, jak w MOTH: duże kafle 9:16, równy ruch w lewo, hover zatrzymuje, przeciąganie, klik otwiera odtwarzacz. Bez fali i przechyłu. Tytuł rolki pokazuje się dopiero na hover.
- **„Każda wizyta zaczyna się od *rozmowy*”** stoi na **kinowym wideo** z salonu. Kadr rozszerza się z zaokrąglonej ramki do pełnego ekranu, słowa zapalają się na biało. Bez latających rolek.
- **„Jedna marka, trzy *światy*”**: nagłówek u góry, pod nim **trzy karty wlatują od dołu pod kątem** i układają się w lekki wachlarz (±2°). Nic nie zasłania napisów. Karty zastąpiły dolny blok z trzema kolumnami (był duplikat).
- **Nowa sekcja Opinie** (mechanika „An employee that never sleeps” z ploy): przyklejona scena, nagłówek dzielony („Mówią o nas” u góry z lewej, „nasze *klientki*” wjeżdża na końcu u dołu z prawej), w środku okno z kartami opinii: górna gaśnie i rozmywa się, od dołu wjeżdża następna.
- **Efekty rozdzielone na dwie sekcje:** „Przed i *po*” (jeden rząd suwaków) i „Zabiegi w *kadrze*” (realizacje wideo jak w MOTH).

## 0.3 Narracja i architektura oferty (19.11, wieczór)

**To jest strona salonu.** Ma przyciągać klientki do salonu, bo salon jest głównym biznesem. Wszystko inne to dodatki, które budują autorytet albo odsyłają dalej:

| Rola | Co | Gdzie na stronie |
|---|---|---|
| **Główna** | Oferta salonu w **trzech filarach: Włosy · Twarz · Ciało** | sekcja „Włosy, twarz i *ciało*” (wyśrodkowany nagłówek + 3 karty filarów 9:16) → trzy najeżdżające panele, w każdym 3 karty kategorii 9:16 + rolka |
| Dodatek | **Zabiegi dla panów** (twarz, ciało, włosy) | czwarty panel w stosie, **bez numeru**, ciemny (`.panel--dark.tone-dark`); ten sam układ: 3 karty + rolka |
| Autorytet | **Ekspertka** (twarz marki) | ciemny panel |
| Autorytet | **Akademia Privé**: „Uczymy też *innych*”. Tylko zajawka, pełna oferta na osobnej stronie | akordeon Online / Stacjonarnie / Masterclass + przycisk „Strona Akademii ↗” |
| Odesłanie | **Hair Clinic Privé** (klinika partnerska): wypadanie włosów i przeszczep FUE | szeroka karta-zajawka z linkiem do hairclinicprive.pl |

**Filary i kategorie** (zabiegi z podstron prive-club.pl):

Każdy filar ma **dokładnie 3 karty** (+ rolka z boku), więc pokrewne kategorie ze strony są złączone:

| Filar | 3 karty | Co obejmują (podstrony prive-club.pl) |
|---|---|---|
| **Włosy** | Fryzjer · Rekonstrukcja i keratyna · Przedłużanie włosów | strzyżenie, koloryzacja, polerowanie końcówek, trwała; rekonstrukcja, rytuał SPA, True Keratin |
| **Twarz** | Kosmetologia · Peelingi i laser · Makijaż permanentny | kosmetologia pielęgnacyjna (oczyszczanie, Geneo, Kobido, oprawa oka) i estetyczna (mezoterapia, stymulatory, PRP/I-PRF, RF mikroigłowa, ScarINK); PCA Skin, DermaQuest, PRX-T33 + laser (przebarwienia, naczynka, trądzik, fotoodmładzanie); brwi i usta (Anastasia PMU) |
| **Ciało** | Modelowanie sylwetki · Karboksyterapia i lipoliza · Depilacja | Endermologia LPG Alliance, Cavi Lipo DEX, fala uderzeniowa BTL X-Wave i Storz Medical; cellulit i tkanka tłuszczowa; laserowa i woskiem |

Dlaczego tak: klientka myśli o tym, **czego dotyczy problem** (włosy, twarz, ciało), a nie o tym, jak branża nazywa dział. Laser trafia do Twarzy, bo większość laserowych zabiegów salonu dotyczy skóry twarzy; depilacja laserowa siedzi w Ciele. „Zabiegi dla panów” to nie numerowany filar, tylko dodatek na końcu stosu (karty Twarz / Ciało / Włosy), bo zawiera zabiegi ze wszystkich trzech. Leczenie wypadania włosów idzie do zajawki Hair Clinic, bo pełną ścieżkę (aż po przeszczep) prowadzi klinika.

## 0.2 Zasada ruchu (19.11, wieczór): **nic nie przypina strony**

Żadna sekcja nie zatrzymuje scrolla (bez „scroll-jackingu”, bez przyklejonych scen na 200–300vh). Animacje dzieją się **w tle**:
- **w trakcie zwykłego przewijania** (kadr „Każda wizyta…” rozszerza się, słowa się zapalają, panele usług lekko rosną, hero się przybliża),
- **same, po wejściu sekcji w kadr** (słowa i karty „trzech światów” wlatują raz),
- **w pętli czasowej** (opinie przewijają się co ~2,8 s, gdy sekcja jest widoczna; hover zatrzymuje).

**Dozwolone przyklejanie** (strona dalej płynnie się przewija, nic nie stoi w miejscu):
- **stos paneli oferty**: każdy panel przykleja się pod nawigacją, następny najeżdża na niego, a poprzedni lekko się cofa. Bez dodatkowej wysokości sekcji;
- lewa kolumna Akademii.

Zakazane: sekcja z „pustą” wysokością (track 200–300vh), w której przewija się tylko animacja, a treść stoi.

## 1. DNA

1. **Wideo gra pierwsze.** Rolki 9:16 i materiały kinowe są bohaterem. Pasek rolek stoi zaraz pod hero, w miejscu, gdzie ploy ma logotypy klientów. Kinowe ujęcia salonu są tłem scen (hero, „Każda wizyta…”), a filmy z narracją idą do realizacji.
2. **Płótno + ramka.** Strona leży na pudrowym `--bg-2`. Hero, panele usług, panel ekspertki i stopka to zaokrąglone płyty (`--r-xl`) odsunięte od krawędzi o `--frame`.
3. **Śliwka akcji, pastele scen.** Jedyny mocny kolor to `--accent #751F5E`: akcja, aktywny stan, jedno słowo w nagłówku. Pastele (`--tint-*`) są tłem całych paneli albo aktywnej karty, nigdy przyciskiem ani tekstem.
4. **Róż to iskra, nie kolor.** `--spark #E5007E` tylko punktowo: kropka „na żywo”, kursor, znacznik `.todo`.
5. **Mega-wersaliki + jedno słowo kursywą.** Nagłówek w Archivo 900, zwężony (66%), wersalikami. Dokładnie jedno słowo `<em>` w Instrument Serif italic, małymi literami. Nigdy dwa.
6. **UI mówi zdaniami.** Przyciski i linki nawigacji piszemy normalnie („Umów wizytę”), nie wersalikami. Kontrast do mega-nagłówków robi robotę.
7. **Jeden `btn-primary` na sekcję.** Na pastelowym panelu używamy `btn-dark`. Wyjątek: globalny FAB „Umów wizytę” i przycisk w nawigacji.
8. **Szkło tylko na obrazie.** `btn-glass`, `tag--glass`, `play` kładziemy wyłącznie na zdjęcie lub wideo.
9. **Ruch ma sens i nie blokuje.** Każda animacja coś pokazuje (odsłania zdanie, rozkłada trzy marki, otwiera kurs) i nigdy nie zatrzymuje przewijania. Bez ruchu dla ozdoby. Przy `prefers-reduced-motion` wszystko stoi w stanie końcowym.
10. **Mobile równorzędny.** Na 390 px siatki zamieniają się w karuzele ze snapem, panele przestają się przyklejać, CTA w hero rozciągają się na pełną szerokość, a na dole pojawia się `MobileCTA`.

## 2. Kolor

| Token | Jasny | `.tone-dark` | Do czego |
|---|---|---|---|
| `--bg` / `--bg-2` | #FFFFFF / **#F6F2F4** | #120C10 / #1A1218 | `--bg-2` = płótno strony v0.2, `--bg` = karty |
| `--ink` / `-2` / `-3` | #1B1219 / #5F5059 / #8E7F88 | #FBF5F9 / #C3B3BE / #8A7A85 | tekst, opisy, meta |
| `--accent` | **#751F5E** | #B9579F | primary, aktywny stan |
| `--accent-text` | #751F5E | #E2A5D1 | słowo kursywą, kicker |
| `--spark` | #E5007E | (ten sam) | tylko kropka live, kursor, `.todo` |
| `--tint-nude` | **#F1E6DC** | | panel „Fryzjerstwo”, pigułka Salon, akordeon „Stacjonarnie” |
| `--tint-rose` | **#F5DBE9** | | panel „Kosmetologia”, pigułka Ekspertka, akordeon „Online” |
| `--tint-lilac` | **#E6DCF1** | | panel „Trychologia”, pigułka Akademia, akordeon „Masterclass” |
| `--tint-ink` | #1B1219 | | `btn-dark`, strzałki karuzeli, ikony kroków, FAB |

Proporcje na stronie: ok. **50% płótno i biel**, **25% pastele** (panele, opinie), 20% śliwkowa czerń i wideo (hero, scena „Każda wizyta…”, ekspertka, stopka), **5% fiolet**.

> Do potwierdzenia: fiolet `#751F5E` i róż `#E5007E` pochodzą z projektu *hairclinicprive*. Pastele są wyprowadzone z tej rodziny. Jeśli marka ma inną księgę znaku, zmieniamy tylko `tokens.css`.

## 3. Typografia

- **Archivo** (zmienna, osie wagi 100–900 i szerokości 62–125%) to jedna rodzina na wszystko:
  - mega / display / h1 / h2: **900, stretch 66%**, wersaliki (`--t-mega`, `--t-display`, `--t-h1`, `--t-h2`),
  - h3 i tytuły kart: 800–900, stretch 74% (`--stretch-h3`),
  - przyciski i nawigacja: **600, stretch 100%, zdania** (`--t-ui`),
  - kicker, caption, tagi: 500–600, stretch 82%, wersaliki, rozstrzelone,
  - treść: 400, stretch 100%.
- **Instrument Serif italic** wyłącznie do jednego słowa w nagłówku, cytatu opinii i wordmarku „Privé”.
- Fonty leżą lokalnie w `lookdev/fonts/` (OFL), działają z `file://`.

## 4. Komponenty

### 4a. Nowe w v0.2 (sekcja „FLOW” w `components.css`)

| Komponent | Klasa | Zachowanie (`kit.js`) |
|---|---|---|
| Nawigacja pływająca | `.nv`, `.nv__pill`, `.nv__btn`, `.nv-sheet` | pigułka dostaje tło i blur po 12 px scrolla; poniżej 1100 px burger + arkusz z dużymi wersalikami |
| Hero w ramce | `.hx`, `.hx__frame`, `.ln` | linie nagłówka wjeżdżają po wczytaniu fontów; przy scrollu tło lekko się przybliża, treść odjeżdża i gaśnie; przycisk pauzy |
| Ogłoszenie | `.note` | biała karta w lewym dolnym rogu hero, z miniaturą 9:16 i X. Tylko prawdziwe nowości (`kicker--live`) |
| Pasek rolek | `.rail`, `.rail__view`, `.rail__item`, `.reel--clean` | prosty rząd dużych kafli 9:16, **ok. 5 rolek na ekranie** (szerokość = (ekran − 4 odstępy) / 4,7, piąta lekko ucięta; maks. 44svh, żeby rolka nie była wyższa niż ~78% ekranu); 3,5 na tablecie, 2,2 na telefonie; odstęp 12 px. **Stała prędkość** 42 px/s (28 na mobile), scroll jej nie zmienia. Hover zatrzymuje (żeby kliknąć), można przeciągać bez bezwładności, klik otwiera Lightbox z nawigacją po rolkach. Tytuł i play pokazują się na hover |
| Zdanie na kinowym wideo | `.say`, `.say__film`, `.wd` | zwykła sekcja na wysokość ekranu (bez przypinania). Tło `[data-media="say"]` to kinowa pętla z salonu. Gdy sekcja wjeżdża, kadr rozszerza się z ramki do pełnego ekranu (`--k` 1→0), a słowa zapalają się na biało w rytmie przewijania |
| Kroki | `.steps`, `.step` | biała karta z 3 kolumnami (ikona w ciemnym kwadracie) |
| Panel sekcji | `.panel`, `.panel--nude/rose/lilac/dark` | pastelowa płyta w ramce (`overflow: clip`). W `.stack` panel przykleja się **dopiero, gdy cały jest na ekranie** (`--st` z JS = min(nawigacja, wysokość ekranu − wysokość panelu)), więc następny panel nigdy nie zakrywa niewidzianych kart; pod kartami jest oddech 8vh. Poprzedni cofa się (skala −6%, jasność −8%). Układ: nagłówek (h2) + rząd 4 równych kart 9:16: 3 × `.vcard` + rolka `.panel__reel` |
| Karta kategorii 9:16 | `.vcard` | ten sam kształt co rolka: wideo/zdjęcie w tle (`data-title` → `PRIVE_MEDIA.reels`), szklany tag filaru, na dole wielki tytuł, 3 linie zabiegów, „Zarezerwuj w Booksy ↗”. Hover: kadr rusza i się przybliża |
| Karta zabiegu | `.tcard` | biała karta na panelu: marka, tag filaru, wielki zwężony tytuł kategorii, lista zabiegów, „Zarezerwuj w Booksy ↗” |
| Opinie (feed) | `.ops`, `.ops__win`, `.ops__feed`, `.op`, `.op--sum` | pastelowy panel, układ w siatce (bez nakładania): „Co mówią o nas” u góry z lewej, okno w środku, „nasze *klientki*” u dołu z prawej. Okno zawsze pokazuje **3 karty** (stała wysokość karty `--oh`, tekst ucinany do 2 linii) i przewija się samo co ~2,8 s, gdy sekcja jest widoczna: karta wychodząca górą gaśnie i rozmywa się (8 px), następna wjeżdża od dołu; pętla bez szwu (klony), hover zatrzymuje. Druga część nagłówka wjeżdża raz po wejściu sekcji. Karta zbiorcza (ciemna) = średnia i liczba ocen z Booksy |
| Przed / po w rzędzie | `.bas`, `.bai` | 3 suwaki `.ba` w jednym rzędzie z podpisem (zabieg · kategoria); mobile = karuzela |
| Realizacje wideo | `.vids`, `.vid`, `.vm` | 3 duże karty 2:3: tag, tytuł, opis, okrągły play; na hover kadr rusza i lekko się przybliża, a koło „Odtwórz” podąża za kursorem. Klik otwiera `.vm`: pionowy film z kontrolkami i dźwiękiem, podpis pod spodem, Esc/tło zamyka |
| Karuzela ze strzałkami | `.car`, `.arrows`, `.arrow` | (w zapasie, nieużyta na home-v2) wylewa się za prawą krawędź; strzałki przewijają o kartę |
| Trzy filary | `.worlds`, `.worlds__head`, `.w`, `.wcards`, `.wcard` | wejście do oferty. Wyśrodkowany nagłówek: kicker „Oferta salonu”, display „Włosy, twarz i *ciało*” (części wjeżdżają z boków), lead. Pod nim 3 karty **9:16** (maks. 340 px) z wideo w tle: wielka nazwa u góry, opis, szklane chipy kategorii, „Zobacz zabiegi →” (kotwica do panelu). Wlatują pod kątem ±14° ze sprężynką i lądują w wachlarzu ±2,5°. Mobile: karuzela |
| Kafel kategorii | `.tiles`, `.tile` | (w zapasie, np. na podstronę oferty) jak siatka usług na obecnej stronie: zdjęcie 4:3 z przyciemnieniem i nazwą na środku, pod spodem 3–4 przykładowe zabiegi i „Zarezerwuj ↗”. Na hover kadr rusza i się przybliża. Siatka auto-fit (min 190 px), na telefonie 2 kolumny |
| Pasek „dla panów” | `.men` | biała karta: nagłówek z jednym `<em>`, lista Twarz/Ciało/Włosy, ghost-przycisk |
| Zajawka kliniki | `.clinic` | szeroka biała karta: kadr (szary, na hover kolor) + kicker, nazwa, opis, link zewnętrzny |
| Karta na ciemnym panelu | `.ecard`, `.ecard--accent` | 4 kafle pod sekcją ekspertki, ostatni fioletowy z kołem-strzałką |
| Akordeon akademii | `.acad`, `.acc`, `.acc__i` | lewa kolumna przyklejona; karta, która minęła 55% ekranu, otwiera się i dostaje pastel. Kropki w rogach. Klik działa zawsze |
| Rezerwacja-pigułka | `.book`, `.pill` | select usługi + telefon + primary w jednej pigułce; poniżej pigułki Booksy / telefon / Instagram |
| Stopka v0.2 | `.ft`, `.ft__big`, `.ch` | ciemna płyta z zaokrąglonym górnym brzegiem; litery wordmarku wskakują sprężyście, na hover się kołyszą |
| Przycisk ciemny | `.btn-dark` | primary na pastelowym panelu |

### 4b. Bez zmian z v0.1 (dostały tylko nową typografię)

ReelCard `.reel`, FilmCard `.film`, WorkCard `.work`, Przed/po `.ba`, ServiceCard `.svc`, PersonCard `.person`, CourseCard `.course`, Cennik `.pricelist`, Opinia `.quote`, Liczby `.stats`, Rezerwacja `.field/.slots`, FAQ `.faq`, Lightbox `.lightbox` (v0.2 opakowuje go w nakładkę `.lb`), FAB `.fab` (na v2: ciemna pigułka z fioletową obwódką), MobileCTA, Kursor `.cursor-dot` (v0.2: delegacja, działa też na klonach rolek).

## 5. Wideo: zasady

- **Formaty:** rolki 9:16 (`--ar-reel`), film 16:9, zwiastun 2.39:1, karty 3:4 i 4:5. Karta wideo w panelu usług wypełnia wysokość rzędu (bez stałych proporcji), na mobile wraca do 9:16.
- **Podmiana placeholderów:** na górze `kit.js` jest `window.PRIVE_MEDIA = { scenes: { hero, say }, reels: { "Tytuł": "ścieżka.mp4" } }`. `scenes` = tła z `[data-media="…"]`, `reels` = rolki i karty realizacji po `data-title`. Wpisana ścieżka = wideo wchodzi pod nakładki; pusta albo błędna = zostaje placeholder.
- **Materiały od klientki (19.11):** wybór z folderu `materiały/` jest w `lookdev/media.js` (z komentarzem przy każdym pliku, skąd pochodzi), a gotowe pliki web w `lookdev/media/` (~33 MB): `scenes/` (hero, scena „Każda wizyta…”, zdjęcie kliniki), `reels/` (pętle 7 s bez dźwięku + pełne rolki 540×960 z dźwiękiem), `loops/` (pętle 4–7 s do kart 9:16), `ba/` (przed/po rozcięte z kolaży 900×800). Pętle: H.264 720×1280, CRF 29, bez audio, `faststart`, poster z 1. klatki.
- **Co jest w folderze:** `ujecia/` = profesjonalna sesja kosmetologii i ciała, pionowo, klipy 3–10 s (idealne pętle do kart); `gotowe video/` = 5 pionowych reklam (~40 s, z dźwiękiem) + 4 wersje 16:9; foldery usług = rolki z Instagrama (włosy, z logo PRIVÉ), filmy 16:9 z zabiegów i zdjęcia przed/po; `zdjecia/` = posty i stories z IG. Brak: makijaż permanentny (Anastasia PMU), zdjęcia właścicielki opisane z imienia.
- **Gdzie jaki materiał:** kinowe pętle bez dźwięku → hero i scena „Każda wizyta…”; rolki z Instagrama → pasek pod hero i karty w panelach usług; filmy z narratorem o usługach → realizacje wideo (odtwarzacz z dźwiękiem); portret i „o mnie” → ekspertka.
- **Jeden ruchomy element na ekran.** Autoplay (bez dźwięku, w pętli, tylko gdy widoczne) mają wyłącznie: hero, scena „Każda wizyta…”, pasek rolek i rolka w każdym panelu. Karty filarów, karty kategorii 9:16 i realizacje pokazują **wybrany kadr** (`still`, ręcznie wybrana klatka albo zdjęcie), a pętla rusza dopiero po najechaniu myszką (`.media--hover`, `preload="none"`, ładuje się przy pierwszym najechaniu). Na dotyku zostaje samo zdjęcie. Dźwięk tylko w Lightboxie i odtwarzaczu realizacji.
- **`prefers-reduced-motion`:** poster zamiast wideo, pasek rolek do przewijania ręcznego, sceny scrollowe w stanie końcowym, bez wjazdów.
- **`?render=1`:** wszystko stoi, sceny rozwinięte statycznie, do zrzutów `golden/`.
- **Hosting:** Mux albo Cloudflare Stream (HLS). W repo nie trzymamy MP4 > 5 MB.
- **Liczby wyświetleń** tylko z API Instagrama, inaczej wcale.

## 6. Treść

- Język: PL, do klientki na „Ty”. Nagłówek ≤ 6 słów, jedno `<em>`.
- **Ton premium:** spokojnie, elegancko, konkretnie. Bez haseł reklamowych i gier słownych. Nagłówek mówi, co jest w sekcji.
- **Oferta = prawdziwe kategorie z prive-club.pl**, ułożone w trzy filary (patrz §0.3). **Salon nie robi paznokci** (v0.1 je miał, usunięte). Makijaż permanentny prowadzi siostrzana marka **Anastasia PMU** (permanentny-anastazja.pl, z własnymi szkoleniami).
- Dane kontaktowe z prive-club.pl: ul. Rajska 1/5F.G, 80-850 Gdańsk; pon.–pt. 8–20, sob. 8–16; +48 506 815 708; book@prive-club.pl; Booksy; Instagram @prive_beauty_hair_official.
- CTA mówi, co się stanie: „Umów wizytę”, „Zobacz efekty”, „Zarezerwuj w Booksy”, „Zobacz szkolenia”.
- Ceny, liczby, imię właścicielki, liczba kursantek: `.todo`, dopóki salon nie potwierdzi. Karty zabiegów nie mają cen (link do Booksy), dopóki nie dostaniemy cennika.
- **Nie zmyślamy** opinii, nazwisk ani wyników. Opinie na home-v2 pochodzą z profilu Booksy (odczyt 19.11.2026: średnia 4,9 z 2 170 ocen; trzy treści). Daty i pełne treści trzeba uzupełnić z Booksy; puste miejsca w feedzie są oznaczone `.todo` i `.op--todo`.

## 7. Gate: odrzuć, jeśli

- [ ] więcej niż jedno `<em>` w nagłówku albo `<em>` w tytule karty
- [ ] nagłówek sekcji nie jest zwężony (stretch inny niż `--stretch-display`)
- [ ] przycisk albo link nawigacji wersalikami
- [ ] róż `#E5007E` jako tło, przycisk albo duża powierzchnia
- [ ] pastel `--tint-*` jako przycisk, tekst albo tło pojedynczego elementu UI (poza aktywną kartą akordeonu i pigułką marki)
- [ ] `btn-primary` na pastelowym panelu (użyj `btn-dark`)
- [ ] dwie ciemne sceny pod rząd albo więcej niż 5 na stronie (v2.5: hero, „Każda wizyta…”, panel „dla panów”, ekspertka, stopka)
- [ ] element ruchomy zasłania nagłówek albo tekst sceny
- [ ] szkło (`glass`) na płótnie lub panelu
- [ ] dwa `btn-primary` w jednej sekcji (FAB i nawigacja się nie liczą)
- [ ] wideo z dźwiękiem albo autoplay poza ekranem
- [ ] sekcja, która zatrzymuje przewijanie (track 200–300vh + przyklejona scena). Stos paneli oferty jest OK
- [ ] animacja bez stanu końcowego dla reduced-motion i `?render=1`
- [ ] na 390 px coś wystaje poza ekran albo siatka się nie zamienia w karuzelę
- [ ] liczba albo cena bez potwierdzenia, bez `.todo`
- [ ] opinia bez źródła
- [ ] nowy kolor, promień, cień albo font spoza `tokens.css`

## 8. Otwarte decyzje

1. **Nazwa i logo:** strona i Booksy mówią „Prive Beauty & Hair”, kit v0.1 mówił „Privé Club”. v0.2 używa „Privé Beauty & Hair” w nawigacji i „PRIVÉ *club*” w stopce. Trzeba wybrać jedną i podmienić na plik logo.
2. Dokładne kolory marki: potwierdzić `#751F5E` / `#E5007E` i pastele.
3. Imię i nazwisko właścicielki, liczby (lata, kursantki, ocena w Booksy/Google).
4. Akademia: osobna domena czy `/akademia`? Logowanie i płatności (Stripe/Przelewy24) wpłyną na komponenty konta.
5. Materiały wideo (klientka przekazuje kilka GB): wybór kinowych pętli do hero i sceny „Każda wizyta…”, ok. 10–12 rolek 9:16 do paska, po jednej na panel usługi, 3 filmy z narracją do realizacji. Kompresja do web (H.264/HEVC, ≤ 5 MB na pętlę, docelowo Mux).
6. Cennik: czy pokazujemy ceny „od” na kartach zabiegów, czy zostajemy przy linkach do Booksy.
7. Plansza `kit-sheet.html` pokazuje jeszcze komponenty v0.1; do odświeżenia o bloki FLOW.

## v0.2.8 · 21.11.2026 — mapa problemów na głównej, konfigurator, karuzele
- **Mapa problemów** (sekcja `#mapa`, między panelami oferty a opiniami): sylwetka modelki/modela (zdjęcia AI z ChatGPT, wycięte, `media/bodymap/*.webp`) → strefa → problem (wszystkie zabiegi od razu, akordeon) → karta zabiegu w tym samym panelu. Telefon: arkusz od dołu o stałej wysokości 70%, „Cofnij” w lewym górnym rogu, kolumna stref po lewej, Kobieta/Mężczyzna po prawej. Dane: `bodymap-data.js` (zgodne z prive-club.pl, sprawdzone 21.11.2026), opisy robocze: `bodymap-info.js`. Kod: `mapa.js` (montowalny — wiele instancji), style: `mapa-comp.css` (generowane, zakres `.mpw`). Strona testowa z kalibracją punktów: `mapa.html`.
- **Konfigurator zabiegów (modal)**: dolny pasek na telefonie = zadzwoń (fioletowe koło, biała ikona) + „Konfigurator zabiegów”, który wysuwa od dołu tę samą mapę (`[data-mpm]`, zamykanie: ✕, tło, Esc, przeciągnięcie paska w dół).
- **Kropki pod karuzelami** (`.cdots`, kit.js 16b): `.wcards`, `.panel__grid`, `.bas`, `.vids` — widoczne tylko, gdy rząd się przewija; klik przewija do karty.
- **„Każda wizyta zaczyna się od rozmowy”**: słowa zapalają się względem pozycji samego napisu (start ~88% wysokości ekranu, komplet ~52%) — jednakowo na każdej rozdzielczości. Blok „Konsultacja · Zabieg · Pielęgnacja” usunięty; zdanie pomocnicze przeniesione na film pod nagłówek.
- **Hair Clinic Privé**: zajawka usunięta z głównej (zostaje link w stopce), do ponownego umieszczenia w innej formie.
