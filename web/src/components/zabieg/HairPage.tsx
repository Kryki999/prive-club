import { baStyle } from "@/data/ba-ar";
import Image from "next/image";
import type { HairService } from "@/data/fryzjer";
import { Knowledge } from "./Knowledge";
import { TpCarousel } from "./TpCarousel";
import { StrandArt } from "./StrandArt";
import { ColorLab } from "./ColorLab";
import { ExtLab, CurlLab } from "./HairLabs";
import { HairPrice } from "./HairPrice";

/* Szablon podstrony usługi fryzjerskiej. Ten sam szkielet i te same karty co podstrona zabiegu (TreatmentPage),
   ale kolejność pod decyzję u fryzjera: czy to dla mnie → jak to wygląda u innych (efekty wyżej i większe)
   → co dzieje się z włosem (tylko przy zabiegach na włosach) → moduł autorski → wizyta → okiem stylistki
   → zanim usiądziesz na fotelu → cena według długości i kto robi → pytania → podobne usługi.
   Bez sekcji sprzętu i bez przeciwwskazań w stylu kosmetologii. Treść: src/data/fryzjer.ts. */

const TEAM_PH = [
  { img: "/media/team/kasia.jpg", pos: "50% 20%" },
  { img: "/media/team/luda.jpg", pos: "50% 20%" },
  { img: "/media/team/nikola.jpg", pos: "50% 20%" },
];

const Arrow = () => <svg aria-hidden="true"><use href="#i-arrow" /></svg>;
const Check = () => <span className="visit__pi"><svg><use href="#i-check" /></svg></span>;

/* próbka pasma przy krokach serii: im wyższy lvl, tym więcej puszenia i mniej połysku */
function Swatch({ lvl }: { lvl: number }) {
  return (
    <svg className="tp-ser__skin" viewBox="0 0 120 80" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="120" height="80" rx="14" fill="#f4e7df" />
      <g fill="none" strokeLinecap="round">
        {[22, 30, 38, 46, 54, 62].map((y, k) => (
          <path key={y} d={`M-4 ${y} q 16 ${(k % 2 ? 1 : -1) * (1 + lvl * 7)} 32 0 t 32 0 t 32 0 t 32 0`} stroke={k % 2 ? "#8a5a3a" : "#6b432b"} strokeWidth="2.6" />
        ))}
        {[12, 34, 58, 82, 104].map((x, k) => (
          <path key={x} d={k % 2 ? `M${x} 20 q 4 -8 9 -14` : `M${x} 64 q 4 8 9 12`} stroke="#6b432b" strokeWidth="1.6" opacity={lvl} />
        ))}
        <path d="M10 30 H 70" stroke="#fff" strokeWidth="4" opacity={(1 - lvl) * .7} />
      </g>
    </svg>
  );
}

export function HairPage({ t }: { t: HairService }) {
  const [pT, pEm] = t.problemsTitle ?? ["Na co", "pomaga"];
  const longest = Math.max(...`${t.name} ${t.nameEm}`.split(" ").map((w) => w.length));
  return (
    <>
      {/* 1 · HERO */}
      <section className="tp-hero">
        <div className="tp-hero__in">
          <div className="tp-hero__copy">
            <nav className="tp-crumb" aria-label="Ścieżka"><a href="/">Strona główna</a><span aria-hidden="true">/</span><a href="/fryzjer">Salon fryzjerski</a></nav>
            <h1 className={`display tp-hero__t${longest > 15 ? " tp-hero__t--long tp-hero__t--xlong" : longest > 13 ? " tp-hero__t--long" : ""}`}>{t.name} <em>{t.nameEm}</em></h1>
            <p className="tp-hero__lead">{t.promise}</p>
            <div className="tp-hero__cta">
              <a className="btn btn-book" href="#kontakt" data-book="" data-book-src="Hero podstrony">Umów się <span className="btn__ic"><svg><use href="#i-cal" /></svg></span></a>
              <a className="tp-call" href="tel:+48506815708"><span className="tp-call__ic"><svg><use href="#i-phone" /></svg></span>Zadzwoń</a>
            </div>
            <ul className="tp-facts">{t.facts.map((f) => <li key={f.k}><span>{f.k}</span><b>{f.v}</b></li>)}</ul>
          </div>
          {t.video.title ? (
            <a className="reel tp-film" href="#" data-reel="" data-here="" data-title={t.video.title} data-cat="Salon fryzjerski" aria-label={`Odtwórz film: ${t.name} ${t.nameEm}`}>
              <Image src={t.video.poster} alt={`${t.name} ${t.nameEm} w salonie Privé w Gdańsku`} fill sizes="(max-width: 900px) 100vw, 420px" priority />
              <span className="tp-film__play" aria-hidden="true"><svg><use href="#i-play" /></svg></span>
              <span className="tp-film__cap"><b>Zobacz w salonie</b><span>{t.video.dur}</span></span>
            </a>
          ) : (
            <div className="tp-film tp-film--still"><Image src={t.video.poster} alt={`${t.name} ${t.nameEm} w Privé`} fill sizes="(max-width: 900px) 100vw, 420px" priority /></div>
          )}
        </div>
      </section>

      {/* 2 · NA CO POMAGA */}
      <section className="tp-sec">
        <div className="tp-in">
          <div className="tp-head"><h2 className="h2 tp-h">{pT} <em>{pEm}</em></h2><p className="tp-sub">{t.problemsLead}</p></div>
          <div className={`tp-problems tp-problems--${t.problems.length}`}>
            {t.problems.map((p) => (
              <figure className="tp-prob" key={p.name}>
                <span className="tp-prob__img"><Image src={p.img} alt={p.name} fill sizes="(max-width: 760px) 50vw, 25vw" /></span>
                <figcaption><b>{p.name}</b><span>{p.txt}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 3 · EFEKTY — u fryzjera to one sprzedają, więc wyżej niż w kosmetologii */}
      {t.looks.length > 0 && (
        <section className="tp-sec">
          <div className="tp-in">
            <div className="tp-head"><h2 className="h2 tp-h">Efekty z <em>salonu</em></h2><p className="tp-sub">{t.looksLead ?? "Prawdziwe fryzury naszych klientek, bez filtrów."}</p></div>
            <TpCarousel className={`tp-ba tp-ba--${t.looks.length}`} label="Efekty">
              {t.looks.map((b) => (
                <figure className="bai" key={b.img}>
                  {b.ba ? (
                    <div className="ba ba--split" style={baStyle(b.img)}>
                      <Image className="media" src={b.img} alt={`${b.title}: przed i po`} fill sizes="(max-width: 900px) 80vw, 25vw" />
                      <span className="tag tag--glass ba__lbl ba__lbl--l">Przed</span>
                      <span className="tag tag--solid ba__lbl ba__lbl--r">Po</span>
                      <span className="ba__line"></span>
                    </div>
                  ) : (
                    <div className="ba"><Image className="media" src={b.img} alt={b.title} fill sizes="(max-width: 900px) 80vw, 25vw" /></div>
                  )}
                  <figcaption><b>{b.title}</b></figcaption>
                </figure>
              ))}
            </TpCarousel>
          </div>
        </section>
      )}

      {/* 4 · JAK TO DZIAŁA — tylko przy zabiegach, w których coś dzieje się we włosie */}
      {t.how && (
        <section className="tp-sec">
          <div className="tp-in tp-how">
            <div className="tp-how__art"><StrandArt variant={t.how.variant} /></div>
            <div className="tp-how__copy">
              <h2 className="h2 tp-h">Jak to <em>działa</em></h2>
              <p className="tp-intro">{t.how.intro}</p>
              <p className="tp-sub">{t.how.lead}</p>
              <ul className="tp-checks">{t.how.points.map((p) => <li key={p}><Check />{p}</li>)}</ul>
            </div>
          </div>
        </section>
      )}

      {/* 5 · MODUŁ AUTORSKI */}
      {t.lab && (
        <section className="tp-sec">
          <div className="tp-in">
            {t.lab.kind === "color" && t.lab.color && (
              <>
                <div className="tp-head"><h2 className="h2 tp-h">{t.lab.title[0]} <em>{t.lab.title[1]}</em></h2><p className="tp-sub">{t.lab.lead}</p></div>
                <ColorLab f={{ list: t.lab.color, href: "#", note: t.lab.note ?? "" }} link={false} />
              </>
            )}
            {t.lab.kind === "ext" && t.lab.steps && <ExtLab title={t.lab.title} lead={t.lab.lead} steps={t.lab.steps} note={t.lab.note} />}
            {t.lab.kind === "curl" && t.lab.steps && <CurlLab title={t.lab.title} lead={t.lab.lead} steps={t.lab.steps} note={t.lab.note} />}
          </div>
        </section>
      )}

      {/* 6 · WIZYTA + SERIA */}
      <section className="tp-sec">
        <div className="tp-in">
          <div className="tp-head"><h2 className="h2 tp-h">Jak wygląda <em>wizyta</em></h2><p className="tp-sub">{t.visitLead}</p></div>
          <TpCarousel className="tp-visit" label="Etapy wizyty">
            {t.visit.map((v) => (
              <div key={v.title}>
                <span className="tp-visit__img"><Image src={v.img} alt={v.title} fill sizes="(max-width: 900px) 80vw, 30vw" /><span className="tp-visit__k">{v.k}</span></span>
                <b>{v.title}</b><p>{v.txt}</p>
              </div>
            ))}
          </TpCarousel>
          {t.series && (
            <div className="tp-ser">
              <div className="tp-ser__top">
                <h3 className="tp-ser__t">{t.series.title}</h3>
                {t.series.packs && <ul className="tp-ser__packs">{t.series.packs.map(([k, v]) => <li key={k}>{k} <b>{v}</b></li>)}</ul>}
              </div>
              <ol className="tp-ser__steps" style={{ ["--n" as string]: t.series.steps.length }}>
                {t.series.steps.map((st, i) => (
                  <li key={st.k} className={i === t.series!.steps.length - 1 ? "is-end" : undefined}>
                    <Swatch lvl={st.lvl} />
                    <span className="tp-ser__k">{st.k}</span>
                    <span className="tp-ser__when">{st.when}</span>
                    <p>{st.txt}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </section>

      {/* 7 · OKIEM STYLISTKI */}
      <section className="tp-sec">
        <div className="tp-in"><Knowledge k={t.knowledge} /></div>
      </section>

      {/* 8 · ZANIM USIĄDZIESZ NA FOTELU */}
      <section className="tp-sec">
        <div className="tp-in">
          <div className="tp-head"><h2 className="h2 tp-h">Zanim usiądziesz <em>na fotelu</em></h2><p className="tp-sub">Kilka rzeczy, dzięki którym efekt wyjdzie taki, jak chcesz, i zostanie na dłużej.</p></div>
          <div className="tp-safe">
            <div className="tp-safe__col"><h3>Powiedz nam przed wizytą</h3><ul>{t.before.map((s) => <li key={s}><Check />{s}</li>)}</ul></div>
            <div className="tp-safe__col"><h3>Po wizycie</h3><ul>{t.after.map((s) => <li key={s}><Check />{s}</li>)}</ul></div>
          </div>
        </div>
      </section>

      {/* 9 · CENA WEDŁUG DŁUGOŚCI I KTO ROBI */}
      <section className="tp-sec">
        <div className="tp-in tp-duo">
          <div className="tp-price">
            <p className="tp-dev__k">Cena</p>
            <p className="tp-price__v">{t.price.from}</p>
            <p>{t.price.note}</p>
            <HairPrice p={t.price} />
            <div className="tp-book" data-book-src="Sekcja: Cena">
              <a className="btn btn-book" href="#kontakt" data-book="form">Umów konsultację <span className="btn__ic"><svg><use href="#i-cal" /></svg></span></a>
              <div className="tp-book__alt">
                <a href="https://booksy.com/pl-pl/98864_prive-beauty-hair_salon-kosmetyczny_20383_gdansk" target="_blank" rel="noopener"><svg><use href="#i-cal" /></svg><span><span className="tp-book__more">Termin w </span>Booksy</span></a>
                <a href="tel:+48506815708"><svg><use href="#i-phone" /></svg>Zadzwoń</a>
              </div>
            </div>
          </div>
          <div className="tp-team">
            <div className="tp-team__ph">
              {TEAM_PH.map((m) => <span key={m.img} className="tp-team__img"><Image src={m.img} alt="Stylistka salonu Privé Beauty & Hair" fill sizes="(max-width: 900px) 30vw, 12vw" style={{ objectPosition: m.pos }} /></span>)}
            </div>
            <p className="tp-dev__k">Kto Cię obsłuży</p>
            <b className="tp-team__t">Nasze stylistki</b>
            <p>{t.who ?? "Usługę wykonuje jedna ze stylistek z naszego zespołu. Każda wizyta zaczyna się od rozmowy o efekcie."}</p>
            <ul className="tp-team__facts"><li><b>od 2012</b>w Gdańsku</li><li><b>4,9</b>na Booksy, 2000+ opinii</li></ul>
            <a className="tp-team__more" href="/o-nas#zespol">Poznaj zespół <Arrow /></a>
          </div>
        </div>
      </section>

      {/* 10 · PYTANIA */}
      <section className="tp-sec">
        <div className="tp-in tp-faq">
          <h2 className="h2 tp-h">Najczęstsze <em>pytania</em></h2>
          <div>{t.faq.map((f) => <details key={f.q} className="tp-qa"><summary>{f.q}<span aria-hidden="true">+</span></summary><p>{f.a}</p></details>)}</div>
        </div>
      </section>

      {/* 11 · PODOBNE USŁUGI */}
      <section className="tp-sec">
        <div className="tp-in">
          <h2 className="h2 tp-h">Może Cię też <em>zainteresować</em></h2>
          <TpCarousel className={`tp-rel tp-rel--${t.related.length}`} label="Podobne usługi">
            {t.related.map((f) => (
              <a key={f.name} className="fcard" href={f.href}>
                <span className="fcard__img"><Image src={f.img} alt={f.name} fill sizes="(max-width: 760px) 70vw, 25vw" /></span>
                <span className="fcard__body"><span className="fcard__name">{f.name}</span><span className="fcard__for">{f.for}</span><span className="fcard__more">Szczegóły <Arrow /></span></span>
              </a>
            ))}
          </TpCarousel>
        </div>
      </section>
    </>
  );
}
