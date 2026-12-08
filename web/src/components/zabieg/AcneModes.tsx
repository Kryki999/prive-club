"use client";
/* Moduł autorski trądziku: dwa rodzaje trądziku, dwa różne cele światła. Układ „lab” jak inne moduły zabiegów:
   po lewej ilustracja skóry z opisanymi miejscami (pospolity: grudki, krosty, zaskórniki; różowaty: rumień i naczynka),
   po prawej przełącznik i fakty (objawy, działanie światła, seria, cena). */
import { useState } from "react";

export type AcneMode = {
  key: "pospolity" | "rozowaty"; name: string; img?: string; spots: { x: number; y: number; t: string }[];
  signs: string; light: string; series: string; price: string; zones: string;
};

const rng = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const PORES = (() => { const R = rng(9); return Array.from({ length: 200 }, () => [R() * 600, R() * 450, 0.8 + R() * 1.3]); })();
// pospolity: grudki (p), krosty z czubkiem (k), zaskórniki (z), ślady po zmianach (s)
const POS = (() => {
  const R = rng(21);
  const out: { x: number; y: number; r: number; t: "p" | "k" | "z" | "s" }[] = [];
  const add = (cx: number, cy: number, spread: number, n: number) => {
    for (let i = 0; i < n; i++) {
      const a = R() * Math.PI * 2, d = Math.sqrt(R()) * spread;
      const v = R();
      out.push({ x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d * .8, r: 5 + R() * 7, t: v < .45 ? "p" : v < .7 ? "k" : v < .88 ? "z" : "s" });
    }
  };
  add(220, 140, 90, 16); add(170, 290, 95, 18); add(470, 220, 70, 10);
  return out;
})();
// drobne, rozgałęzione naczynka na policzkach i przy nosie
const VEINS = [
  "M120 236 C 150 226, 168 244, 196 236 S 236 222, 262 232", "M168 240 C 176 256, 190 258, 196 274", "M214 230 C 222 214, 236 210, 244 196",
  "M268 270 C 278 258, 290 262, 296 248",
  "M352 228 C 380 216, 400 236, 430 226 S 470 214, 494 228", "M404 232 C 410 250, 426 254, 430 270", "M452 222 C 458 206, 472 202, 478 188",
];

export function AcneModes({ title, lead, modes }: { title: [string, string]; lead: string; modes: AcneMode[] }) {
  const [i, setI] = useState(0);
  const m = modes[i];
  const pos = m.key === "pospolity";
  return (
    <div className="lab lab--acne">
      <div className="lab__media lab__media--art">
        <div className="lab__frame">
          <svg className="lab__svg" viewBox="0 0 600 450" aria-hidden="true">
            <defs>
              <radialGradient id="amHi"><stop offset="0" stopColor="#fff" stopOpacity=".28" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
              <radialGradient id="amSkin" cx=".42" cy=".32" r=".95"><stop offset="0" stopColor="#f7dacb" /><stop offset=".6" stopColor="#efc2ad" /><stop offset="1" stopColor="#e4ad97" /></radialGradient>
              <filter id="amNoise" x="0" y="0" width="100%" height="100%">
                <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7" result="n" />
                <feColorMatrix in="n" type="matrix" values="0 0 0 0 .55  0 0 0 0 .3  0 0 0 0 .25  0 0 0 .09 0" />
              </filter>
              <radialGradient id="amPap" cx=".42" cy=".38" r=".6"><stop offset="0" stopColor="#e9736a" /><stop offset=".7" stopColor="#d4564f" /><stop offset="1" stopColor="#d4564f" stopOpacity="0" /></radialGradient>
              <radialGradient id="amHalo" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#df5d55" stopOpacity=".45" /><stop offset="1" stopColor="#df5d55" stopOpacity="0" /></radialGradient>
              <radialGradient id="amHead" cx=".4" cy=".35" r=".6"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#f2dfa8" /></radialGradient>
              <radialGradient id="amRed" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#e0544e" stopOpacity=".5" /><stop offset=".6" stopColor="#e0544e" stopOpacity=".2" /><stop offset="1" stopColor="#e0544e" stopOpacity="0" /></radialGradient>
              <filter id="amSoft"><feGaussianBlur stdDeviation="1.4" /></filter>
            </defs>
            <rect width="600" height="450" fill="url(#amSkin)" />
            <rect width="600" height="450" filter="url(#amNoise)" />
            {PORES.map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} fill="#c98f76" opacity=".33" />)}
            <ellipse cx="190" cy="100" rx="260" ry="170" fill="url(#amHi)" />

            {/* różowaty: rozlany rumień + drobne naczynka */}
            <g className="am__layer" style={{ opacity: pos ? 0 : 1 }}>
              <ellipse cx="170" cy="250" rx="150" ry="120" fill="url(#amRed)" />
              <ellipse cx="450" cy="240" rx="140" ry="115" fill="url(#amRed)" />
              <ellipse cx="305" cy="200" rx="70" ry="120" fill="url(#amRed)" opacity=".6" />
              {VEINS.map((v) => <path key={v} d={v} fill="none" stroke="#c7333d" strokeWidth="1.2" strokeLinecap="round" opacity=".7" filter="url(#amSoft)" />)}
              {[[230, 300], [400, 300], [350, 250]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" fill="url(#amPap)" opacity=".7" />)}
            </g>

            {/* pospolity: grudki, krosty, zaskórniki i ślady */}
            <g className="am__layer" style={{ opacity: pos ? 1 : 0 }}>
              {POS.map((p, k) => (
                <g key={k}>
                  {p.t === "z" && <circle cx={p.x} cy={p.y} r={p.r * .32} fill="#6f4a3c" opacity=".75" />}
                  {p.t === "s" && <circle cx={p.x} cy={p.y} r={p.r * .9} fill="#b97a5f" opacity=".35" filter="url(#amSoft)" />}
                  {(p.t === "p" || p.t === "k") && (
                    <>
                      <circle cx={p.x} cy={p.y} r={p.r * 2.1} fill="url(#amHalo)" />
                      <circle cx={p.x} cy={p.y} r={p.r} fill="url(#amPap)" />
                      {p.t === "k" && <circle cx={p.x - p.r * .1} cy={p.y - p.r * .15} r={p.r * .42} fill="url(#amHead)" />}
                      <circle cx={p.x - p.r * .35} cy={p.y - p.r * .4} r={p.r * .18} fill="#fff" opacity=".7" />
                    </>
                  )}
                </g>
              ))}
            </g>
          </svg>
          {modes.map((x, k) => x.spots.map((s) => (
            <span key={`${x.key}${s.t}`} className={`lab__spot${s.x > 60 ? " lab__spot--l" : ""}${k === i ? " is-on" : ""}`} style={{ left: `${s.x}%`, top: `${s.y}%` }}>
              <i aria-hidden="true" /><b>{s.t}</b>
            </span>
          )))}
        </div>
        <span className="lab__chip">{pos ? "Trądzik pospolity" : "Trądzik różowaty"}</span>
      </div>

      <div className="lab__panel">
        <h2 className="h2 tp-h">{title[0]} <em>{title[1]}</em></h2>
        <p className="tp-sub lab__lead">{lead}</p>
        <div className="lab__sw" role="tablist" aria-label="Rodzaj trądziku" style={{ ["--n" as string]: modes.length, ["--i" as string]: i }}>
          <span className="lab__sw-ind" aria-hidden="true" />
          {modes.map((x, k) => (
            <button key={x.key} type="button" role="tab" aria-selected={k === i} className={k === i ? "is-on" : undefined} onClick={() => setI(k)}>{x.name}</button>
          ))}
        </div>
        <dl className="lab__facts" key={m.key}>
          <div><dt>Objawy</dt><dd>{m.signs}</dd></div>
          <div><dt>Co robi światło</dt><dd>{m.light}</dd></div>
          <div><dt>Seria</dt><dd>{m.series}</dd></div>
          <div className="lab__price"><dt>Cena</dt><dd><b>{m.price}</b><span>{m.zones}</span></dd></div>
        </dl>
      </div>
    </div>
  );
}
