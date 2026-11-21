export function Overlays() {
  return (
    <>
      {/* Lightbox rolek (wypełnia kit.js) */}
      <div className="lb tone-dark" data-lb="" hidden>
        <div className="lightbox lb__box" role="dialog" aria-modal="true" aria-label="Rolka">
          <div className="lightbox__player" data-lb-player=""></div>
          <div className="lightbox__info">
            <span className="kicker" data-lb-cat=""></span>
            <p className="h2" data-lb-title=""></p>
            <p className="body">Zobacz, jak wygląda ten zabieg w naszym salonie. W docelowej wersji rolka odtwarza się tu z dźwiękiem.</p>
            <div className="lightbox__nav">
              <button className="icon-btn icon-btn--glass" aria-label="Poprzednia" data-lb-prev=""><svg><use href="#i-arrow-l" /></svg></button>
              <button className="icon-btn icon-btn--glass" aria-label="Następna" data-lb-next=""><svg><use href="#i-arrow" /></svg></button>
              <a className="btn btn-light btn-sm" href="#kontakt" data-lb-cta="">Umów wizytę <span className="btn__ic"><svg><use href="#i-arrow" /></svg></span></a>
            </div>
          </div>
          <button className="icon-btn icon-btn--glass lightbox__close" aria-label="Zamknij" data-lb-close=""><svg><use href="#i-close" /></svg></button>
        </div>
      </div>
      
      {/* Odtwarzacz realizacji (jak w MOTH: pionowy film z kontrolkami, podpis pod spodem) */}
      <div className="vm" data-vm="" hidden>
        <div className="vm__box" role="dialog" aria-modal="true" aria-label="Realizacja wideo">
          <div className="vm__player" data-vm-player=""></div>
          <p className="vm__cap" data-vm-cap=""></p>
          <button className="icon-btn icon-btn--glass vm__x" aria-label="Zamknij" data-vm-close=""><svg><use href="#i-close" /></svg></button>
        </div>
      </div>
      
      <a className="btn btn-primary fab" href="#kontakt">Umów wizytę <span className="btn__ic"><svg><use href="#i-cal" /></svg></span></a>
      <div className="mobile-cta mobile-cta--fixed"><a className="mobile-cta__tel" href="tel:+48506815708" aria-label="Zadzwoń: +48 506 815 708"><svg><use href="#i-phone" /></svg></a><button className="btn btn-primary btn-sm mobile-cta__cfg" type="button" data-mpm-open="" aria-haspopup="dialog">Konfigurator zabiegów <span className="btn__ic"><svg><use href="#i-plus" /></svg></span></button></div>
    </>
  );
}
