"use client";
/* Cennik z wariantami i pakietami: przełącznik wariantu (np. liczba partii, czas zabiegu, obszar),
   pod nim pakiety — cena, cena bez pakietu (przekreślona), koszt jednego zabiegu i oszczędność.
   Ceny 1:1 ze starej strony prive-club.pl (12.2026). */
import { useState } from "react";

/** packs: pakiety z ceną; rows: zwykły cennik wariantu (np. partie ciała przy metodzie ręcznej i Vital Injector) */
export type PackOption = { label: string; sub?: string; packs?: { n: number; price: number; was?: number }[]; rows?: { label: string; sub?: string; price: string }[] };

const zl = (v: number) => `${Math.round(v).toLocaleString("pl-PL")} zł`;
const word = (n: number) => (n === 1 ? "zabieg" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? "zabiegi" : "zabiegów");

export function PackTable({ options, extra }: { options: PackOption[]; extra?: string }) {
  const [i, setI] = useState(0);
  const o = options[i];
  return (
    <div className="pkt">
      {options.length > 1 && (
        <div className="pkt__sw" role="tablist" aria-label="Wariant zabiegu" style={{ ["--n" as string]: options.length, ["--i" as string]: i }}>
          <span className="pkt__ind" aria-hidden="true" />
          {options.map((x, k) => (
            <button key={x.label} type="button" role="tab" aria-selected={k === i} className={k === i ? "is-on" : undefined} onClick={() => setI(k)}>{x.label}</button>
          ))}
        </div>
      )}
      {o.sub && <p className="pkt__sub">{o.sub}</p>}
      <ul className="pkt__rows" key={o.label}>
        {o.rows?.map((r) => (
          <li key={r.label}>
            <span className="pkt__n">{r.label}{r.sub && <small>{r.sub}</small>}</span>
            <span className="pkt__v"><b>{r.price}</b></span>
          </li>
        ))}
        {o.packs?.map((p) => (
          <li key={p.n} className={p.n > 1 ? "is-pack" : undefined}>
            <span className="pkt__n">{p.n === 1 ? "1 zabieg" : `Pakiet ${p.n} ${word(p.n)}`}{p.n > 1 && <small>{zl(p.price / p.n)} za zabieg</small>}</span>
            <span className="pkt__v">{p.was && <s>{zl(p.was)}</s>}<b>{zl(p.price)}</b></span>
          </li>
        ))}
      </ul>
      {extra && <p className="pkt__sub">{extra}</p>}
    </div>
  );
}
