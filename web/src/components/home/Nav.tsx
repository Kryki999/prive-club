import { BrandMark } from "@/components/BrandMark";

const LINKS: [string, string][] = [
  ["oferta", "Oferta"],
  ["efekty", "Efekty"],
  ["opinie", "Opinie"],
  ["ekspertka", "Ekspertka"],
  ["akademia", "Akademia"],
  ["kontakt", "Kontakt"],
];

/** base = "" na stronie głównej (kotwice #…), "/" na podstronach (wracają na stronę główną). */
export function Nav({ base = "" }: { base?: string }) {
  return (
    <>
      {/* ═══ NAWIGACJA — desktop: logo · linki · akcje; telefon: [☰ logo] rozwija się w menu, po prawej jeden przycisk ═══ */}
      <header className="nv" data-nv="">
        <div className="nv__pill">
          <button className="nv__burger" aria-label="Menu" aria-expanded="false" data-burger=""><svg><use href="#i-menu" /></svg></button>
          <a className="nv__logo" href={base || "#"} aria-label="Privé Beauty & Hair — strona główna"><BrandMark className="pv--nav" /></a>
          <nav className="nv__links" aria-label="Główna">{LINKS.map(([id, label]) => <a key={id} href={`${base}#${id}`}>{label}</a>)}</nav>
        </div>
        <div className="nv__actions">
          <a className="nv__btn" href="tel:+48506815708">Zadzwoń</a>
          <a className="btn btn-primary btn-sm" href={`${base}#kontakt`}>Umów wizytę <span className="btn__ic"><svg><use href="#i-arrow" /></svg></span></a>
          <a className="nv__cta" href={`${base}#kontakt`}>Konsultacja</a>
        </div>
      </header>
      <div className="nv-sheet" data-sheet="">
        <nav className="nv-sheet__links" aria-label="Menu">
          {LINKS.map(([id, label]) => <a key={id} href={`${base}#${id}`}>{label}<svg><use href="#i-arrow" /></svg></a>)}
        </nav>
        <div className="nv-sheet__more">
          <a href={`${base}#kontakt`}>Umów wizytę</a>
          <a href="tel:+48506815708">Zadzwoń: 506 815 708</a>
          <a href="https://booksy.com/pl-pl/98864_prive-beauty-hair_salon-kosmetyczny_20383_gdansk">Rezerwacja w Booksy</a>
        </div>
      </div>
    </>
  );
}
