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
              <span className="ln"><span>Twoje piękno</span></span>
              <span className="ln"><span>w&nbsp;rękach</span></span>
              <span className="ln"><span><em>ekspertki</em>.</span></span>
            </h1>
            <p className="hx__lead">Fryzjerstwo, kosmetologia i modelowanie sylwetki w kameralnym salonie w Gdańsku.<span className="hx__lead-more"> Każdą wizytę prowadzi doświadczona specjalistka.</span></p>
            <div className="hx__ctas">
              <a className="btn btn-primary" href="#kontakt">Umów wizytę <span className="btn__ic"><svg><use href="#i-arrow" /></svg></span></a>
              <a className="btn btn-glass" href="#rolki">Zobacz efekty <span className="btn__ic"><svg><use href="#i-play" /></svg></span></a>
              <button className="hx__play" type="button" aria-label="Obejrzyj film o salonie" data-film-open=""><svg><use href="#i-play" /></svg></button>
            </div>
          </div>
          {/* film o salonie z lektorem (~40 s) — otwiera się w pionowym odtwarzaczu; wideo w tle gra cały czas */}
          <button className="hx__film" type="button" aria-label="Obejrzyj film o salonie" data-film-open=""><svg><use href="#i-play" /></svg></button>
        </div>
        {/* Kafelek promocji (jak „Announcement” w ploy) — treść w src/data/promos.ts */}
        {promo && (
          <a className="note" href={`/promocje/${promo.slug}`} data-note="">
            <span className="note__thumb"><Image src={promo.image} alt="" fill sizes="80px" /></span>
            <span className="note__txt"><span className="kicker">{promo.kicker}</span><b>{promo.card}</b></span>
            <span className="note__ic"><svg><use href="#i-arrow-ur" /></svg></span>
            <button className="note__x" aria-label="Zamknij" data-note-x=""><svg><use href="#i-close" /></svg></button>
          </a>
        )}
      </section>
    </>
  );
}
