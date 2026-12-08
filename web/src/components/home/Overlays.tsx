import { BookingSheet } from "@/components/booking/BookingSheet";
const I = ({ id }: { id: string }) => <svg><use href={`#i-${id}`} /></svg>;

export function Overlays() {
  return (
    <>
      {/* Odtwarzacz rolek — jeden dla całej strony (wypełnia kit.ts, blok 12).
          Komputer: wideo z sąsiednimi rolkami po bokach + biały panel z opisem i listą.
          Telefon: pełny ekran jak relacje (paski postępu, stuknięcie lewo/prawo, przytrzymanie = pauza, gest w dół = zamknij). */}
      <div className="rp" data-rp="" hidden>
        <div className="rp__box" role="dialog" aria-modal="true" aria-label="Odtwarzacz wideo" data-rp-box="">
          <div className="rp__stage" data-rp-stage="">
            <img className="rp__bg" data-rp-bg="" alt="" aria-hidden="true" />
            <img className="rp__logo" src="/brand/prive-logo-biale.svg" alt="Privé Beauty & Hair" />
            <button className="rp__peek rp__peek--prev" type="button" data-rp-peek="-1"><img alt="" /><span></span></button>
            <button className="rp__arrow rp__arrow--prev" type="button" data-rp-step="-1" aria-label="Poprzednia rolka"><I id="arrow-l" /></button>
            <div className="rp__player" data-rp-player="">
              <video className="rp__video" data-rp-video="" playsInline preload="auto"></video>
              <div className="rp__shade" aria-hidden="true"></div>
              <div className="rp__segs" data-rp-segs="" aria-hidden="true"></div>
              <div className="rp__head">
                <span className="rp__av" aria-hidden="true">P</span>
                <span className="rp__who"><b>Privé Beauty &amp; Hair</b><small data-rp-pos=""></small></span>
                <button className="rp__ib" type="button" data-rp-pause="" aria-label="Pauza"><I id="pause" /></button>
                <button className="rp__ib" type="button" data-rp-mute="" aria-label="Wycisz"><I id="vol" /></button>
                <button className="rp__ib" type="button" data-rp-close="" aria-label="Zamknij"><I id="close" /></button>
              </div>
              <button className="rp__tap rp__tap--prev" type="button" data-rp-tap="-1" tabIndex={-1} aria-hidden="true"></button>
              <button className="rp__tap rp__tap--next" type="button" data-rp-tap="1" tabIndex={-1} aria-hidden="true"></button>
              <div className="rp__end" data-rp-end="" hidden>
                <p className="rp__soon">Film pojawi się wkrótce</p>
                <button className="rp__replay" type="button" data-rp-replay=""><I id="play" /><span data-rp-replay-l="">Obejrzyj ponownie</span></button>
              </div>
              <div className="rp__foot">
                <p className="rp__t" data-rp-title=""></p>
                <a className="btn btn-light rp__book" href="#kontakt" data-rp-link="" data-book="">Umów wizytę <span className="btn__ic"><I id="cal" /></span></a>
                <a className="rp__more" href="#oferta" data-rp-link="" data-rp-offer=""><span data-rp-offer-l=""></span><I id="arrow" /></a>
              </div>
              <div className="rp__ctrl">
                <button className="rp__ib" type="button" data-rp-pause="" aria-label="Pauza"><I id="pause" /></button>
                <span className="rp__bar" aria-hidden="true"><span data-rp-bar=""></span></span>
                <button className="rp__ib" type="button" data-rp-mute="" aria-label="Wycisz"><I id="vol" /></button>
              </div>
            </div>
            <button className="rp__arrow rp__arrow--next" type="button" data-rp-step="1" aria-label="Następna rolka"><I id="arrow" /></button>
            <button className="rp__peek rp__peek--next" type="button" data-rp-peek="1"><img alt="" /><span></span></button>
          </div>
          <aside className="rp__side">
            <div className="rp__sidetop">
              <span className="rp__k" data-rp-pos=""></span>
              <button className="rp__x" type="button" data-rp-close="" aria-label="Zamknij"><I id="close" /></button>
            </div>
            <h2 className="rp__h" data-rp-title=""></h2>
            <p className="rp__d" data-rp-desc=""></p>
            <div className="rp__btns">
              <a className="btn btn-book" href="#kontakt" data-rp-link="" data-book="">Umów wizytę <span className="btn__ic"><I id="cal" /></span></a>
              <a className="btn btn-ghost btn--noic" href="#oferta" data-rp-link="" data-rp-offer=""><span data-rp-offer-l=""></span></a>
            </div>
            <ol className="rp__list" data-rp-list="" hidden></ol>
          </aside>
        </div>
      </div>

      <BookingSheet />
      <div className="mobile-cta mobile-cta--fixed"><a className="mobile-cta__tel" href="tel:+48506815708" aria-label="Zadzwoń: +48 506 815 708"><svg><use href="#i-phone" /></svg></a><button className="btn btn-primary btn-sm mobile-cta__cfg" type="button" data-mpm-open="" aria-haspopup="dialog">Konfigurator <span className="btn__ic"><svg><use href="#i-plus" /></svg></span></button><a className="btn btn-book btn-sm mobile-cta__book" href="#kontakt" data-book="">Umów się</a></div>
    </>
  );
}
