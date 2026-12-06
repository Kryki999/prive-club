import Image from "next/image";
import type { Category } from "@/data/kategorie";
import { TpCarousel } from "./TpCarousel";
import { HairArt } from "./HairArt";
import { BodyArt } from "./BodyArt";
import { CollagenArt } from "./CollagenArt";
import { PeelArt } from "./PeelArt";
import { ItemsRail } from "./ItemsRail";
import { DeviceLab } from "./DeviceLab";
import { FaceMap, EffectTimeline } from "./FaceMap";
import { PeelPicker } from "./PeelPicker";
import { Knowledge } from "./Knowledge";

const ART = { hair: HairArt, body: BodyArt, collagen: CollagenArt, peel: PeelArt };

/* Szablon strony działu (np. Laseroterapia). Kolejność: obietnica i film → wybór zabiegu po problemie
   → dlaczego jedno światło działa na różne problemy → efekty → wizyta → sprzęt → bezpieczeństwo → pytania.
   Klasy tp-* wspólne z podstroną zabiegu, lc-* tylko tutaj. Treść: src/data/kategorie.ts. */

const Arrow = () => <svg aria-hidden="true"><use href="#i-arrow" /></svg>;

export function CategoryPage({ c }: { c: Category }) {
  return (
    <>
      {/* 1 · HERO — szeroki baner z pętlą wideo: dział to wybór, nie rezerwacja (konkrety jako szklane plakietki, film w rogu) */}
      <section className="lc-hero">
        <div className="lc-hero__frame">
          <div className="lc-hero__media" data-media={c.scene}></div>
          <div className="lc-hero__in">
            <nav className="tp-crumb lc-hero__crumb" aria-label="Ścieżka"><a href="/">Strona główna</a><span aria-hidden="true">/</span><a href="#zabiegi">{c.crumb ?? c.name}</a></nav>
            <h1 className={`display lc-hero__t${(c.name + c.nameEm).length > 18 ? " lc-hero__t--long" : ""}`}>{c.name} <em>{c.nameEm}</em></h1>
            <p className="lc-hero__lead">{c.promise}</p>
            <div className="tp-hero__cta lc-hero__cta">
              <a className="btn btn-book" href="#kontakt">Umów konsultację <span className="btn__ic"><svg><use href="#i-cal" /></svg></span></a>
              <a className="tp-call lc-hero__call" href="tel:+48506815708"><span className="tp-call__ic"><svg><use href="#i-phone" /></svg></span>Zadzwoń</a>
              {/* telefon: film w rzędzie z „Zadzwoń” (na desktopie osobny przycisk w prawym dolnym rogu) */}
              <a className="reel tp-call lc-hero__call lc-hero__film-m" href="#" data-reel="" data-title={c.video.title} data-cat={c.name}><span className="tp-call__ic"><svg><use href="#i-play" /></svg></span>Zobacz zabieg</a>
            </div>
            <ul className="lc-hero__facts">{c.facts.map((f) => <li key={f.k}><span>{f.k}</span><b>{f.v}</b></li>)}</ul>
          </div>
          <a className="reel lc-hero__film" href="#" data-reel="" data-title={c.video.title} data-cat={c.name} aria-label={`Odtwórz film: ${c.name}`}>
            <span className="lc-hero__film-ic" aria-hidden="true"><svg><use href="#i-play" /></svg></span>
            <b>Zobacz zabieg</b>
          </a>
        </div>
        {/* telefon: konkrety pod filmem, żeby tekst nie zasłaniał kadru */}
        <ul className="tp-facts lc-hero__facts-m">{c.facts.map((f) => <li key={f.k}><span>{f.k}</span><b>{f.v}</b></li>)}</ul>
      </section>

      {/* 2 · ZABIEGI — wybór po problemie */}
      <section className="tp-sec" id="zabiegi">
        <div className="tp-in">
          <div className="tp-head"><h2 className="h2 tp-h">Z czym możemy <em>Ci pomóc</em></h2><p className="tp-sub">Wybierz problem, a pokażemy, jak wygląda zabieg, ile trwa seria i ile kosztuje.</p></div>
          {c.filters ? <ItemsRail items={c.items} filters={c.filters} /> : (
          <div className={`lc-grid${c.items.length > 8 ? " lc-grid--dense" : ""}`}>
            {c.items.map((it) => (
              <a key={it.name} className="lc-card" href={it.href}>
                <span className="lc-card__img"><Image src={it.img} alt="" fill sizes="(max-width: 760px) 40vw, 33vw" />{it.from && <span className="lc-card__from">{it.from}</span>}</span>
                <span className="lc-card__body">
                  <span className="lc-card__name">{it.name}</span>
                  <span className="lc-card__tags">{it.tags.map((t) => <span key={t} className="otile__tag">{t}</span>)}</span>
                  <span className="lc-card__go" aria-hidden="true"><Arrow /></span>
                </span>
              </a>
            ))}
            <a className="lc-card lc-card--cta" href="#kontakt">
              <span className="lc-card__body">
                <span className="lc-card__name">Nie wiesz, który zabieg wybrać?</span>
                <span className="lc-card__txt">Na konsultacji ocenimy skórę i dobierzemy zabieg do Twojego problemu.</span>
                <span className="fcard__btn">Umów konsultację <Arrow /></span>
              </span>
            </a>
          </div>
          )}
        </div>
      </section>

      {/* 2b · JAK TO DZIAŁA — animacja (opcjonalna) */}
      {c.how && (
        <section className="tp-sec">
          <div className="tp-in tp-how">
            <div className="tp-how__art">{(() => { const A = ART[c.how.art]; return <A />; })()}</div>
            <div className="tp-how__copy">
              <h2 className="h2 tp-h">Jak to <em>działa</em></h2>
              <p className="tp-intro">{c.how.intro}</p>
              <p className="tp-sub">{c.how.lead}</p>
              <ul className="tp-checks">{c.how.points.map((p) => <li key={p}><span className="visit__pi"><svg><use href="#i-check" /></svg></span>{p}</li>)}</ul>
            </div>
          </div>
        </section>
      )}

      {/* 3 · AUTORSKI ELEMENT DZIAŁU — urządzenia w akcji / mapa twarzy z osią efektu / dobieracz peelingu */}
      {c.feature?.kind === "devices" && (
        <section className="tp-sec">
          <div className="tp-in">
            <div className="tp-head"><h2 className="h2 tp-h">{c.feature.title[0]} <em>{c.feature.title[1]}</em></h2><p className="tp-sub">{c.feature.lead}</p></div>
            <DeviceLab f={c.feature} />
          </div>
        </section>
      )}
      {c.feature?.kind === "face" && (
        <>
          <section className="tp-sec">
            <div className="tp-in">
              <div className="tp-head"><h2 className="h2 tp-h">{c.feature.title[0]} <em>{c.feature.title[1]}</em></h2><p className="tp-sub">{c.feature.lead}</p></div>
              <FaceMap f={c.feature} />
            </div>
          </section>
          <section className="tp-sec">
            <div className="tp-in">
              <div className="tp-head"><h2 className="h2 tp-h">{c.feature.timeline.title[0]} <em>{c.feature.timeline.title[1]}</em></h2><p className="tp-sub">{c.feature.timeline.lead}</p></div>
              <EffectTimeline t={c.feature.timeline} />
            </div>
          </section>
        </>
      )}
      {c.feature?.kind === "peels" && (
        <>
          <section className="tp-sec">
            <div className="tp-in">
              <div className="tp-head"><h2 className="h2 tp-h">{c.feature.title[0]} <em>{c.feature.title[1]}</em></h2><p className="tp-sub">{c.feature.lead}</p></div>
              <PeelPicker f={c.feature} />
            </div>
          </section>
        </>
      )}

      {c.targets && ((t) => (
        <>
      {/* 3 · JEDNO ŚWIATŁO, RÓŻNE CELE */}
      <section className="tp-sec">
        <div className="tp-in">
          <div className="lc-tg">
            <div className="lc-tg__copy">
              <h2 className="h2 tp-h">{t.title ? <>{t.title[0]} <em>{t.title[1]}</em></> : <>Jedno światło, <em>różne cele</em></>}</h2>
              <p className="tp-sub">{t.lead}</p>
            </div>
            <ul className="lc-tg__list">
              {t.list.map((t) => (
                <li key={t.name}><span className="lc-tg__dot" style={{ ["--tone" as string]: t.tone }} aria-hidden="true" /><b>{t.name}</b><span>{t.hit}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

        </>
      ))(c.targets)}

      {c.ba.length > 0 && (
        <>
      {/* 4 · EFEKTY */}
      <section className="tp-sec">
        <div className="tp-in">
          <div className="tp-head"><h2 className="h2 tp-h">Efekty <em>przed i po</em></h2><p className="tp-sub">Prawdziwe efekty z naszego salonu. Po lewej przed, po prawej po serii zabiegów.</p></div>
          <TpCarousel className={`tp-ba lc-ba lc-ba--${c.ba.length}`} label="Efekty przed i po">
            {c.ba.map((b) => (
              <a className="bai" key={b.img} href={b.href}>
                <span className="ba ba--split" style={{ ["--pos" as string]: "50%" }}>
                  <Image className="media" src={b.img} alt={`${b.title}: przed i po`} fill sizes="(max-width: 900px) 80vw, 24vw" />
                  <span className="tag tag--glass ba__lbl ba__lbl--l">Przed</span>
                  <span className="tag tag--solid ba__lbl ba__lbl--r">Po</span>
                  <span className="ba__line"></span>
                </span>
                <span className="lc-ba__cap"><b>{b.title}</b><Arrow /></span>
              </a>
            ))}
          </TpCarousel>
        </div>
      </section>
        </>
      )}

      {/* 4b · OKIEM KOSMETOLOGA — wiedza ze źródłami (opcjonalne) */}
      {c.knowledge && (
        <section className="tp-sec">
          <div className="tp-in"><Knowledge k={c.knowledge} /></div>
        </section>
      )}

      {/* 5 · WIZYTA */}
      <section className="tp-sec">
        <div className="tp-in">
          <div className="tp-head"><h2 className="h2 tp-h">Jak wygląda <em>wizyta</em></h2><p className="tp-sub">{c.visitLead ?? "Każdy zabieg zaczynamy od oceny skóry. Zwykle potrzebna jest seria, przy pakietach 3 i 5 zabiegów płacisz mniej."}</p></div>
          <TpCarousel className="tp-visit" label="Etapy wizyty">
            {c.visit.map((v) => (
              <div key={v.title}>
                <span className="tp-visit__img"><Image src={v.img} alt="" fill sizes="(max-width: 900px) 80vw, 30vw" /><span className="tp-visit__k">{v.k}</span></span>
                <b>{v.title}</b><p>{v.txt}</p>
              </div>
            ))}
          </TpCarousel>
        </div>
      </section>

      {c.devices.length > 0 && (
        <>
      {/* 6 · SPRZĘT */}
      <section className="tp-sec">
        <div className="tp-in">
          <h2 className="h2 tp-h">Na czym <em>pracujemy</em></h2>
          <div className="lc-dev">
            {c.devices.map((d) => (
              <figure key={d.name} className="lc-dev__card">
                <span className="lc-dev__img"><Image src={d.img} alt={d.name} fill sizes="(max-width: 900px) 100vw, 50vw" /></span>
                <figcaption>
                  <b>{d.name}</b><p>{d.txt}</p>
                  <span className="otile__tags">{d.chips.map((x) => <span key={x} className="otile__tag">{x}</span>)}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
        </>
      )}

      {/* 7 · BEZPIECZEŃSTWO */}
      <section className="tp-sec">
        <div className="tp-in">
          <div className="tp-head"><h2 className="h2 tp-h">Bezpieczeństwo <em>przede wszystkim</em></h2><p className="tp-sub">Każdy zabieg poprzedza wywiad. Ostateczną decyzję podejmuje specjalistka po ocenie skóry.</p></div>
          <div className="tp-safe">
            <div className="tp-safe__col"><h3>Kiedy nie wykonujemy zabiegów</h3><ul>{c.safety.no.map((s) => <li key={s}><span className="tp-x">×</span>{s}</li>)}</ul></div>
            <div className="tp-safe__col"><h3>Jak się przygotować</h3><ul>{c.safety.prep.map((s) => <li key={s}><span className="visit__pi"><svg><use href="#i-check" /></svg></span>{s}</li>)}</ul></div>
          </div>
        </div>
      </section>

      {/* 7b · GDY ZABIEGI TO ZA MAŁO — przejście do innej strony (opcjonalne) */}
      {c.beyond && (
        <section className="tp-sec">
          <div className="tp-in">
            <a className="lc-beyond" href={c.beyond.href} target="_blank" rel="noopener">
              <span className="lc-beyond__img"><Image src={c.beyond.img} alt="" fill sizes="(max-width: 900px) 100vw, 40vw" /></span>
              <span className="lc-beyond__body">
                <span className="h2 lc-beyond__t">{c.beyond.title[0]} <em>{c.beyond.title[1]}</em></span>
                <span className="lc-beyond__txt">{c.beyond.txt}</span>
                <span className="lc-beyond__btn">{c.beyond.btn} <Arrow /></span>
              </span>
            </a>
          </div>
        </section>
      )}

      {/* 8 · PYTANIA */}
      <section className="tp-sec">
        <div className="tp-in tp-faq">
          <h2 className="h2 tp-h">Najczęstsze <em>pytania</em></h2>
          <div>{c.faq.map((f) => <details key={f.q} className="tp-qa"><summary>{f.q}<span aria-hidden="true">+</span></summary><p>{f.a}</p></details>)}</div>
        </div>
      </section>
    </>
  );
}
