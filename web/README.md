# Privé — strona (Next.js)

Strona główna Privé Beauty & Hair przeniesiona z makiety HTML (lookdev) do Next.js 16 + TypeScript + React 19.
Wygląd i zachowanie 1:1 z makietą `docs/reference/ui/lookdev/home-v2.html`.

## Start

```bash
cd web
npm install
npm run dev      # http://localhost:3000
npm run build    # produkcyjny build (strona / renderowana statycznie)
npm run lint
```

Wymagany Node 20.9+.

## Repozytorium

Repo obejmuje cały folder `prive-club` (dokumentacja w `docs/` + strona w `web/`). Główny `.gitignore` (w `prive-club/`)
pomija surowe `materiały/`, ciężkie zrzuty z `docs/reference/ui/golden/` i kopię mediów makiety.

## Media

Wideo i zdjęcia strony leżą w `public/media` (~30 MB) i są serwowane jako pliki statyczne — wystarczy na wersję testową.
Docelowo wideo przechodzi na Mux (adresy zmienia się w `src/data/media.ts`, komponenty zostają bez zmian).

`npm run media:prune` pokazuje pliki w `public/media`, których nie używa już żaden komponent;
`npm run media:prune -- --delete` je usuwa.

## Vercel

1. Import repozytorium w Vercel.
2. **Root Directory: `web`** (bo projekt leży w podfolderze).
3. Framework: Next.js wykryje się sam, nic więcej nie trzeba ustawiać.

## Struktura

```
src/
  app/            layout.tsx (fonty, meta, style), page.tsx (kolejność sekcji)
  components/
    home/         sekcje strony głównej (Hero, OfferStack, BodyMapSection, ...)
    home/items.tsx  powtarzalne karty (rolka, panel oferty, opinia, przed/po, wideo)
    SiteRuntime.tsx klient: odpala skrypty kitu i mapy ciała po załadowaniu
  data/
    home.ts       treści strony głównej (rolki, panele, opinie, przed/po, wideo)
    media.ts      lista plików z /public/media
    bodymap*.ts   mapa ciała: strefy, problemy, zabiegi, opisy (opisy = robocze)
  lib/
    kit.ts             zachowania kitu (nawigacja, karuzele, kropki, sekcja „Każda wizyta…”)
    bodymap-engine.ts  silnik mapy ciała / konfiguratora
  styles/         tokens.css, components.css, bodymap.css (przeniesione z lookdevu)
public/
  media/          zdjęcia, wideo, sylwetki mapy
  fonts/          Archivo + Instrument Serif (woff2, self-hosted)
```

Treści edytuje się w `src/data/*.ts` — komponenty tylko je wyświetlają.

## Stan i kolejne kroki

- `src/lib/kit.ts` i `bodymap-engine.ts` to przeniesiony 1:1 JavaScript z makiety (`@ts-nocheck`).
  Działa, ale docelowo warto przepisać je na komponenty React (stan mapy w `useState`, bez ręcznego DOM).
- Podstrony zabiegów (linki z mapy i paneli) jeszcze nie istnieją — do zrobienia jako `app/zabiegi/[slug]`.
- Formularz rezerwacji (`BookingForm.tsx`) nic jeszcze nie wysyła — podpiąć Booksy / e-mail / API route.
- Później: CMS (np. Sanity) na treści i Mux na wideo, zamiast plików w `public/media`.
