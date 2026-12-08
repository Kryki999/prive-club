import { baStyle } from "@/data/ba-ar";
import Image from "next/image";
import type { Treatment } from "@/data/zabiegi";
import { FLAGSHIP } from "@/data/home";
import { IplArt } from "./IplArt";
import { ShrArt } from "./ShrArt";
import { HairCycle } from "./HairCycle";
import { PricePicker } from "./PricePicker";
import { Knowledge } from "./Knowledge";
import { AfterDays } from "./AfterDays";
import { AcneModes } from "./AcneModes";
import { AreaBuilder } from "./AreaBuilder";
import { BodyArt, type BodyVariant } from "./BodyArt";
import { AcidArt, type AcidVariant } from "./AcidArt";
import { CareArt, type CareVariant } from "./CareArt";
import { NeedleArt, type NeedleVariant } from "./NeedleArt";
import { IngredientsLab, DepthLab } from "./MesoLabs";
import { BloodLab, StimLab } from "./BioLabs";
import { CelluliteStages, FatCell } from "./BodyLabs";
import { PackTable } from "./PackTable";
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
  const related = t.related ?? FLAGSHIP.filter((f) => !f.name.toLowerCase().includes("naczyn")).slice(0, 4);
  const [pT, pEm] = t.problemsTitle ?? ["Na co", "pomaga"];
  return (
    <>
      {/* 1 · HERO — obietnica, konkrety, film z zabiegu */}
      <section className="tp-hero">
        <div className="tp-hero__in">
          <div className="tp-hero__copy">
            <nav className="tp-crumb" aria-label="Ścieżka"><a href="/">Strona główna</a><span aria-hidden="true">/</span><a href={t.catHref}>{t.cat}</a></nav>
            <h1 className={`display tp-hero__t${((m) => m > 15 ? " tp-hero__t--long tp-hero__t--xlong" : m > 13 ? " tp-hero__t--long" : "")(Math.max(...`${t.name} ${t.nameEm}`.split(" ").map(w => w.length)))}`}>{t.name} <em>{t.nameEm}</em></h1>
            <p className="tp-hero__lead">{t.promise}</p>
            <div className="tp-hero__cta">
              <a className="btn btn-book" href="#kontakt" data-book="" data-book-src="Hero podstrony">Umów się <span className="btn__ic"><svg><use href="#i-cal" /></svg></span></a>
              <a className="tp-call" href="tel:+48506815708"><span className="tp-call__ic"><svg><use href="#i-phone" /></svg></span>Zadzwoń</a>
            </div>
            <ul className="tp-facts">
              {t.facts.map((f) => (
                <li key={f.k}><span>{f.k}</span><b>{f.v}</b></li>
              ))}
            </ul>
          </div>
          {/* film z zabiegu — otwiera się w odtwarzaczu rolek (kit.ts: a.reel[data-reel]), nie gra w tle */}
          {t.video.title ? (
            <a className="reel tp-film" href="#" data-reel="" data-here="" data-title={t.video.title} data-cat={t.cat} aria-label={`Odtwórz film: ${t.name} ${t.nameEm}`}>
              <Image src={t.video.poster} alt={`${t.name} ${t.nameEm} w salonie Privé w Gdańsku`} fill sizes="(max-width: 900px) 100vw, 420px" priority />
              <span className="tp-film__play" aria-hidden="true"><svg><use href="#i-play" /></svg></span>
              <span className="tp-film__cap"><b>Zobacz zabieg</b><span>{t.video.dur}</span></span>
            </a>
          ) : (
            /* brak filmu w materiałach: samo zdjęcie z zabiegu */
            <div className="tp-film tp-film--still"><Image src={t.video.poster} alt={`${t.name} ${t.nameEm} w Privé`} fill sizes="(max-width: 900px) 100vw, 420px" priority /></div>
          )}
        </div>
      </section>

      {/* 2 · JAK TO DZIAŁA — animacja zamiast akapitów */}
      <section className="tp-sec">
        <div className="tp-in tp-how">
          <div className="tp-how__art">{t.how.art === "shr" ? <ShrArt /> : t.how.art === "body" ? <BodyArt variant={t.how.variant as BodyVariant} /> : t.how.art === "needle" ? <NeedleArt variant={t.how.variant as NeedleVariant} /> : t.how.art === "acid" ? <AcidArt variant={t.how.variant as AcidVariant} /> : t.how.art === "care" ? <CareArt variant={t.how.variant as CareVariant} /> : <IplArt target={t.how.target} />}</div>
          <div className="tp-how__copy">
            <h2 className="h2 tp-h">Jak to <em>działa</em></h2>
            <p className="tp-intro">{t.how.intro}</p>
            <p className="tp-sub">{t.how.lead}</p>
            <ul className="tp-checks">{t.how.points.map((p) => <li key={p}><span className="visit__pi"><svg><use href="#i-check" /></svg></span>{p}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* 3 · NA CO POMAGA — zaraz pod animacją: najpierw jak działa, potem czy to mój problem */}
      <section className="tp-sec">
        <div className="tp-in">
          <div className="tp-head"><h2 className="h2 tp-h">{pT} <em>{pEm}</em></h2><p className="tp-sub">{t.problemsLead}</p></div>
          <div className="tp-problems">
            {t.problems.map((p) => (
              <figure className="tp-prob" key={p.name}>
                <span className="tp-prob__img"><Image src={p.img} alt={p.name} fill sizes="(max-width: 760px) 50vw, 25vw" /></span>
                <figcaption><b>{p.name}</b><span>{p.txt}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 4 · CAŁY PROCES — wizyta krok po kroku + seria zabiegów */}
      <section className="tp-sec">
        <div className="tp-in">
          <div className="tp-head"><h2 className="h2 tp-h">Jak wygląda <em>cały proces</em></h2><p className="tp-sub">{t.series.note}</p></div>
          <TpCarousel className="tp-visit" label="Etapy wizyty">
            {t.visit.map((v) => (
              <div key={v.title}>
                <span className="tp-visit__img"><Image src={v.img} alt={v.title} fill sizes="(max-width: 900px) 80vw, 30vw" /><span className="tp-visit__k">{v.k}</span></span>
                <b>{v.title}</b><p>{v.txt}</p>
              </div>
            ))}
          </TpCarousel>
          {t.series.kind === "hair" ? (
            <HairCycle title={t.series.title} note={t.series.cycleNote ?? ""} packs={t.series.packs} />
          ) : t.series.kind === "after" || t.series.kind === "acne" || t.series.kind === "cellulite" || t.series.kind === "fatcell" || t.series.kind === "ingredients" || t.series.kind === "depth" || t.series.kind === "blood" || t.series.kind === "stim" ? null : (
            /* seria: każdy krok = odstęp + co się dzieje ze skórą + próbka skóry, na której naczynka bledną */
            <div className="tp-ser">
              <div className="tp-ser__top">
                <h3 className="tp-ser__t">{t.series.title}</h3>
                <ul className="tp-ser__packs">{t.series.packs.map(([k, v]) => <li key={k}>{k} <b>{v}</b></li>)}</ul>
              </div>
              <ol className="tp-ser__steps" style={{ ["--n" as string]: t.series.steps.length }}>
                {t.series.steps.map((st, i) => (
                  <li key={st.k} className={i === t.series.steps.length - 1 ? "is-end" : undefined}>
                    <svg className="tp-ser__skin" viewBox="0 0 120 80" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                      <rect width="120" height="80" rx="14" fill="#f3d5c6" />
                      {(t.series.swatch ?? "vessels") === "vessels" && (
                        <>
                          <rect width="120" height="80" rx="14" fill="#e9a99a" opacity={st.lvl * .55} />
                          <g fill="none" stroke="#c42b42" strokeLinecap="round" opacity={st.lvl}>
                            <path d="M8 26 C 30 16, 44 36, 64 26 S 96 18, 112 30" strokeWidth="2.4" />
                            <path d="M40 30 C 46 40, 58 44, 62 56" strokeWidth="1.6" />
                            <path d="M14 58 C 34 50, 52 66, 74 58 S 100 52, 108 62" strokeWidth="2" />
                            <path d="M86 24 C 84 34, 92 40, 90 50" strokeWidth="1.4" />
                          </g>
                        </>
                      )}
                      {t.series.swatch === "tone" && (
                        <g opacity={st.lvl}>
                          {[[24, 22, 9], [70, 18, 6], [92, 46, 10], [40, 56, 7], [62, 40, 5], [14, 64, 5]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#b98161" opacity=".7" />)}
                          <ellipse cx="78" cy="62" rx="26" ry="12" fill="#e58f86" opacity=".45" />
                        </g>
                      )}
                      {t.series.swatch === "cellulite" && (
                        <g fill="none" stroke="#cf8f7a" strokeLinecap="round" opacity={.3 + st.lvl * .7}>
                          <rect x="-10" y="-10" width="140" height="100" fill="#e9b4a2" stroke="none" opacity={st.lvl * .35} />
                          {/* relief skóry: im mniejsza fala linii, tym gładsza skóra */}
                          {[22, 42, 62].map((y, r) => {
                            const a = .6 + st.lvl * 7;
                            let d = `M${-6 - r * 7} ${y}`;
                            for (let k = 0; k < 8; k++) d += ` q 9 ${(k + r) % 2 ? a : -a * .7} 19 0`;
                            return <path key={y} d={d} strokeWidth={1.8 + st.lvl * .8} />;
                          })}
                        </g>
                      )}
                      {t.series.swatch === "scar" && (
                        <g fill="none" strokeLinecap="round">
                          {/* blizna: jaśniejsze, uniesione pasmo, które wtapia się w skórę */}
                          <path d="M14 46 C 40 30, 70 54, 106 36" stroke="#f7e2d8" strokeWidth={4 + st.lvl * 8} opacity={.3 + st.lvl * .7} />
                          <path d="M14 46 C 40 30, 70 54, 106 36" stroke="#d9a493" strokeWidth="1.4" opacity={st.lvl} />
                          {[30, 50, 70, 90].map((x) => <path key={x} d={`M${x} ${40 + (x % 3) * 2 - 7} v 12`} stroke="#d9a493" strokeWidth="1.2" opacity={st.lvl * .8} />)}
                        </g>
                      )}
                      {t.series.swatch === "fat" && (
                        <g fill="none" strokeLinecap="round">
                          {/* zarys podbródka i szyi: fałd pod brodą zmniejsza się z serią */}
                          <rect x="-10" y="-10" width="140" height="100" fill="#ecc7b4" stroke="none" opacity=".35" />
                          <path d={`M20 18 C 40 30, 52 34, 60 ${34 + st.lvl * 14} C 66 ${46 + st.lvl * 16}, 74 ${60 + st.lvl * 6}, 96 66`} stroke="#b98a7a" strokeWidth="2.4" />
                        </g>
                      )}
                      {t.series.swatch === "lines" && (
                        <g fill="none" strokeLinecap="round" stroke="#b98a7a">
                          {/* drobne zmarszczki spłycają się z serią */}
                          <rect x="-10" y="-10" width="140" height="100" fill="#e3b8a6" stroke="none" opacity={st.lvl * .3} />
                          {[20, 34, 48, 62].map((y, r) => <path key={y} d={`M${10 + r * 4} ${y} q 25 ${-3 - st.lvl * 5} 50 0 t 50 0`} strokeWidth={1 + st.lvl * 1.8} opacity={.2 + st.lvl * .75} />)}
                        </g>
                      )}
                      {t.series.swatch === "hair" && (
                        <g fill="none" strokeLinecap="round">
                          {/* skóra głowy: z serią przybywa włosów (gęstość rośnie, skóra mniej prześwituje) */}
                          <rect x="-10" y="-10" width="140" height="100" fill="#ecc7b4" stroke="none" opacity=".5" />
                          {Array.from({ length: 48 }, (_, i) => {
                            if (i >= Math.round(48 * (.3 + (1 - st.lvl) * .7))) return null;
                            const x = 6 + ((i * .7548777) % 1) * 108, y = 10 + ((i * .5698403) % 1) * 62; // ciąg R2: równomierny rozkład
                            return <path key={i} d={`M${x} ${y + 12} q ${((i % 3) - 1) * 3} -7 ${i % 2 ? 4 : -4} -14`} stroke="#5b4036" strokeWidth={1.2 + (1 - st.lvl) * .6} />;
                          })}
                        </g>
                      )}
                      {t.series.swatch === "dots" && (
                        <g stroke="none">
                          {/* trychopigmentacja: punkty pigmentu gęstnieją z każdą sesją i zmniejszają kontrast skóry */}
                          <rect x="-10" y="-10" width="140" height="100" fill="#ecc7b4" opacity=".5" />
                          {Array.from({ length: 140 }, (_, i) => {
                            if (i >= Math.round(140 * (.25 + (1 - st.lvl) * .75))) return null;
                            const x = 4 + ((i * .7548777) % 1) * 112, y = 4 + ((i * .5698403) % 1) * 72; // ciąg R2: równomierny rozkład
                            return <circle key={i} cx={x} cy={y} r={1.05} fill="#4a3a34" opacity=".85" />;
                          })}
                        </g>
                      )}
                      {t.series.swatch === "shadow" && (
                        <g fill="none" strokeLinecap="round">
                          {/* okolica oka: łuk powieki, cień pod okiem i drobne zmarszczki bledną z serią */}
                          <rect x="-10" y="-10" width="140" height="100" fill="#d9a7b3" opacity={st.lvl * .35} />
                          <path d="M18 30 Q 60 8 102 30" stroke="#b98a7a" strokeWidth="2.2" />
                          <path d="M30 30 Q 60 44 90 30" stroke="#b98a7a" strokeWidth="1.8" />
                          <path d="M22 48 Q 60 70 98 48" stroke="#8d6a8c" strokeWidth={2 + st.lvl * 5} opacity={.15 + st.lvl * .6} />
                          {[[96, 34], [100, 40], [98, 46]].map(([x, y]) => <path key={y} d={`M${x} ${y} l12 ${(y - 40) * .6}`} stroke="#b98a7a" strokeWidth="1.4" opacity={.2 + st.lvl * .8} />)}
                        </g>
                      )}
                    </svg>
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

      {/* 4b · MODUŁ AUTORSKI w układzie „lab” (ilustracja + przyciski/fakty) — pod całym procesem, nie pod animacją „Jak to działa” */}
      {(t.series.kind === "after" && t.series.days) || (t.series.kind === "acne" && t.series.modes) || ((t.series.kind === "cellulite" || t.series.kind === "fatcell" || t.series.kind === "ingredients" || t.series.kind === "depth" || t.series.kind === "blood" || t.series.kind === "stim") && t.series.labSteps) ? (
        <section className="tp-sec">
          <div className="tp-in">
            {t.series.kind === "after" && t.series.days && <AfterDays title={t.series.labTitle ?? ["Co dzieje się", "po zabiegu"]} lead={t.series.cycleNote ?? ""} days={t.series.days} note={t.series.labNote} />}
            {t.series.kind === "cellulite" && t.series.labSteps && <CelluliteStages title={t.series.labTitle ?? ["Cztery stopnie", "cellulitu"]} lead={t.series.cycleNote ?? ""} steps={t.series.labSteps} note={t.series.labNote} />}
            {t.series.kind === "fatcell" && t.series.labSteps && <FatCell title={t.series.labTitle ?? ["Co dzieje się", "z komórką tłuszczową"]} lead={t.series.cycleNote ?? ""} steps={t.series.labSteps} note={t.series.labNote} />}
            {t.series.kind === "ingredients" && t.series.labSteps && <IngredientsLab title={t.series.labTitle ?? ["Co jest", "w preparacie"]} lead={t.series.cycleNote ?? ""} steps={t.series.labSteps} note={t.series.labNote} />}
            {t.series.kind === "blood" && t.series.labSteps && <BloodLab title={t.series.labTitle ?? ["Z Twojej krwi", "do skóry"]} lead={t.series.cycleNote ?? ""} steps={t.series.labSteps} note={t.series.labNote} />}
            {t.series.kind === "stim" && t.series.labSteps && <StimLab title={t.series.labTitle ?? ["Stymulator,", "nie wypełniacz"]} lead={t.series.cycleNote ?? ""} steps={t.series.labSteps} note={t.series.labNote} />}
            {t.series.kind === "depth" && t.series.labSteps && <DepthLab title={t.series.labTitle ?? ["Jak głęboko", "pracują igły"]} lead={t.series.cycleNote ?? ""} steps={t.series.labSteps} note={t.series.labNote} />}
            {t.series.kind === "acne" && t.series.modes && <AcneModes title={t.series.labTitle ?? ["Dwa rodzaje", "trądziku"]} lead={t.series.cycleNote ?? ""} modes={t.series.modes} />}
          </div>
        </section>
      ) : null}

      {/* 5 · EFEKTY — tylko z tego zabiegu; bez zdjęć sekcji nie ma */}
      {t.ba.length > 0 && (
      <section className="tp-sec">
        <div className="tp-in">
          <div className="tp-head"><h2 className="h2 tp-h">Efekty <em>przed i po</em></h2><p className="tp-sub">Prawdziwe efekty z naszego salonu. Po lewej przed, po prawej po serii zabiegów.</p></div>
          <TpCarousel className={`tp-ba tp-ba--${t.ba.length}`} label="Efekty przed i po">
            {t.ba.map((b) => (
              <figure className="bai" key={b.img}>
                <div className={`ba ba--split${b.tb ? " ba--tb" : ""}`} style={baStyle(b.img)}>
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
      )}

      {/* 5b · OKIEM KOSMETOLOGA — fakty z badań, źródła tylko w danych */}
      {t.knowledge && (
        <section className="tp-sec">
          <div className="tp-in"><Knowledge k={t.knowledge} /></div>
        </section>
      )}

      {/* 6 · SPRZĘT */}
      <section className="tp-sec">
        <div className="tp-in">
          <div className="tp-dev">
            <span className="tp-dev__img"><Image src={t.device.img} alt={t.device.name} fill sizes="(max-width: 900px) 100vw, 50vw" /></span>
            <div className="tp-dev__copy">
              <p className="tp-dev__k">Na czym pracujemy</p>
              <h2 className={`h2 tp-dev__t${Math.max(...t.device.name.split(" ").map((w) => w.length)) > 12 ? " tp-dev__t--long" : ""}`}>{t.device.name}</h2>
              <p>{t.device.txt}</p>
              {t.device.pair && <ul className="tp-dev__pair">{t.device.pair.map((d) => <li key={d.name}><b>{d.name}</b><span>{d.txt}</span></li>)}</ul>}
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
            {t.price.packs ? <PackTable options={t.price.packs.options} extra={t.price.packs.extra} /> : t.price.area ? <AreaBuilder areas={t.price.area.areas} packs={t.price.area.packs} /> : t.price.picker ? <PricePicker groups={t.price.picker} /> : <ul className="tp-plist">{t.price.list.map(([k, v]) => <li key={k}><span>{k}</span><b>{v}</b></li>)}</ul>}
            <div className="tp-book" data-book-src="Sekcja: Cena">
              <a className="btn btn-book" href="#kontakt" data-book="form">Umów konsultację <span className="btn__ic"><svg><use href="#i-cal" /></svg></span></a>
              <div className="tp-book__alt">
                <a href="https://booksy.com/pl-pl/98864_prive-beauty-hair_salon-kosmetyczny_20383_gdansk" target="_blank" rel="noopener"><svg><use href="#i-cal" /></svg><span><span className="tp-book__more">Termin w </span>Booksy</span></a>
                <a href="tel:+48506815708"><svg><use href="#i-phone" /></svg>Zadzwoń</a>
              </div>
            </div>
          </div>
          {/* zabiegi wykonuje kilka specjalistek — zamiast jednego nazwiska: zespół, doświadczenie salonu, link do zespołu */}
          <div className="tp-team">
            <div className="tp-team__ph">
              {TEAM_PH.map((m) => <span key={m.img} className="tp-team__img"><Image src={m.img} alt="Specjalistka salonu Privé Beauty & Hair" fill sizes="(max-width: 900px) 30vw, 12vw" style={{ objectPosition: m.pos }} /></span>)}
            </div>
            <p className="tp-dev__k">Kto wykonuje zabieg</p>
            <b className="tp-team__t">Nasze specjalistki</b>
            <p>Zabieg wykonuje jedna ze specjalistek z naszego zespołu, zawsze po ocenie skóry.</p>
            <ul className="tp-team__facts"><li><b>14+ lat</b>w branży</li><li><b>48 000+</b>klientek od 2012</li></ul>
            <a className="tp-team__more" href="/o-nas#zespol">Poznaj zespół <Arrow /></a>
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
          <TpCarousel className={`tp-rel tp-rel--${related.length}`} label="Podobne zabiegi">
            {related.map((f) => (
              <a key={f.name} className="fcard" href={f.href}>
                <span className="fcard__img"><Image src={f.img} alt={f.name} fill sizes="(max-width: 760px) 70vw, 25vw" /></span>
                <span className="fcard__body"><span className="fcard__name">{f.name}</span><span className="fcard__for">{f.for}</span><span className="fcard__more">Szczegóły zabiegu <Arrow /></span></span>
              </a>
            ))}
          </TpCarousel>
        </div>
      </section>
    </>
  );
}
