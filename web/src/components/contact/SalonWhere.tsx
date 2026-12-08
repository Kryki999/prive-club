import { SALON } from "@/data/salon";
import { HoursLive } from "./HoursLive";
import { MapLoad } from "./MapLoad";

const Arrow = () => <svg className="ct-go" aria-hidden="true"><use href="#i-arrow" /></svg>;

/** Adres, godziny, dojazd i mapa — wspólne dla strony Kontakt i sekcji „w centrum Gdańska” na stronie głównej. */
export function SalonWhere() {
  return (
    <div className="ct-where">
      <div className="ct-card">
        <div className="ct-addr">
          <span className="ct-label">Adres</span>
          <b>{SALON.street}<br />{SALON.city}</b>
          <a href={SALON.map} target="_blank" rel="noopener">Wyznacz trasę <Arrow /></a>
        </div>
        <div>
          <span className="ct-label">Godziny otwarcia</span>
          <HoursLive />
        </div>
        <dl className="ct-get">
          {SALON.getThere.map((g) => <div key={g.k}><dt>{g.k}</dt><dd>{g.v}</dd></div>)}
        </dl>
      </div>
      <MapLoad />
    </div>
  );
}
