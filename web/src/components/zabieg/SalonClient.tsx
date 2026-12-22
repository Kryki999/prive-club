"use client";
/* Interaktywne części wizytówki salonu: cennik dla wybranej długości. */
import { useState } from "react";
import type { SalonPriceCard } from "@/data/fryzjer";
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
