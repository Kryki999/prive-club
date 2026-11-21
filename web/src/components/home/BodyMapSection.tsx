export function BodyMapSection() {
  return (
    <>
      {/* ═══ 05b · MAPA PROBLEMÓW — sylwetka z zoomem: strefa → problem → karta zabiegu (na telefonie arkusz od dołu). Kod: mapa.js + mapa-comp.css ═══ */}
      <section className="section mpw" id="mapa" aria-label="Mapa problemów">
        <div className="container">
          <div className="section-head reveal">
            <div className="section-head__main"><span className="kicker">Problemy i wskazania</span><h2 className="h2">Nie wiesz, czego <em>szukasz</em>?</h2></div>
            <div className="section-head__aside"><p className="body">Wskaż miejsce na sylwetce. Pokażemy, z czym pracujemy w tej strefie i które zabiegi pomagają — a resztę dobierzemy razem na konsultacji.</p></div>
          </div>
          <div className="bm-stage"><section id="mp"></section></div>
        </div>
      </section>
    </>
  );
}
