"use client";
/* Interaktywne części wizytówki salonu: cennik dla wybranej długości i galeria fryzur z filtrami. */
import Image from "next/image";
import { useState } from "react";
import type { SalonPriceCard, SalonLook } from "@/data/fryzjer";
import { Ico } from "./HairPrice";

const Arrow = () => <svg aria-hidden="true"><use href="#i-arrow" /></svg>;
const LEN = ["Krótkie", "Średnie", "Długie", "Bardzo długie"];

/* fold = na telefonie kategorie są zwinięte (otwarta pierwsza), na komputerze zawsze widać wszystko */
export function SalonPrices({ cards, fold = false }: { cards: SalonPriceCard[]; fold?: boolean }) {
  const [i, setI] = useState(1);
  const [open, setOpen] = useState<string[]>([cards[0].title]);
  return (
    <div className="spr">
      <div className="spr__bar">
        <p className="hpr__lbl">Twoja długość włosów</p>
        <div className="hpr__len" role="tablist" aria-label="Długość włosów">
          {LEN.map((l, k) => (
            <button key={l} type="button" role="tab" aria-selected={k === i} className={k === i ? "is-on" : undefined} onClick={() => setI(k)}>
              <Ico i={k} /><span>{l}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="spr__grid">
        {cards.map((c) => (
          <div className={`spr__card${fold ? " spr__card--f" : ""}${open.includes(c.title) ? " is-open" : ""}`} key={c.title}>
            {fold && <button type="button" className="spr__tg" aria-expanded={open.includes(c.title)} onClick={() => setOpen(open.includes(c.title) ? open.filter((t) => t !== c.title) : [...open, c.title])}>{c.title}<span className="hmn__pm" aria-hidden="true" /></button>}
            <a className="spr__t" href={c.href}>{c.title} <Arrow /></a>
            <ul>
              {c.rows.map((r) => (
                <li key={r.name}><span>{r.name}</span>{r.v[i] ? <b>{r.v[i]}</b> : <em>na konsultacji</em>}</li>
              ))}
              {c.flat?.map(([k, v]) => <li key={k} className="spr__flat"><span>{k}</span><b>{v}</b></li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

const STEP = 8;
export function SalonGallery({ looks }: { looks: SalonLook[] }) {
  const tags = ["Wszystkie", ...Array.from(new Set(looks.map((l) => l.tag)))];
  const [t, setT] = useState("Wszystkie");
  const [n, setN] = useState(STEP);
  const list = t === "Wszystkie" ? looks : looks.filter((l) => l.tag === t);
  return (
    <div className="sgl">
      <div className="lc-rail__chips sgl__filters" role="group" aria-label="Filtruj fryzury">
        {tags.map((x) => (
          <button key={x} type="button" aria-pressed={x === t} onClick={() => { setT(x); setN(STEP); }}>
            {x} <span>{x === "Wszystkie" ? looks.length : looks.filter((l) => l.tag === x).length}</span>
          </button>
        ))}
      </div>
      <div className="sgl__grid">
        {list.slice(0, n).map((l) => (
          <a className="sgl__item" key={l.img} href={l.href}>
            <span className="sgl__img"><Image src={l.img} alt={`${l.svc}: ${l.title}`} fill sizes="(max-width: 760px) 50vw, 25vw" />{l.ba && <span className="slt__ba">Przed i po</span>}</span>
            <span className="sgl__cap"><b>{l.svc}</b><span>{l.title}</span></span>
          </a>
        ))}
      </div>
      {list.length > n && (
        <button type="button" className="btn btn-ghost btn--noic sgl__more" onClick={() => setN(n + STEP)}>Pokaż więcej fryzur</button>
      )}
    </div>
  );
}
