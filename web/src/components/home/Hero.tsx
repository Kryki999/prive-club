import Image from "next/image";
import { HERO_PROMO } from "@/data/promos";

export function Hero() {
  const promo = HERO_PROMO;
  return (
    <>
      {/* ═══ 01 · HERO — desktop: wideo w zaokrąglonej ramce; telefon: wideo na cały ekran (jak ploy.ai) ═══ */}
      <section className={`hx${promo ? " hx--promo" : ""}`} data-hero="">
        <div className="hx__frame">
          <div className="hx__media" data-hero-media="" data-media="hero">
            <div className="ph ph--salon"></div>
            {/* Docelowo: <video class="media" data-autoplay src="media/hero.mp4" poster="media/hero.jpg"></video> (albo PRIVE_MEDIA.scenes.hero w kit.js) */}
          </div>
          <div className="hx__in" data-hero-in="">
            <h1 className="display hx__title">
              <span className="ln"><span>Piękno oparte</span></span>
              <span className="ln"><span>na&nbsp;wiedzy</span></span>
              <span className="ln"><span><em>specjalistów</em></span></span>
            </h1>
            <p className="hx__lead">Laseroterapia, kosmetologia i&nbsp;modelowanie sylwetki w&nbsp;centrum Gdańska.<span className="hx__lead-more"> Zabiegi dobieramy po konsultacji i&nbsp;badaniu skóry.</span></p>
            <div className="hx__ctas">
              <a className="btn btn-book" href="#kontakt" data-book="" data-book-src="Hero strony głównej">Umów wizytę <span className="btn__ic"><svg><use href="#i-cal" /></svg></span></a>
              {/* film o salonie z lektorem — otwiera się w pionowym odtwarzaczu; wideo w tle gra cały czas */}
              <button className="hx__watch" type="button" data-film-open="">
                <span className="hx__watch-ic" aria-hidden="true"><svg><use href="#i-play" /></svg></span>
                <span className="hx__watch-t"><b>Poznaj nasz salon</b><small>Obejrzyj wideo</small></span>
              </button>
            </div>
            {/* dowód od klientek przy przyciskach: ocena z Booksy (dane od salonu, 12.2026) */}
            <a className="hx__rate" href="https://booksy.com/pl-pl/98864_prive-beauty-hair_salon-kosmetyczny_20383_gdansk" target="_blank" rel="noopener">
              <span className="hx__stars" aria-hidden="true">★★★★★</span><b>4,9</b><span>2000+ opinii na Booksy</span>
            </a>
          </div>
        </div>
        {/* Kafelek promocji (jak „Announcement” w ploy) — treść w src/data/promos.ts */}
        {promo && (
          <a className="note" href={`/promocje/${promo.slug}`} data-note="">
            <span className="note__thumb"><Image src={promo.image} alt="" fill sizes="80px" /></span>
            <span className="note__txt"><em className="note__k">{promo.kicker}</em><b>{promo.card}</b></span>
            <span className="note__ic"><svg><use href="#i-arrow-ur" /></svg></span>
            <button className="note__x" aria-label="Zamknij" data-note-x=""><svg><use href="#i-close" /></svg></button>
          </a>
        )}
      </section>
    </>
  );
}
