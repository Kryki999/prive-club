import { Lead } from "@/lib/typo";
export function BodyMapSection() {
  return (
    <>
      {/* ═══ 05b · MAPA PROBLEMÓW — sylwetka z zoomem: strefa → problem → karta zabiegu (na telefonie arkusz od dołu). Kod: mapa.js + mapa-comp.css ═══
          Nagłówek mówi o atutach salonu (sprzęt, wiedza, dobór zabiegów), a instrukcja mapy stoi tuż nad nią. */}
      <section className="section mpw" id="mapa" aria-label="Dobór zabiegów">
        <div className="container">
          <div className="section-head reveal">
            <div className="section-head__main">
              <h2 className="h2">Nowoczesne zabiegi, dobrane do&nbsp;<em>Ciebie</em></h2>
            </div>
            <div className="section-head__aside mpw__aside">
              <Lead text="Nie musisz znać nazw zabiegów. Wystarczy, że wiesz, co Ci przeszkadza, a resztę dobierzemy na konsultacji." />
            </div>
          </div>
          {/* karta: różowy pasek z instrukcją przyklejony od góry do konfiguratora, całość z zaokrąglonymi rogami */}
          <div className="bm-card">
            <p className="mpw__hint">Wskaż miejsce na sylwetce, aby poznać zabiegi:</p>
            <div className="bm-stage"><section id="mp"></section></div>
          </div>
        </div>
      </section>
    </>
  );
}
