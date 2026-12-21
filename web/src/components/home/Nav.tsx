import { BrandMark } from "@/components/BrandMark";
import { NAV, SEARCH } from "@/data/nav";
import { OfferMenu, SheetMenu } from "./NavMenu";

/* do komponentów w przeglądarce idą tylko nazwy i adresy (bez reszty danych działów) */
const DEPTS = NAV.map((d) => ({ ...d, items: d.items.map(({ name, href, dept }) => ({ name, href, dept, tags: "" })), top: d.top.map(({ name, href, dept }) => ({ name, href, dept, tags: "" })) }));

/* O nas i Kontakt: osobne podstrony */
const LINKS: [string, string][] = [
  ["/o-nas", "O nas"],
  ["/kontakt", "Kontakt"],
];

/** base = "" na stronie głównej (kotwice #…), "/" na podstronach (wracają na stronę główną). */
export function Nav({ base = "" }: { base?: string }) {
  return (
    <>
      {/* ═══ NAWIGACJA — desktop: logo · linki · akcje; telefon: [☰ logo] rozwija się w menu, po prawej jeden przycisk ═══ */}
      <header className="nv" data-nv="">
        <div className="nv__pill">
          <button className="nv__burger" aria-label="Menu" aria-expanded="false" data-burger=""><svg><use href="#i-menu" /></svg></button>
          <a className="nv__logo" href={base || "#"} aria-label="Privé Beauty & Hair, strona główna"><BrandMark className="pv--nav" /></a>
          <nav className="nv__links" aria-label="Główna"><OfferMenu depts={DEPTS} search={SEARCH} />{LINKS.map(([href, label]) => <a key={href} href={href}>{label}</a>)}</nav>
        </div>
        <div className="nv__actions">
          <a className="nv__btn" href="tel:+48506815708">Zadzwoń</a>
          <a className="btn btn-book btn-sm" href={`${base}#kontakt`} data-book="">Umów wizytę <span className="btn__ic"><svg><use href="#i-cal" /></svg></span></a>
          <a className="nv__cta" href={`${base}#kontakt`} data-book="" data-book-src="Górny pasek (telefon)">Umów się <span className="btn__ic"><svg><use href="#i-cal" /></svg></span></a>
        </div>
      </header>
      <div className="nv-sheet" data-sheet="">
        <SheetMenu depts={DEPTS} search={SEARCH} base={base} />
      </div>
    </>
  );
}
