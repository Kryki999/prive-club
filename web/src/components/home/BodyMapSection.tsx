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
              <h2 className="h2">Nowoczesne zabiegi, <em>dobrane do Ciebie</em></h2>
            </div>
            <div className="section-head__aside mpw__aside">
              <Lead text="Nowoczesny sprzęt i sprawdzone metody. Każdą decyzję opieramy na aktualnej wiedzy z kosmetologii i dermatologii." />
              <div className="mpw__mission">
                <p className="mpw__mk">Co to dla Ciebie znaczy:</p>
                <ul className="mpw__list">
                  <li><span className="mpw__ic"><svg><use href="#i-check" /></svg></span>Plan zabiegów ułożony pod Twoją skórę i cel</li>
                  <li><span className="mpw__ic"><svg><use href="#i-check" /></svg></span>Skupienie na efekcie, który naprawdę widać</li>
                  <li><span className="mpw__ic"><svg><use href="#i-check" /></svg></span>Porady, jak dbać o siebie także między&nbsp;wizytami</li>
                </ul>
              </div>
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
