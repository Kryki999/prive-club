# Privé Club: design kit (zacznij tutaj)

Koncepcja wizualna i design kit nowej strony Privé (salon + właścicielka + Akademia Privé). **v0.2 (19.11.2026)**: flow i ruch inspirowane ploy.ai, zwężone mega-nagłówki, pastelowe panele, prosty pasek rolek pod hero. Struktura folderu jest wzorowana na `bauenmituns/docs/reference/ui`.

| Co | Gdzie | Po co |
|---|---|---|
| **Reguły** | [`design-bible.md`](design-bible.md) | DNA, kolor, typografia, komponenty, zasady wideo, gate, otwarte decyzje |
| **Plansza komponentów** | [`lookdev/kit-sheet.html`](lookdev/kit-sheet.html) | wszystkie klocki w jednym miejscu, z opisem zachowania |
| **Wzorzec strony głównej v0.2** | [`lookdev/home-v2.html`](lookdev/home-v2.html) | aktualny flow: hero w ramce, pasek rolek, kinowa scena, stack paneli, opinie, przed/po, realizacje (11 sekcji + stopka) |
| Wzorzec v0.1 (archiwum) | [`lookdev/home.html`](lookdev/home.html) | pierwsza wersja (8 sekcji), działa na nowych tokenach |
| **Wzorce (obrazy)** | [`golden/`](golden/) | PNG planszy i strony (desktop 1440, mobile 390). Nowa sekcja ma wyglądać jak ich rodzeństwo |
| **Wartości** | [`lookdev/tokens.css`](lookdev/tokens.css) | jedyne miejsce, gdzie zmienia się kolor, font, odstęp |
| **Komponenty** | [`lookdev/components.css`](lookdev/components.css) | jeden blok na komponent, breakpointy 1100 / 900 / 600 |
| **Zachowania** | [`lookdev/kit.js`](lookdev/kit.js) | kursor, pasek rolek, sceny scrollowe, opinie, odtwarzacz realizacji, akordeon, lightbox, stopka, autoplay, przed/po. Na górze `PRIVE_MEDIA` do podpinania prawdziwych wideo |
| **Ikony** | [`lookdev/icons.svg.html`](lookdev/icons.svg.html) | sprite SVG wklejony w każdą stronę |
| **Fonty** | `lookdev/fonts/` | Archivo (zmienna) + Instrument Serif, OFL, lokalnie |

## Podgląd

Otwórz `lookdev/home-v2.html` (albo `kit-sheet.html`, `home.html`) w przeglądarce (działa z dysku, bez serwera). `?render=1` zatrzymuje animacje, przydaje się do zrzutów.

## Który wzorzec do czego

| Robisz | Zacznij od |
|---|---|
| Dowolny komponent | `golden/kit-sheet-desktop.png` |
| Hero / górę strony | `golden/home-v2-desktop.png` sekcje 1–2 |
| Sekcję z wideo (rolki, film, efekty) | `home` sekcje 2, 4, 5 |
| Ofertę / cennik | `home` sekcja 3 + `kit-sheet` „Pricelist” |
| Akademię / kursy | `home` sekcja 7 + `kit-sheet` „CourseCard” |
| Sekcję-scenę (scroll) | `home-v2` sekcje 3, 4, 6, 8 + `design-bible.md` §4a |
| Telefon | zawsze `golden/home-v2-mobile.png` obok desktopu |

## Placeholdery

Kolorowe, „rozmyte” kadry (`.ph--*`) to zastępczy materiał filmowy. Docelowo w to samo miejsce wchodzi `<video class="media" data-autoplay poster="…">`. Najprościej: wpisz ścieżki w `window.PRIVE_MEDIA` na górze `kit.js` (klucz = tytuł rolki), a placeholdery podmienią się same.
