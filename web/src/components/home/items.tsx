/* Powtarzalne elementy strony głównej (dawniej generatory build.py / gen2.py). */
import type { BeforeAfter, OfferPanel, Opinion, ReelItem, VideoItem, World, Ph } from "@/data/home";
import { HANDLE } from "@/data/home";
import Image from "next/image";
import type { CSSProperties } from "react";
import { Rich } from "../Rich";

const Icon = ({ id }: { id: string }) => (
  <svg>
    <use href={`#i-${id}`} />
  </svg>
);

/** Rolka 9:16 w pasku pod hero (bez górnej belki) */
export function RailReel({ i, ph, title, cat, dur }: ReelItem & { i: number }) {
  return (
    <a className="reel reel--clean" href="#" data-reel={i} data-title={title} data-cat={cat} data-ph={ph}>
      <div className={`ph ph--${ph}`}></div>
      <span className="play"><Icon id="play" /></span>
      <div className="reel__bottom">
        <div>
          <p className="reel__title">{title}</p>
          <span className="reel__meta">{dur} · {cat}</span>
        </div>
      </div>
    </a>
  );
}

/** Rolka z belką (@handle, wyciszenie) — w panelach oferty */
export function Reel({ i, ph, title, cat, dur, className = "" }: { i: number; ph: Ph; title: string; cat: string; dur: string; className?: string }) {
  return (
    <a className={`reel ${className}`.trim()} href="#" data-reel={i} data-title={title} data-cat={cat} data-ph={ph}>
      <div className={`ph ph--${ph}`}></div>
      <div className="reel__top">
        <span className="reel__handle">{HANDLE}</span>
        <span className="reel__mute"><Icon id="mute" /></span>
      </div>
      <span className="play"><Icon id="play" /></span>
      <div className="reel__bottom">
        <div>
          <p className="reel__title">{title}</p>
          <span className="reel__meta">{dur} · {cat}</span>
        </div>
      </div>
      <div className="reel__progress"><span></span></div>
    </a>
  );
}

/** Karta filaru (Włosy / Twarz / Ciało) */
export function WorldCard({ ph, name, desc, chips, href }: World) {
  return (
    <a className="wcard" href={href} data-title={`Filar: ${name}`} data-cursor="">
      <span className={`ph ph--${ph}`}></span>
      <span className="wcard__name">{name}</span>
      <span className="wcard__body">
        <span className="wcard__d">{desc}</span>
        <span className="wcard__chips">
          {chips.map((c) => <span className="tag tag--glass" key={c}>{c}</span>)}
        </span>
        <span className="wcard__go">Zobacz zabiegi <Icon id="arrow" /></span>
      </span>
    </a>
  );
}

const PH_ROT: Ph[] = ["hair", "skin", "salon", "plum", "studio", "neon", "nails"];

/** Panel oferty: 3 karty kategorii 9:16 + rolka; panele najeżdżają na siebie (sticky) */
export function OfferPanelSection({ p, idx }: { p: OfferPanel; idx: number }) {
  const pre = p.id === "panowie" ? "Panowie: " : "";
  const off = (idx * 3) % PH_ROT.length;
  const rot = [...PH_ROT.slice(off), ...PH_ROT.slice(0, off)];
  const dark = p.tone === "dark";
  const kick = p.n ? `${p.n} / ${p.cat}` : p.cat;
  const btn = p.btn ?? `Cennik: ${p.cat.toLowerCase()}`;
  return (
    <section className={`panel panel--${p.tone}${dark ? " tone-dark" : ""}`} id={p.id} data-panel="">
      <div className="panel__in">
        <div className="panel__head">
          <div className="panel__title">
            <span className="kicker">{kick}</span>
            <h2 className="h2 panel__h"><Rich text={p.h} /></h2>
          </div>
          <div className="panel__aside">
            <p className="lead">{p.lead}</p>
            <a className={`btn ${dark ? "btn-light" : "btn-dark"} btn-sm panel__cta`} href={p.href ?? "#"}>
              {btn} <span className="btn__ic"><Icon id="arrow" /></span>
            </a>
          </div>
        </div>
        <div className="panel__grid">
          {p.cards.map(([t, d], k) => (
            <a className="vcard" href="#" data-title={`${pre}${t}`} data-cursor="" key={t}>
              <span className={`ph ph--${rot[k % rot.length]}`}></span>
              <span className="tag tag--glass vcard__tag">{p.cat}</span>
              <span className="vcard__body">
                <span className="vcard__t">{t}</span>
                <span className="vcard__d">{d}</span>
                <span className="vcard__go">Zarezerwuj w Booksy <Icon id="arrow-ur" /></span>
              </span>
            </a>
          ))}
          <Reel i={100 + idx} ph={p.ph} title={p.reel} cat={p.cat} dur="0:30" className="panel__reel" />
        </div>
        {/* telefon: cennik pod kartami, w jednej linii z kropkami karuzeli (kropki wstawia kit.ts) — najpierw oferta, potem cennik */}
        <div className="panel__foot" data-dots-slot="">
          <a className={`btn ${dark ? "btn-light" : "btn-dark"} btn-sm`} href={p.href ?? "#"}>
            {btn} <span className="btn__ic"><Icon id="arrow" /></span>
          </a>
        </div>
      </div>
    </section>
  );
}

/** Karta opinii (null = karta zbiorcza z Booksy) */
export function OpinionCard({ o }: { o: Opinion }) {
  if (!o)
    return (
      <article className="op op--sum">
        <div className="op__top">
          <span className="op__meta">Booksy · cały profil salonu</span>
          <span className="op__stars" aria-label="Średnia 4,9 na 5">★★★★★</span>
        </div>
        <p className="op__big">4,9<small> / 5</small></p>
        <p className="op__txt">Średnia z 2 170 opinii klientek salonu w Booksy.</p>
      </article>
    );
  return (
    <article className={`op${o.todo ? " op--todo" : ""}`}>
      <div className="op__top">
        <span className="op__meta">Booksy · <span className="todo">data</span></span>
        <span className={`tag op__tag op__tag--${o.tone}`}>{o.tag}</span>
      </div>
      <p className="op__who">
        {o.whoTodo ? <span className="todo">{o.who}</span> : o.who}
        <small>{o.svc} · {o.by}</small>
      </p>
      <p className="op__txt">„{o.txt}”</p>
    </article>
  );
}

/** Suwak przed / po */
export function BeforeAfterItem({ slug: k, title, cat, start, split }: BeforeAfter) {
  if (split != null) return (
    <figure className="bai">
      <div className="ba ba--split" style={{ "--pos": `${split}%` } as CSSProperties}>
        <Image className="media" src={`/media/ba/${k}.jpg`} alt={`${title} — przed (po lewej) i po (po prawej)`} fill sizes="(max-width: 900px) 78vw, 30vw" />
        <span className="tag tag--glass ba__lbl ba__lbl--l">Przed</span>
        <span className="tag tag--solid ba__lbl ba__lbl--r">Po</span>
        <span className="ba__line"></span>
      </div>
      <figcaption><b>{title}</b><span>{cat}</span></figcaption>
    </figure>
  );
  return (
    <figure className="bai">
      <div className="ba">
        <Image className="media" src={`/media/ba/${k}-przed.jpg`} alt={`${title} — przed`} fill sizes="(max-width: 900px) 78vw, 30vw" />
        <div className="ba__after">
          <Image className="media" src={`/media/ba/${k}-po.jpg`} alt={`${title} — po`} fill sizes="(max-width: 900px) 78vw, 30vw" />
        </div>
        <span className="tag tag--glass ba__lbl ba__lbl--l">Przed</span>
        <span className="tag tag--solid ba__lbl ba__lbl--r">Po</span>
        <span className="ba__line"></span>
        <span className="ba__knob"><Icon id="split" /></span>
        <input type="range" min="0" max="100" defaultValue={start} aria-label={`Porównaj przed i po: ${title}`} />
      </div>
      <figcaption><b>{title}</b><span>{cat}</span></figcaption>
    </figure>
  );
}

/** Karta realizacji wideo — klik otwiera odtwarzacz */
export function VideoCard({ ph, title, meta, cat }: VideoItem) {
  return (
    <a className="vid" href="#" data-vid="" data-title={title} data-cat={cat} data-ph={ph}>
      <div className={`ph ph--${ph}`}></div>
      <span className="tag tag--glass vid__tag">{cat}</span>
      <div className="vid__body">
        <div>
          <p className="vid__t">{title}</p>
          <p className="vid__m">{meta}</p>
        </div>
        <span className="play play--solid"><Icon id="play" /></span>
      </div>
      <span className="vid__hover" aria-hidden="true">Odtwórz</span>
    </a>
  );
}
