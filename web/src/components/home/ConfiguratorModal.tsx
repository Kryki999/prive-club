export function ConfiguratorModal() {
  return (
    <>
      {/* Modal „Konfigurator zabiegów” — ta sama mapa problemów co w sekcji #mapa, wysuwana od dołu (mapa.js montuje ją przy pierwszym otwarciu) */}
      <div className="mpm" data-mpm="" hidden>
        <div className="mpm__scrim" data-mpm-close=""></div>
        <div className="mpm__sheet" role="dialog" aria-modal="true" aria-labelledby="mpm-t" aria-describedby="mpm-d">
          <div className="mpm__bar"><div className="mpm__hd"><b id="mpm-t">Konfigurator zabiegów</b><p className="mpm__hint" id="mpm-d">Wskaż miejsce na sylwetce — pokażemy, z czym pracujemy w tej strefie i które zabiegi pomagają.</p></div><button className="mpm__x" type="button" data-mpm-close="" aria-label="Zamknij konfigurator"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg></button></div>
          <div className="mpw mpm__body"><div className="bm-stage"><section id="mp-modal"></section></div></div>
        </div>
      </div>
      
      
    </>
  );
}
