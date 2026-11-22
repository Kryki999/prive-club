import Image from "next/image";

/* ═══ 09 · EKSPERTKA — ciemny panel w ramce (zostaje), w środku: nagłówek „Pasja do piękna”, Anastazja,
   zdjęcie + rolka „O mnie”, fakty budujące jej autorytet i 4 kwadratowe karty w fade'ach.
   Układ: duży portret po lewej, rolka „O mnie” nachodzi na jego prawy dolny róg (wybrany wariant 2).
   Opis w pierwszej osobie (jej głosem) — do akceptacji przez Anastazję przed publikacją.
   Fakty z permanentny-anastazja.pl (o mnie): salon od 2012 r. + wcześniejsza praca = 15+ lat w branży (do potwierdzenia z Anastazją), ponad 8 lat jako certyfikowana trenerka PMU,
   ponad 2 000 zadowolonych klientek, salon od 2012 r. Rolka „O mnie” czeka na film od salonu (.todo). */

const CARDS = [
  { fade: "sunset", t: "Konsultacja z Anastazją", d: "Plan zabiegów i pielęgnacji układany osobiście przez właścicielkę salonu." },
  { fade: "orchid", t: "Makijaż permanentny", d: "Brwi i usta wykonywane osobiście, pod marką Anastasia PMU." },
  { fade: "lilac", t: "Metamorfozy", d: "Przemiany prowadzone od pierwszej diagnozy do efektu końcowego." },
] as const;

export function Expert() {
  return (
    <>
      <section className="panel panel--dark tone-dark eks" id="ekspertka" data-eks="">
        <div className="panel__in eks__in">
          <header className="eks__head reveal">
            <h2 className="h1 eks__t">Pasja do piękna</h2>
            <p className="eks__name"><em>Anastazja Brusnitsena</em></p>
          </header>

          <div className="eks__copy reveal">
            <p className="eks__role">Założycielka Privé Beauty &amp; Hair · certyfikowana trenerka makijażu permanentnego</p>
            <p className="lead eks__bio">„Prowadzę Privé od 2012 roku i współtworzyłam Hair Clinic Privé. Makijaż permanentny brwi i ust wykonuję osobiście, a wiedzę, którą zdobywałam u edukatorów PMU w całej Europie, przekazuję dziś kolejnym specjalistkom na szkoleniach.”</p>
            <ul className="eks__facts">
              <li><b>15+</b><span>lat w branży beauty</span></li>
              <li><b>8+</b><span>lat jako trenerka PMU</span></li>
              <li><b>2&nbsp;000+</b><span>zadowolonych klientek</span></li>
            </ul>
          </div>

          <div className="eks__media reveal">
            <figure className="eks__photo">
              <Image src="/media/stills/anastazja.jpg" alt="Anastazja Brusnitsena, założycielka Privé Beauty & Hair" fill sizes="(max-width: 900px) 86vw, 40vw" />
            </figure>
            {/* rolka „O mnie” — do podmiany na film od salonu (MEDIA.reels["O mnie"]) */}
            <a className="reel eks__reel" href="#" data-reel="200" data-title="O mnie" data-cat="Anastazja" data-ph="salon">
              <div className="ph ph--salon"></div>
              <span className="play"><svg><use href="#i-play" /></svg></span>
              <div className="reel__bottom"><div><p className="reel__title">O mnie</p></div></div>
            </a>
          </div>

          <div className="eks__cards">
            {CARDS.map((c) => (
              <div className={`sq sq--${c.fade} reveal`} key={c.t}>
                <p className="sq__t">{c.t}</p>
                <p className="sq__d">{c.d}</p>
              </div>
            ))}
            <a className="sq sq--night sq--cta reveal" href="https://permanentny-anastazja.pl/szkolenia-stacjonarne/" target="_blank" rel="noopener">
              <span className="sq__k">Akademia Privé</span>
              <p className="sq__t">Szkoli nowe pokolenie specjalistek</p>
              <p className="sq__d">Kursy makijażu permanentnego: online i na sali szkoleniowej.</p>
              <span className="sq__go" aria-hidden="true"><svg><use href="#i-arrow" /></svg></span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
