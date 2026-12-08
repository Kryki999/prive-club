"use client";
/* Moduł autorski fotoodmładzania: zakres zabiegu krok po kroku. Twarz → + szyja → + dekolt na sylwetce,
   cena za jeden zabieg i za pakiety 3 i 5 (rabaty ze starej strony) liczone na bieżąco. */
import { useState } from "react";

export type Area = { name: string; price: number };

const zl = (v: number) => `${Math.round(v).toLocaleString("pl-PL")} zł`;

export function AreaBuilder({ areas, packs }: { areas: Area[]; packs: { n: number; off: number }[] }) {
  const [a, setA] = useState(0);
  const price = areas[a].price;
  return (
    <div className="arb">
      <div className="arb__fig" aria-hidden="true">
        <svg viewBox="0 0 240 300">
          <defs>
            <linearGradient id="arbOn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd9a8" /><stop offset="1" stopColor="#ffb37a" /></linearGradient>
          </defs>
          {/* sylwetka: głowa, szyja, ramiona/dekolt */}
          <path className={`arb__z${a >= 2 ? " is-on" : ""}`} d="M20 300 C 24 252, 50 226, 92 214 L 148 214 C 190 226, 216 252, 220 300 Z" />
          <path className={`arb__z${a >= 1 ? " is-on" : ""}`} d="M96 168 L 144 168 L 150 218 C 132 226, 108 226, 90 218 Z" />
          <ellipse className="arb__z is-on" cx="120" cy="104" rx="56" ry="70" />
          <g className="arb__face">
            <path d="M94 96 q 10 -6 20 0 M126 96 q 10 -6 20 0" />
            <path d="M120 104 q -4 18 2 24" />
            <path d="M106 142 q 14 8 28 0" />
          </g>
        </svg>
      </div>
      <div className="arb__copy">
        <div className="arb__steps" role="tablist" aria-label="Zakres zabiegu">
          {areas.map((x, i) => (
            <button key={x.name} type="button" role="tab" aria-selected={i === a} className={i === a ? "is-on" : undefined} onClick={() => setA(i)}>
              <span>{x.name}</span><b>{zl(x.price)}</b>
            </button>
          ))}
        </div>
        <ul className="arb__packs">
          <li><span>1 zabieg</span><b>{zl(price)}</b></li>
          {packs.map((p) => (
            <li key={p.n}><span>Pakiet {p.n} zabiegów <em>−{p.off}%</em></span><b>{zl(price * p.n * (1 - p.off / 100))}</b></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
