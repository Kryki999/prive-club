import Image from "next/image";
import type { Treatment } from "@/data/zabiegi";
import { FLAGSHIP } from "@/data/home";
import { IplArt } from "./IplArt";
import { TpCarousel } from "./TpCarousel";

/* Szablon podstrony zabiegu (landing pod reklamy). Kolejność = pytania klientki:
   czy to dla mnie → jak to działa → jak wygląda cały proces → na co pomaga → efekty → na czym → bezpieczeństwo
   → cena i kto wykonuje → pytania → podobne zabiegi → rezerwacja. Treść: src/data/zabiegi.ts. */

const TEAM_PH = [
  { img: "/media/team/julia-plackowska.jpg", pos: "50% 20%" },
  { img: "/media/team/monika-reszczynska.jpg", pos: "50% 20%" },
  { img: "/media/team/malgorzata-kos.jpg", pos: "50% 20%" },
];

const Arrow = () => <svg aria-hidden="true"><use href="#i-arrow" /></svg>;

export function TreatmentPage({ t }: { t: Treatment }) {
  const related = FLAGSHIP.filter((f) => !f.name.toLowerCase().includes("naczyn")).slice(0, 4);
  return (
    <>
      {/* 1 · HERO — obietnica, konkrety, film z zabiegu */}
      <section className="tp-hero">
        <div className="tp-hero__in">
          <div className="tp-hero__copy">
            <nav className="tp-crumb" aria-label="Ścieżka"><a href="/">Strona główna</a><span aria-hidden="true">/</span><a href={t.catHref}>{t.cat}</a></nav>
            <h1 className="display tp-hero__t">{t.name} <em>{t.nameEm}</em></h1>
            <p className="tp-hero__lead">{t.promise}</p>
            <div className="tp-hero__cta">
              <a className="btn btn-book" href="#kontakt">Umów konsultację <span className="btn__ic"><svg><use href="#i-cal" /></svg></span></a>
              <a className="tp-call" href="tel:+48506815708"><span className="tp-call__ic"><svg><use href="#i-phone" /></svg></span>Zadzwoń</a>
            </div>
            <ul className="tp-facts">
              {t.facts.map((f) => (
                <li key={f.k}><span>{f.k}</span><b>{f.v}</b></li>
              ))}
            </ul>
          </div>
          {/* film z zabiegu — otwiera się w odtwarzaczu rolek (kit.ts: a.reel[data-reel]), nie gra w tle */}
          <a className="reel tp-film" href="#" data-reel="" data-title={t.video.title} data-cat={t.cat} aria-label={`Odtwórz film: ${t.name} ${t.nameEm}`}>
            <Image src={t.video.poster} alt="" fill sizes="(max-width: 900px) 100vw, 420px" priority />
            <span className="tp-film__play" aria-hidden="true"><svg><use href="#i-play" /></svg></span>
            <span className="tp-film__cap"><b>Zobacz zabieg</b><span>{t.video.dur}</span></span>
          </a>
        </div>
      </section>

      {/* 2 · JAK TO DZIAŁA — animacja zamiast akapitów */}
      <section className="tp-sec">
        <div className="tp-in tp-how">
          <div className="tp-how__art"><IplArt /></div>
          <div className="tp-how__copy">
            <h2 className="h2 tp-h">Jak to <em>działa</em></h2>
            <p className="tp-intro">{t.how.intro}</p>
            <p className="tp-sub">{t.how.lead}</p>
            <ul className="tp-checks">{t.how.points.map((p) => <li key={p}><span className="visit__pi"><svg><use href="#i-check" /></svg></span>{p}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* 3 · CAŁY PROCES — wizyta krok po kroku + seria zabiegów */}
      <section className="tp-sec">
        <div className="tp-in">
          <div className="tp-head"><h2 className="h2 tp-h">Jak wygląda <em>cały proces</em></h2><p className="tp-sub">{t.series.note}</p></div>
          <TpCarousel className="tp-visit" label="Etapy wizyty">
            {t.visit.map((v) => (
              <div key={v.title}>
                <span className="tp-visit__img"><Image src={v.img} alt="" fill sizes="(max-width: 900px) 80vw, 30vw" /><span className="tp-visit__k">{v.k}</span></span>
                <b>{v.title}</b><p>{v.txt}</p>
              </div>
            ))}
          </TpCarousel>
          {/* seria: każdy krok = odstęp + co się dzieje ze skórą + próbka skóry, na której naczynka bledną */}
          <div className="tp-ser">
            <div className="tp-ser__top">
              <h3 className="tp-ser__t">{t.series.title}</h3>
              <ul className="tp-ser__packs">{t.series.packs.map(([k, v]) => <li key={k}>{k} <b>{v}</b></li>)}</ul>
            </div>
            <ol className="tp-ser__steps">
              {t.series.steps.map((st, i) => (
                <li key={st.k} className={i === t.series.steps.length - 1 ? "is-end" : undefined}>
                  <svg className="tp-ser__skin" viewBox="0 0 120 80" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                    <rect width="120" height="80" rx="14" fill="#f3d5c6" />
                    <rect width="120" height="80" rx="14" fill="#e9a99a" opacity={st.lvl * .55} />
                    <g fill="none" stroke="#c42b42" strokeLinecap="round" opacity={st.lvl}>
                      <path d="M8 26 C 30 16, 44 36, 64 26 S 96 18, 112 30" strokeWidth="2.4" />
                      <path d="M40 30 C 46 40, 58 44, 62 56" strokeWidth="1.6" />
                      <path d="M14 58 C 34 50, 52 66, 74 58 S 100 52, 108 62" strokeWidth="2" />
                      <path d="M86 24 C 84 34, 92 40, 90 50" strokeWidth="1.4" />
                    </g>
                  </svg>
                  <span className="tp-ser__k">{st.k}</span>
                  <span className="tp-ser__when">{st.when}</span>
                  <p>{st.txt}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 4 · NA CO POMAGA */}
      <section className="tp-sec">
        <div className="tp-in">
          <div className="tp-head"><h2 className="h2 tp-h">Na co <em>pomaga</em></h2><p className="tp-sub">{t.problemsLead}</p></div>
          <div className="tp-problems">
            {t.problems.map((p) => (
              <figure className="tp-prob" key={p.name}>
                <span className="tp-prob__img"><Image src={p.img} alt="" fill sizes="(max-width: 760px) 50vw, 25vw" /></span>
                <figcaption><b>{p.name}</b><span>{p.txt}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 5 · EFEKTY — tylko z tego zabiegu */}
      <section className="tp-sec">
        <div className="tp-in">
          <div className="tp-head"><h2 className="h2 tp-h">Efekty <em>przed i po</em></h2><p className="tp-sub">Prawdziwe efekty z naszego salonu. Po lewej przed, po prawej po serii zabiegów.</p></div>
          <TpCarousel className="tp-ba" label="Efekty przed i po">
            {t.ba.map((b) => (
              <figure className="bai" key={b.img}>
                <div className="ba ba--split" style={{ ["--pos" as string]: "50%" }}>
                  <Image className="media" src={b.img} alt={`${b.title}: przed i po`} fill sizes="(max-width: 900px) 80vw, 30vw" />
                  <span className="tag tag--glass ba__lbl ba__lbl--l">Przed</span>
                  <span className="tag tag--solid ba__lbl ba__lbl--r">Po</span>
                  <span className="ba__line"></span>
                </div>
                <figcaption><b>{b.title}</b></figcaption>
              </figure>
            ))}
          </TpCarousel>
        </div>
      </section>

      {/* 6 · SPRZĘT */}
      <section className="tp-sec">
        <div className="tp-in">
          <div className="tp-dev">
            <span className="tp-dev__img"><Image src={t.device.img} alt={t.device.name} fill sizes="(max-width: 900px) 100vw, 50vw" /></span>
            <div className="tp-dev__copy">
              <p className="tp-dev__k">Na czym pracujemy</p>
              <h2 className="h2 tp-dev__t">{t.device.name}</h2>
              <p>{t.device.txt}</p>
              <div className="otile__tags">{t.device.chips.map((c) => <span key={c} className="otile__tag">{c}</span>)}</div>
            </div>
          </div>
        </div>
      </section>

      {/* 7 · BEZPIECZEŃSTWO */}
      <section className="tp-sec">
        <div className="tp-in">
          <div className="tp-head"><h2 className="h2 tp-h">Bezpieczeństwo <em>przede wszystkim</em></h2><p className="tp-sub">Każdy zabieg poprzedza wywiad. Ostateczną decyzję podejmuje specjalistka po diagnozie.</p></div>
          <div className="tp-safe">
            <div className="tp-safe__col"><h3>Kiedy nie wykonujemy zabiegu</h3><ul>{t.safety.no.map((s) => <li key={s}><span className="tp-x">×</span>{s}</li>)}</ul></div>
            <div className="tp-safe__col"><h3>Jak się przygotować</h3><ul>{t.safety.prep.map((s) => <li key={s}><span className="visit__pi"><svg><use href="#i-check" /></svg></span>{s}</li>)}</ul></div>
          </div>
        </div>
      </section>

      {/* 8 · CENA I KTO WYKONUJE */}
      <section className="tp-sec">
        <div className="tp-in tp-duo">
          <div className="tp-price">
            <p className="tp-dev__k">Cena</p>
            <p className="tp-price__v">{t.price.from}</p>
            <p>{t.price.note}</p>
            <ul className="tp-plist">{t.price.list.map(([k, v]) => <li key={k}><span>{k}</span><b>{v}</b></li>)}</ul>
            <a className="btn btn-book" href="#kontakt">Umów konsultację <span className="btn__ic"><svg><use href="#i-cal" /></svg></span></a>
          </div>
          {/* zabiegi wykonuje kilka specjalistek — zamiast jednego nazwiska: zespół, doświadczenie salonu, link do zespołu */}
          <div className="tp-team">
            <div className="tp-team__ph">
              {TEAM_PH.map((m) => <span key={m.img} className="tp-team__img"><Image src={m.img} alt="" fill sizes="(max-width: 900px) 30vw, 12vw" style={{ objectPosition: m.pos }} /></span>)}
            </div>
            <p className="tp-dev__k">Kto wykonuje zabieg</p>
            <b className="tp-team__t">Nasze specjalistki</b>
            <p>Zabieg wykonuje jedna ze specjalistek z naszego zespołu, zawsze po ocenie skóry.</p>
            <ul className="tp-team__facts"><li><b>14+ lat</b>w branży</li><li><b>48 000+</b>klientek od 2012</li></ul>
            <a className="tp-team__more" href="/#ekspertka">Poznaj zespół <Arrow /></a>
          </div>
        </div>
      </section>

      {/* 9 · PYTANIA */}
      <section className="tp-sec">
        <div className="tp-in tp-faq">
          <h2 className="h2 tp-h">Najczęstsze <em>pytania</em></h2>
          <div>
            {t.faq.map((f) => (
              <details key={f.q} className="tp-qa"><summary>{f.q}<span aria-hidden="true">+</span></summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      {/* 10 · PODOBNE ZABIEGI */}
      <section className="tp-sec">
        <div className="tp-in">
          <h2 className="h2 tp-h">Może Cię też <em>zainteresować</em></h2>
          <TpCarousel className="tp-rel" label="Podobne zabiegi">
            {related.map((f) => (
              <a key={f.name} className="fcard" href={f.href}>
                <span className="fcard__img"><Image src={f.img} alt="" fill sizes="(max-width: 760px) 70vw, 25vw" /></span>
                <span className="fcard__body"><span className="fcard__name">{f.name}</span><span className="fcard__for">{f.for}</span><span className="fcard__more">Szczegóły zabiegu <Arrow /></span></span>
              </a>
            ))}
          </TpCarousel>
        </div>
      </section>
    </>
  );
}
