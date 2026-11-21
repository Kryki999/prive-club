import { BrandMark } from "@/components/BrandMark";

export function SayScene() {
  return (
    <>
      {/* ═══ 03 · ZDANIE NA KINOWYM WIDEO — kadr rozszerza się do pełnego ekranu, słowa zapalają się scrollem ═══ */}
      <section className="say">
        <div className="say__track" data-say=""><div className="say__sticky">
          <div className="say__film" data-say-film="" data-media="say">
            <div className="ph ph--salon"></div>
            {/* Docelowo: kinowe ujęcie z salonu (pętla 10–20 s, bez dźwięku) — PRIVE_MEDIA.scenes.say */}
          </div>
          <div className="say__copy">
            <h2 className="display say__text" data-say-text="">Każda wizyta zaczyna się od <em>rozmowy</em>.</h2>
            <p className="say__sub" data-say-sub="">Najpierw diagnoza i konsultacja. Potem zabieg dobrany do Twoich włosów, skóry i rytmu dnia.</p>
          </div>
          <span className="say__brand"><BrandMark className="pv--say" enter /></span>
        </div></div>
      </section>
    </>
  );
}
