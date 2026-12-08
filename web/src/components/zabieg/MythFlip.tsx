"use client";
/* Zabiegi dla panów: „Mit czy fakt” — karty, które po kliknięciu obracają się z mitu na fakt.
   Nawiązuje do filmu salonu „Kosmetologia jest tylko dla kobiet? To mit!”. Na telefonie karuzela. */
import { useState } from "react";
import type { Feature } from "@/data/kategorie";

type F = Extract<Feature, { kind: "myths" }>;

export function MythFlip({ f }: { f: F }) {
  const [open, setOpen] = useState<number[]>([]);
  const tog = (i: number) => setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]));
  return (
    <div className="mth">
      {f.list.map((m, i) => {
        const on = open.includes(i);
        return (
          <button key={m.myth} type="button" className={`mth__card${on ? " is-on" : ""}`} aria-pressed={on} onClick={() => tog(i)}>
            <span className="mth__in">
              <span className="mth__face mth__face--front">
                <span className="mth__tag">Mit</span>
                <span className="mth__q">„{m.myth}”</span>
                <span className="mth__hint">Kliknij, żeby poznać fakty</span>
              </span>
              <span className="mth__face mth__face--back">
                <span className="mth__tag mth__tag--f">Fakt</span>
                <span className="mth__a">{m.fact}</span>
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
