"use client";
/* Cennik fryzjera według długości włosów: wybierasz długość (ikonka z sylwetką), widzisz swoje ceny we wszystkich
   wariantach usługi. Ceny 1:1 ze starej strony (prive-club.pl, 12.2026); null = wariant niedostępny dla tej długości.
   extra = pozycje bez podziału na długość (np. dodatek do koloryzacji). Gdy brak długości, zwykła lista. */
import { useState } from "react";

export type HairPriceData = { lengths?: string[]; rows: { name: string; v: (string | null)[] }[]; extra?: [string, string][]; start?: number };

/* ikona długości: sama głowa z włosami, które kończą się na wysokości brody, ramion, łopatek albo pasa */
const DROP = [27, 36, 45, 54];
export function Ico({ i }: { i: number }) {
  const y = DROP[Math.min(i, 3)];
  return (
    <svg className="hpr__ico" viewBox="0 0 40 58" aria-hidden="true">
      <path d={`M20 3 C 8 3, 5 11, 5 19 L 5 ${y} Q 8.5 ${y + 2} 12 ${y - 1} L 12 24 L 28 24 L 28 ${y - 1} Q 31.5 ${y + 2} 35 ${y} L 35 19 C 35 11, 32 3, 20 3 Z`} fill="currentColor" />
      <rect x="16" y="24" width="8" height="8" rx="2" fill="#efc9b8" />
      <ellipse cx="20" cy="18" rx="8" ry="9.5" fill="#f3d5c6" />
      <path d="M11.5 15 C 12.5 7.5, 27.5 7.5, 28.5 15 C 24 11.5, 16 11.5, 11.5 15 Z" fill="currentColor" />
    </svg>
  );
}

export function HairPrice({ p }: { p: HairPriceData }) {
  const L = p.lengths ?? [];
  const [i, setI] = useState(p.start ?? Math.min(1, Math.max(0, L.length - 1)));
  if (!L.length) {
    return <ul className="tp-plist hpr__flat">{p.rows.map((r) => <li key={r.name}><span>{r.name}</span><b>{r.v[0]}</b></li>)}{p.extra?.map(([k, v]) => <li key={k}><span>{k}</span><b>{v}</b></li>)}</ul>;
  }
  const rows = p.rows.filter((r) => r.v[i]);
  return (
    <div className="hpr">
      <p className="hpr__lbl">Twoja długość włosów</p>
      <div className={`hpr__len hpr__len--${L.length}`} role="tablist" aria-label="Długość włosów">
        {L.map((l, k) => (
          <button key={l} type="button" role="tab" aria-selected={k === i} className={k === i ? "is-on" : undefined} onClick={() => setI(k)}>
            <Ico i={k} /><span>{l}</span>
          </button>
        ))}
      </div>
      <ul className="hpr__rows" key={i} aria-live="polite">
        {rows.map((r) => <li key={r.name}><span>{r.name}</span><b>{r.v[i]}</b></li>)}
      </ul>
      {p.extra && <ul className="hpr__extra">{p.extra.map(([k, v]) => <li key={k}><span>{k}</span><b>{v}</b></li>)}</ul>}
    </div>
  );
}
