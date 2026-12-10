import { CONSULT } from "@/data/consult";
import { nbsp } from "@/lib/typo";

/** Szeroka karta „Plan dopasowany do Ciebie” (ciemna płyta): tekst + 3 punkty wsparcia + przycisk otwierający formularz z konsultacją.
    Używana pod „Jak wygląda wizyta” na stronie głównej i po procesie na podstronach zabiegów. Treść: src/data/consult.ts. */
export function ConsultCard({ src }: { src: string }) {
  return (
    <div className="cpl tone-dark">
      <div className="cpl__head">
        <h2 className="h2 cpl__t">{CONSULT.t} <em>{CONSULT.em}</em></h2>
        <p className="cpl__p">{nbsp(CONSULT.text)}</p>
      </div>
      <div className="cpl__side">
        <ul className="cpl__list">
          {CONSULT.points.map((t) => (
            <li key={t}><span className="cpl__pi" aria-hidden="true"><svg><use href="#i-check" /></svg></span>{nbsp(t)}</li>
          ))}
        </ul>
        <a className="btn btn-primary cpl__btn" href="#kontakt" data-book="form" data-book-src={src} data-book-what={CONSULT.what}>{CONSULT.btn}<span className="btn__ic"><svg><use href="#i-arrow" /></svg></span></a>
      </div>
    </div>
  );
}
