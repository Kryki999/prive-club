/* Privé — mapa materiałów wideo/zdjęć na stronie głównej (wybór z folderu „materiały”, 19.11.2026).
   Klucz = data-title elementu (rolka, karta 9:16, karta filaru, realizacja) albo data-media sceny.
   loop   = krótka pętla bez dźwięku; poster = pierwsza klatka.
   still  = wybrany kadr (zdjęcie). Karty z „still” pokazują zdjęcie, a pętla rusza dopiero po najechaniu myszką
            (zasada: jeden ruchomy element na ekran — autoplay mają tylko hero, scena, pasek rolek i rolka w panelu).
   full   = pełna wersja z dźwiękiem (lightbox rolek i odtwarzacz realizacji).
   Źródła oryginałów są w komentarzach — docelowo pliki idą na Mux / Cloudflare Stream. */
export type MediaEntry = string | { loop?: string; full?: string; poster?: string; still?: string; loopM?: string; posterM?: string };
export type MediaMap = { scenes: Record<string, MediaEntry>; reels: Record<string, MediaEntry> };

export const MEDIA: MediaMap = {
  scenes: {
    // montaż ujęć 16:9 (14 s): klientka w szlafroku (laser) → fala uderzeniowa → peeling BioRePeel; ujęcia fryzjera wycięte (narracja: zaawansowana kosmetologia)
    // loopM/posterM = lekka pionowa wersja na telefon (540×960, wycięty środek kadru) — telefon nie dekoduje 1600×900, z którego i tak widać pasek
    hero: { loop: "/media/scenes/hero.mp4", poster: "/media/scenes/hero.jpg", loopM: "/media/scenes/hero-m.mp4", posterM: "/media/scenes/hero-m.jpg" },
    // leczenie wypadających włosów / Dr Cyj — 9.mp4 (16:9), spokojne ujęcie gabinetu
    say: { loop: "/media/scenes/say.mp4", poster: "/media/scenes/say.jpg", loopM: "/media/scenes/say-m.mp4", posterM: "/media/scenes/say-m.jpg" },
    // strona działu Laseroterapia: laser wide.mp4 9–19 s (głowica IPL, zbliżenia, specjalistka); telefon: pionowa pętla z rolek
    // dział Leczenie wypadających włosów: materiały/leczenie…/dr cyj…/wideo/9.mp4 1–11 s; telefon: pionowa pętla mezoterapii skóry głowy
    wlosy: { loop: "/media/scenes/wlosy.mp4", poster: "/media/scenes/wlosy.jpg", loopM: "/media/loops/vid-mezoterapia-glowy.mp4", posterM: "/media/stills/vid-mezoterapia-glowy.jpg" },
    // działy (12.2026): Modelowanie — fala-uderzeniowa-gdansk…mp4 9–19 s; Estetyczna — Dermapen 4.0/wideo/dermapen-gdansk.mp4 7–17 s;
    // Pielęgnacyjna i peelingi — gotowe video/peeling chemiczny wide.mp4 3,5–13,5 s; telefon: pionowe pętle z rolek
    // Salon fryzjerski: tryptyk z pętli rolek (strzyżenie · rekonstrukcja · True Keratin); Dla panów: gotowe video2/tylkodlakobiet wide.mp4 8–18 s
    fryzjer: { loop: "/media/scenes/fryzjer.mp4", poster: "/media/scenes/fryzjer.jpg", loopM: "/media/reels/strzyzenie-loop.mp4", posterM: "/media/reels/strzyzenie-loop.jpg" },
    panowie: { loop: "/media/scenes/panowie.mp4", poster: "/media/scenes/panowie.jpg", loopM: "/media/reels/panowie-loop.mp4", posterM: "/media/reels/panowie-loop.jpg" },
    sylwetka: { loop: "/media/scenes/sylwetka.mp4", poster: "/media/scenes/sylwetka.jpg", loopM: "/media/reels/fala-loop.mp4", posterM: "/media/reels/fala-loop.jpg" },
    estetyczna: { loop: "/media/scenes/estetyczna.mp4", poster: "/media/scenes/estetyczna.jpg", loopM: "/media/loops/vid-osocze.mp4", posterM: "/media/stills/vid-osocze.jpg" },
    pielegnacja: { loop: "/media/scenes/pielegnacja.mp4", poster: "/media/scenes/pielegnacja.jpg", loopM: "/media/loops/vid-tradzik.mp4", posterM: "/media/stills/vid-tradzik.jpg" },
    laser: { loop: "/media/scenes/laser.mp4", poster: "/media/scenes/laser.jpg", loopM: "/media/reels/laser-loop.mp4", posterM: "/media/reels/laser-loop.jpg" },
    // film o salonie z lektorem (przycisk ▶ w hero) — gotowe video/Ogolna.mp4, 42 s, pionowy
    film: { full: "/media/reels/konsultacja.mp4", poster: "/media/reels/konsultacja-loop.jpg" },
  },
  reels: {
    // ── pasek rolek pod hero (rolki 9:16 z Instagrama i gotowe filmy) ──
    "Stylizacja włosów":           { loop: "/media/reels/koloryzacja-loop.mp4",   full: "/media/reels/koloryzacja.mp4",   poster: "/media/reels/koloryzacja-loop.jpg" },   // FRYZJER/koloryzacja/IMG_3407.MOV
    "Rekonstrukcja włosów":        { loop: "/media/reels/rekonstrukcja-loop.mp4", full: "/media/reels/rekonstrukcja.mp4", poster: "/media/reels/rekonstrukcja-loop.jpg" }, // FRYZJER/rekonstrukcja/IMG_9285.MOV
    "True Keratin":                { loop: "/media/reels/true-keratin-loop.mp4",  full: "/media/reels/true-keratin.mp4",  poster: "/media/reels/true-keratin-loop.jpg" },  // FRYZJER/true keratin/IMG_1431 (1).MP4
    "Strzyżenie i modelowanie":    { loop: "/media/reels/strzyzenie-loop.mp4",    full: "/media/reels/strzyzenie.mp4",    poster: "/media/reels/strzyzenie-loop.jpg" },    // FRYZJER/strzyżenia_modelowanie/strzyzenie.MOV
    "Trwała ondulacja":            { loop: "/media/reels/trwala-loop.mp4",        full: "/media/reels/trwala.mp4",        poster: "/media/reels/trwala-loop.jpg" },        // FRYZJER/flising_trwała/IMG_8215.MOV
    "Blizny":                      { loop: "/media/reels/blizny-loop.mp4",        full: "/media/reels/blizny.mp4",        poster: "/media/reels/blizny-loop.jpg" },        // gotowe video/blizny.mp4
    "Laser na przebarwienia":      { loop: "/media/reels/laser-loop.mp4",         full: "/media/reels/laser.mp4",         poster: "/media/reels/laser-loop.jpg" },         // gotowe video/laser.mp4
    "Konsultacja i analiza skóry": { loop: "/media/reels/konsultacja-loop.mp4",   full: "/media/reels/konsultacja.mp4",   poster: "/media/reels/konsultacja-loop.jpg" },   // gotowe video/Ogolna.mp4
    "Leczenie wypadających włosów": { full: "/media/reels/mezoterapia-glowy.mp4", poster: "/media/stills/vid-mezoterapia-glowy.jpg" },  // przycisk filmu na stronie działu (bez pętli — inaczej skrypt wstawia w przycisk wideo)
    "Salon fryzjerski":            { full: "/media/reels/strzyzenie.mp4", poster: "/media/reels/strzyzenie-loop.jpg" },   // strona działu (bez pętli)
    "Zabiegi dla panów":           { full: "/media/reels/panowie.mp4", poster: "/media/reels/panowie-loop.jpg" },         // strona działu (bez pętli)
    "Modelowanie sylwetki":        { full: "/media/reels/fala.mp4", poster: "/media/reels/fala-loop.jpg", still: "/media/cards/modelowanie.jpg" }, // strona działu (bez pętli); still: karta zdjecia/4/post/8.jpg
    "Kosmetologia estetyczna":     { full: "/media/reels/osocze-peptydy.mp4", poster: "/media/stills/vid-osocze.jpg" }, // strona działu
    "Kosmetologia pielęgnacyjna":  { full: "/media/reels/tradzik.mp4", poster: "/media/stills/vid-tradzik.jpg" },     // strona działu
    "Laseroterapia":               { full: "/media/reels/laser.mp4", poster: "/media/kategorie/laser/film.jpg" },  // strona działu
    "Depilacja laserowa SHR":      { full: "/media/reels/depilacja.mp4", poster: "/media/zabiegi/depilacja/film.jpg" },  // podstrona zabiegu: film do odpalenia (bez pętli w tle)
    "Usuwanie przebarwień":        { full: "/media/reels/przebarwienia.mp4", poster: "/media/zabiegi/przebarwienia/film.jpg" },  // podstrona zabiegu; LASEROTERAPIA/laser przebarwienia/wideo/…gdansk.2.mp4 (16:9 → kadr 9:16)
    "Trądzik laserem":             { full: "/media/reels/tradzik-rozowaty.mp4", poster: "/media/zabiegi/tradzik/film.jpg" },  // podstrona zabiegu (bez pętli)
    "Fotoodmładzanie":             { full: "/media/reels/laser.mp4", poster: "/media/zabiegi/fotoodmladzanie/film.jpg" },  // podstrona zabiegu (bez pętli)
    "Fala uderzeniowa BTL i Storz": { full: "/media/reels/fala.mp4", poster: "/media/zabiegi/fala/film.jpg" },  // podstrona zabiegu (bez pętli)
    "Cavi Lipo DEX":               { full: "/media/reels/cavi.mp4", poster: "/media/zabiegi/cavi/film.jpg" },  // cavi lipo endermologia/endermologia-gdansk…(1).mp4, kadr 9:16
    "Mezoterapia igłowa":          { full: "/media/reels/mezoterapia.mp4", poster: "/media/zabiegi/mezo/film.jpg" },  // ESTET…/mezoterapia igłowa/wideo/mezoterapia-igłowa-zabieg.mp4, 22–52 s, kadr 9:16
    "Mezoterapia pod oczy":        { full: "/media/reels/okolice-oka.mp4", poster: "/media/zabiegi/oczy/film.jpg" },  // gotowe video2/okolice oka.mp4
    "Dermapen 4.0":                { full: "/media/reels/dermapen.mp4", poster: "/media/zabiegi/dermapen/film.jpg" },  // ESTET…/Dermapen 4.0/wideo/mikro.MP4 (pionowy, z lektorem)
    "Osocze i fibryna":            { full: "/media/reels/osocze-peptydy.mp4", poster: "/media/zabiegi/osocze/film.jpg" },  // gotowe video2/osocze i peptydy.mp4 (pionowy)
    "Stymulatory tkankowe":        { full: "/media/reels/stymulatory.mp4", poster: "/media/zabiegi/stym/film.jpg" },  // ESTET…/stymulatory tkankowe/wideo/stymulatory-zazbieg.mp4, 46–78 s, kadr 9:16
    "RF mikroigłowa":              { full: "/media/reels/rf-mikroiglowa.mp4", poster: "/media/zabiegi/rf/film.jpg" },  // gotowe video2/radiofrekwemcja.mp4, 6–40 s
    "Usuwanie blizn ScarINK":      { full: "/media/reels/blizny.mp4", poster: "/media/zabiegi/scar/film.jpg" },  // gotowe video/blizny.mp4
    "Karboksyterapia twarzy":      { full: "/media/reels/karboksyterapia-twarz.mp4", poster: "/media/zabiegi/karbof/film.jpg" },  // ESTET…/karboksyterapia/wideo/karboksytepia twarz.mp4, kadr 9:16
    "BioRePeel":                   { full: "/media/reels/biorepeel.mp4", poster: "/media/zabiegi/biore/film.jpg" },  // PEELINGI…/BIOREPEEL…/wideo/bio repeel.mp4, 4–34 s, kadr 9:16
    "PRX-T33":                     { full: "/media/reels/prx-t33.mp4", poster: "/media/zabiegi/prx/film.jpg" },  // PEELINGI…/prx-t33/wideo/IMG_5014.MP4 (pionowy)
    "Peeling Jessnera":            { full: "/media/reels/jessner.mp4", poster: "/media/zabiegi/jessner/film.jpg" },  // PEELINGI…/peeling jessnera/wideo/…MOV, kadr 9:16
    "MangoPeel":                   { full: "/media/reels/mangopeel.mp4", poster: "/media/zabiegi/mangop/film.jpg" },  // gotowe video2/peelingi chemiczne.mp4 (DermaQuest), 4–36 s
    "AzelaicPeel":                 { full: "/media/reels/azelaic.mp4", poster: "/media/zabiegi/azel/film.jpg" },
    "Hibiscus Mandelic":           { full: "/media/reels/hibiscus.mp4", poster: "/media/zabiegi/hibi/film.jpg" },
    "PCA Skin":                    { full: "/media/reels/pca-skin.mp4", poster: "/media/zabiegi/pca/film.jpg" },
    "Ferulic Xpress":              { full: "/media/reels/ferulic.mp4", poster: "/media/zabiegi/feru/film.jpg" },
    "Retinol Stem Cell":           { full: "/media/reels/retinol.mp4", poster: "/media/zabiegi/retin/film.jpg" },        // retinol steem cell frax/wideo/video-output-450D105A….MOV
    // kosmetologia pielęgnacyjna i włosy (12.2026) — pełne rolki 540×960 z materiałów działu
    "Oxybrazja":                   { full: "/media/reels/oxybrazja.mp4", poster: "/media/zabiegi/oxy/film.jpg" },          // Oxybrazja/video-output-50B53BC9….MOV
    "Peeling kawitacyjny":         { full: "/media/reels/kawitacyjny.mp4", poster: "/media/zabiegi/kaw/film.jpg" },        // peeling kawitacyjny/17.mp4
    "Masaż Kobido":                { full: "/media/reels/kobido.mp4", poster: "/media/zabiegi/kobido/film.jpg" },          // kobido masaz/Sofia 2.mp4
    "Masaż twarzy":                { full: "/media/reels/masaz-twarzy.mp4", poster: "/media/zabiegi/masaz/film.jpg" },     // peeling kawitacyjny/8.mp4 (masaż)
    "Terapia światłem LED":        { full: "/media/reels/led.mp4", poster: "/media/zabiegi/led/film.jpg" },                // terapia swiatłem led/10.mp4
    "Storz Medical na twarz":      { full: "/media/reels/storz-twarz.mp4", poster: "/media/zabiegi/storzf/film.jpg" },     // NEOLIFT FUSION TERAPY/video-output-C5AA4C26….MOV
    "Dr Cyj Hair Filler":          { full: "/media/reels/dr-cyj.mp4", poster: "/media/zabiegi/cyj/film.jpg" },             // dr cyj…/wideo/9.mp4
    "Endermologia LPG Alliance":   { full: "/media/reels/endermologia.mp4", poster: "/media/zabiegi/lpg/film.jpg" },  // podstrona zabiegu (bez pętli)
    "Zamykanie naczynek":          { full: "/media/reels/laser.mp4", poster: "/media/zabiegi/naczynka/film.jpg" },  // podstrona zabiegu: film do odpalenia (bez pętli w tle)
    "Laser na trądzik różowaty":   { loop: "/media/reels/tradzik-rozowaty-loop.mp4", full: "/media/reels/tradzik-rozowaty.mp4", poster: "/media/reels/tradzik-rozowaty-loop.jpg" }, // LASEROTERAPIA/laser trądzik/wideo/zabieg-na-tradzik-rozowaty-gdansk.mp4 (16:9, kadr 9:16 za akcją)
    "Fala uderzeniowa":            { loop: "/media/reels/fala-loop.mp4",          full: "/media/reels/fala.mp4",          poster: "/media/reels/fala-loop.jpg" },          // MODELOWANIE SYLWETKI/BTL…/PriveMalgorzata.mp4

    // ── pasek rolek (12.2026): nowe filmy z „gotowe video2” i FRYZJER ──
    "Depilacja laserowa":          { loop: "/media/reels/depilacja-loop.mp4",   full: "/media/reels/depilacja.mp4",   poster: "/media/reels/depilacja-loop.jpg", still: "/media/cards/depilacja.jpg" },   // gotowe video2/depilacja.mp4
    "Kosmetologia nie tylko dla kobiet": { loop: "/media/reels/panowie-loop.mp4", full: "/media/reels/panowie.mp4",   poster: "/media/reels/panowie-loop.jpg" },     // gotowe video2/tylkodlakobiet.mp4
    "Rytuał SPA dla włosów":       { loop: "/media/reels/rytual-spa-loop.mp4",  full: "/media/reels/rytual-spa.mp4",  poster: "/media/reels/rytual-spa-loop.jpg" },  // FRYZJER/rytuał spa/IMG_6456.MP4
    "Prostowanie keratynowe":      { full: "/media/reels/keratyna.mp4",     poster: "/media/reels/keratyna.jpg" },     // podstrona: FRYZJER/prostowanie keratynowe/45.mp4 (16:9, środek kadru)
    "Przedłużanie taśmowe":        { full: "/media/reels/przedluzanie.mp4", poster: "/media/reels/przedluzanie.jpg" }, // podstrona: FRYZJER/przedłużanie włósów/IMG_2215.MOV
    "Koloryzacja":                 { loop: "/media/reels/koloryzacja-loop.mp4", full: "/media/reels/koloryzacja.mp4", poster: "/media/reels/koloryzacja-loop.jpg" }, // FRYZJER/koloryzacja/IMG_1235.MOV
    // ── „Zobacz, jak pracujemy” (pod przed/po) ──
    "Osocze i peptydy":            { loop: "/media/loops/vid-osocze.mp4",            full: "/media/reels/osocze-peptydy.mp4",    still: "/media/stills/vid-osocze.jpg", poster: "/media/stills/vid-osocze.jpg" },                       // gotowe video2/osocze i peptydy.mp4
    "Okolice oczu":                { loop: "/media/loops/vid-okolice-oka.mp4",       full: "/media/reels/okolice-oka.mp4",       still: "/media/stills/vid-okolice-oka.jpg", poster: "/media/stills/vid-okolice-oka.jpg" },             // gotowe video2/okolice oka.mp4
    "Mezoterapia skóry głowy":     { loop: "/media/loops/vid-mezoterapia-glowy.mp4", full: "/media/reels/mezoterapia-glowy.mp4", still: "/media/stills/vid-mezoterapia-glowy.jpg", poster: "/media/stills/vid-mezoterapia-glowy.jpg" }, // gotowe video2/mezoterapia iglowa.mp4

    // ── rolki w panelach filarów ──
    "Koloryzacja i stylizacja":    { loop: "/media/loops/wlosy.mp4",          full: "/media/reels/wlosy.mp4",       poster: "/media/loops/wlosy.jpg" },             // FRYZJER/koloryzacja/3.mp4 (16:9, kadr 9:16 prowadzony za akcją)
    "Diagnoza skóry":              { loop: "/media/loops/diagnoza.mp4",       full: "/media/reels/diagnoza.mp4",    poster: "/media/loops/diagnoza.jpg" },          // pętla: ujecia 5/material_11_6, film: LASEROTERAPIA/FOTOODMŁADZANIE/wideo/analizator skóry.MP4
    "Strefa dla mężczyzn":         { loop: "/media/loops/strefa-meska.mp4",   full: "/media/reels/strefa-meska.mp4", poster: "/media/loops/strefa-meska.jpg" },    // FRYZJER/strefa dla męszczyzn/47.mp4 (16:9, kadr 9:16)

    // ── karty kategorii 9:16 w panelach — prawdziwe zdjęcia z materiałów (public/media/cards), same zdjęcia (wideo ma tylko rolka, czwarta karta panelu) ──
    "Laser na naczynka i przebarwienia": { still: "/media/cards/peelingi-laser.jpg" }, // zdjecia/6/post/7.jpg
    "Mikronakłuwanie i peelingi":  { still: "/media/cards/mikroiglowa.jpg" },      // zdjecia/9/stories/6.jpg
    "Stymulatory i osocze":        { still: "/media/cards/stymulatory.jpg" },      // zdjecia/2/post/10.jpg
    "Skóra głowy i wypadanie włosów": { still: "/media/cards/skora-glowy.jpg" },   // leczenie pypadajacych wlosow/na włosy mezoterapia/IMG_0162.jpg
    "Fryzjer":                     { still: "/media/cards/fryzjer.jpg" },          // FRYZJER/strzyżenia_modelowanie/DSCF8521.jpeg
    "Rekonstrukcja i keratyna":    { still: "/media/cards/rekonstrukcja.jpg" },    // FRYZJER/strzyżenia_modelowanie/IMG_7840.JPEG (prawa połowa, „po”)
    "Przedłużanie włosów":         { still: "/media/cards/przedluzanie.jpg" },     // FRYZJER/przedłużanie włósów/6.jpg (prawa połowa, bez znaku wodnego)
    "Kosmetologia":                { still: "/media/cards/kosmetologia.jpg" },     // zdjecia/9/post/13.jpg
    "Peelingi i laser":            { still: "/media/cards/peelingi-laser.jpg" },   // zdjecia/6/post/7.jpg
    "Makijaż permanentny":         { still: "/media/cards/pmu.jpg" },              // tymczasowo z permanentny-anastazja.pl (image_6483441-3.jpg), do podmiany na zdjęcie od Anastazji
    "Karboksyterapia i lipoliza":  { still: "/media/cards/karboksyterapia.jpg" },  // zdjecia/8/stories/15.jpg
    "Depilacja":                   { still: "/media/cards/depilacja.jpg" },        // zdjecia/8/post/12.jpg (do potwierdzenia przez salon, czy to depilacja)
    "Panowie: Kosmetolog dla panów": { still: "/media/cards/panowie-twarz.jpg" },    // zdjecia/10/post/3.jpg
    "Panowie: Ciało i depilacja":  { still: "/media/cards/panowie-cialo.jpg" },    // zdjecia/7/post/6.jpg
    "Panowie: Fryzjer męski":      { still: "/media/cards/panowie-wlosy.jpg" },    // FRYZJER/strefa dla męszczyzn/TRWAŁA ONDULACJA … (1).png

    // ── karty trzech filarów ──
    "Filar: Włosy":                { loop: "/media/loops/filar-wlosy.mp4",     still: "/media/stills/filar-wlosy.jpg" },     // FRYZJER/rekonstrukcja/IMG_9285.MOV
    "Filar: Twarz":                { loop: "/media/loops/filar-twarz.mp4",     still: "/media/stills/filar-twarz.jpg" },     // ujecia 2/material_5_36_5 (LED)
    "Filar: Ciało":                { loop: "/media/loops/filar-cialo.mp4",     still: "/media/stills/filar-cialo.jpg" },     // ujecia 4/material_9_1

    // ── realizacje wideo (filmy z narracją; podgląd = pętla, klik = pełny film z dźwiękiem) ──
    "Blizny i rozstępy":           { loop: "/media/loops/vid-rozstepy.mp4",     full: "/media/reels/rozstepy.mp4",     still: "/media/stills/vid-rozstepy.jpg", poster: "/media/stills/vid-rozstepy.jpg" },     // gotowe video/Blizny i rozstepy.mp4
    "Trądzik i stany zapalne":     { loop: "/media/loops/vid-tradzik.mp4",      full: "/media/reels/tradzik.mp4",      still: "/media/stills/vid-tradzik.jpg", poster: "/media/stills/vid-tradzik.jpg" },      // gotowe video/tradzik stany zapalne.mp4
    "Endermologia LPG":            { loop: "/media/loops/vid-endermologia.mp4", full: "/media/reels/endermologia.mp4", still: "/media/stills/vid-endermologia.jpg", poster: "/media/stills/vid-endermologia.jpg" }, // MODELOWANIE…/PriveJulianaReklame.mp4
  },
};
