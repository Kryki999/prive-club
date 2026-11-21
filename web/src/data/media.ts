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
    // montaż 4 ujęć 16:9: strefa męska (fryzjer) → klientka w szlafroku (laser) → fala uderzeniowa → peeling BioRePeel
    // loopM/posterM = lekka pionowa wersja na telefon (540×960, wycięty środek kadru) — telefon nie dekoduje 1600×900, z którego i tak widać pasek
    hero: { loop: "/media/scenes/hero.mp4", poster: "/media/scenes/hero.jpg", loopM: "/media/scenes/hero-m.mp4", posterM: "/media/scenes/hero-m.jpg" },
    // leczenie wypadających włosów / Dr Cyj — 9.mp4 (16:9), spokojne ujęcie gabinetu
    say: { loop: "/media/scenes/say.mp4", poster: "/media/scenes/say.jpg", loopM: "/media/scenes/say-m.mp4", posterM: "/media/scenes/say-m.jpg" },
    // film o salonie z lektorem (przycisk ▶ w hero) — gotowe video/Ogolna.mp4, 42 s, pionowy
    film: { full: "/media/reels/konsultacja.mp4", poster: "/media/reels/konsultacja-loop.jpg" },
  },
  reels: {
    // ── pasek rolek pod hero (rolki 9:16 z Instagrama i gotowe filmy) ──
    "Koloryzacja":                 { loop: "/media/reels/koloryzacja-loop.mp4",   full: "/media/reels/koloryzacja.mp4",   poster: "/media/reels/koloryzacja-loop.jpg" },   // FRYZJER/koloryzacja/IMG_3407.MOV
    "Rekonstrukcja włosów":        { loop: "/media/reels/rekonstrukcja-loop.mp4", full: "/media/reels/rekonstrukcja.mp4", poster: "/media/reels/rekonstrukcja-loop.jpg" }, // FRYZJER/rekonstrukcja/IMG_9285.MOV
    "True Keratin":                { loop: "/media/reels/true-keratin-loop.mp4",  full: "/media/reels/true-keratin.mp4",  poster: "/media/reels/true-keratin-loop.jpg" },  // FRYZJER/true keratin/IMG_9381 (1).MOV
    "Strzyżenie i modelowanie":    { loop: "/media/reels/strzyzenie-loop.mp4",    full: "/media/reels/strzyzenie.mp4",    poster: "/media/reels/strzyzenie-loop.jpg" },    // FRYZJER/strzyżenia_modelowanie/copy_3EA8….mov
    "Trwała ondulacja":            { loop: "/media/reels/trwala-loop.mp4",        full: "/media/reels/trwala.mp4",        poster: "/media/reels/trwala-loop.jpg" },        // FRYZJER/flising_trwała/IMG_8215.MOV
    "Blizny":                      { loop: "/media/reels/blizny-loop.mp4",        full: "/media/reels/blizny.mp4",        poster: "/media/reels/blizny-loop.jpg" },        // gotowe video/blizny.mp4
    "Laser na przebarwienia":      { loop: "/media/reels/laser-loop.mp4",         full: "/media/reels/laser.mp4",         poster: "/media/reels/laser-loop.jpg" },         // gotowe video/laser.mp4
    "Konsultacja i analiza skóry": { loop: "/media/reels/konsultacja-loop.mp4",   full: "/media/reels/konsultacja.mp4",   poster: "/media/reels/konsultacja-loop.jpg" },   // gotowe video/Ogolna.mp4
    "Fala uderzeniowa":            { loop: "/media/reels/fala-loop.mp4",          full: "/media/reels/fala.mp4",          poster: "/media/reels/fala-loop.jpg" },          // MODELOWANIE SYLWETKI/BTL…/PriveMalgorzata.mp4

    // ── rolki w panelach filarów ──
    "Diagnoza skóry":              { loop: "/media/loops/diagnoza.mp4",       full: "/media/reels/konsultacja.mp4", poster: "/media/loops/diagnoza.jpg" },          // ujecia 5/material_11_6
    "Strefa dla mężczyzn":         { loop: "/media/loops/strefa-meska.mp4",   full: "/media/reels/strefa-meska.mp4", poster: "/media/loops/strefa-meska.jpg" },    // FRYZJER/strefa dla męszczyzn/47.mp4 (16:9, kadr 9:16)

    // ── karty kategorii 9:16 w panelach — same zdjęcia (wideo ma tylko rolka, czwarta karta panelu) ──
    "Fryzjer":                     { still: "/media/stills/fryzjer.jpg" },
    "Rekonstrukcja i keratyna":    { still: "/media/stills/keratyna.jpg" },
    "Przedłużanie włosów":         { still: "/media/stills/przedluzanie.jpg" },    // tape one przedłużanie .mp4 (16:9, kadr 9:16)
    "Kosmetologia":                { still: "/media/stills/kosmetologia.jpg" },    // ujecia 1/material_5_31
    "Peelingi i laser":            { still: "/media/stills/peelingi-laser.jpg" },  // ujecia 6/material_11_11
    // "Makijaż permanentny": brak materiału w folderze — do pozyskania od Anastasia PMU
    "Modelowanie sylwetki":        { still: "/media/stills/modelowanie.jpg" },     // ujecia 4/material_9_7
    "Karboksyterapia i lipoliza":  { still: "/media/stills/karboksyterapia.jpg" }, // ujecia 8/material_13_2 (Julie)
    "Depilacja":                   { still: "/media/stills/depilacja.jpg" },       // ujecia 7/material_13_5
    "Panowie: Twarz":              { still: "/media/stills/panowie-twarz.jpg" },   // ujecia 10/material_16_2
    "Panowie: Ciało":              { still: "/media/stills/panowie-cialo.jpg" },   // ujecia 11/material_16_5
    "Panowie: Włosy":              { still: "/media/stills/panowie-wlosy.jpg" },   // ujecia 11/material_16_17

    // ── karty trzech filarów ──
    "Filar: Włosy":                { loop: "/media/loops/filar-wlosy.mp4",     still: "/media/stills/filar-wlosy.jpg" },     // FRYZJER/rekonstrukcja/IMG_9285.MOV
    "Filar: Twarz":                { loop: "/media/loops/filar-twarz.mp4",     still: "/media/stills/filar-twarz.jpg" },     // ujecia 2/material_5_36_5 (LED)
    "Filar: Ciało":                { loop: "/media/loops/filar-cialo.mp4",     still: "/media/stills/filar-cialo.jpg" },     // ujecia 4/material_9_1

    // ── realizacje wideo (filmy z narracją; podgląd = pętla, klik = pełny film z dźwiękiem) ──
    "Blizny i rozstępy":           { loop: "/media/loops/vid-rozstepy.mp4",     full: "/media/reels/rozstepy.mp4",     still: "/media/stills/vid-rozstepy.jpg" },     // gotowe video/Blizny i rozstepy.mp4
    "Trądzik i stany zapalne":     { loop: "/media/loops/vid-tradzik.mp4",      full: "/media/reels/tradzik.mp4",      still: "/media/stills/vid-tradzik.jpg" },      // gotowe video/tradzik stany zapalne.mp4
    "Endermologia LPG":            { loop: "/media/loops/vid-endermologia.mp4", full: "/media/reels/endermologia.mp4", still: "/media/stills/vid-endermologia.jpg" }, // MODELOWANIE…/PriveJulianaReklame.mp4
  },
};
