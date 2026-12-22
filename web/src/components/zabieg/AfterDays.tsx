"use client";
/* Moduł autorski usuwania przebarwień: „Co dzieje się z plamą po zabiegu”. Układ „lab” (wspólny dla modułów zabiegów):
   po lewej ilustracja, po prawej nagłówek, przyciski etapów i opis wybranego etapu.
   Ilustracja: skóra z porami i plamami. Etapy: plama → ciemnieje → złuszcza się strupkami → blednie → wyrównany koloryt.
   Etapy przełącza tylko klientka przyciskami (bez autoodtwarzania). */
import { toView } from "@/lib/to-view";
import { useState } from "react";

export type Day = { k: string; title: string; txt: string; img?: string };


// deterministyczne „losowanie” (ten sam rysunek na serwerze i w przeglądarce)
const rng = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

// organiczny kształt plamy: punkty na okręgu z różnym promieniem, wygładzone krzywymi
function blob(cx: number, cy: number, r: number, seed: number, n = 9) {
  const R = rng(seed);
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const rr = r * (0.72 + R() * 0.5);
    return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.86];
  });
  const mid = (p: number[], q: number[]) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  let d = `M${mid(pts[n - 1], pts[0]).map((v) => v.toFixed(1)).join(" ")}`;
  pts.forEach((p, i) => {
    const m = mid(p, pts[(i + 1) % n]);
    d += ` Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
  });
  return d + "Z";
}

const SPOTS = [
  [178, 150, 46, 3], [318, 118, 30, 7], [420, 214, 40, 11], [244, 268, 34, 5], [120, 300, 22, 13], [372, 338, 26, 17], [486, 116, 18, 19], [520, 318, 20, 23],
].map(([x, y, r, s]) => ({ x, y, r, d: blob(x, y, r, s), core: blob(x + 3, y - 2, r * 0.55, s + 1) }));

// strupki: drobne łuski wewnątrz plam
const FLAKES = SPOTS.flatMap((s, si) => {
  const R = rng(97 + si * 13);
  return Array.from({ length: Math.round(s.r / 3.2) }, () => {
    const a = R() * Math.PI * 2, dist = Math.sqrt(R()) * s.r * 0.78;
    const x = s.x + Math.cos(a) * dist, y = s.y + Math.sin(a) * dist * 0.86, w = 3 + R() * 6;
    return { x, y, d: blob(x, y, w, Math.floor(R() * 1e6) + 1, 6), lift: R() };
  });
});

// pory skóry
const PORES = (() => { const R = rng(5); return Array.from({ length: 220 }, () => [R() * 600, R() * 450, 0.8 + R() * 1.4]); })();

const STAGE = [
  { fill: "#b07a55", core: "#9c6644", op: .78, scale: 1, crust: 0, glow: 0 },
  { fill: "#7d4a2d", core: "#62361f", op: .92, scale: 1, crust: 0, glow: 0 },
  { fill: "#7a4a2f", core: "#5c3520", op: .5, scale: .96, crust: 1, glow: 0 },
  { fill: "#c08b6a", core: "#b47d5c", op: .32, scale: .82, crust: 0, glow: .25 },
  { fill: "#cf9e80", core: "#c8957a", op: .08, scale: .7, crust: 0, glow: .45 },
];

export function AfterDays({ title, lead, days, note }: { title: [string, string]; lead: string; days: Day[]; note?: string }) {
  const [d, setD] = useState(0);


  const S = STAGE[Math.min(d, STAGE.length - 1)];

  return (
    <div className="lab">
      <div className="lab__media lab__media--art">
        <div className="lab__frame">
          <svg className="lab__svg" viewBox="0 0 600 450" role="img" aria-label={`${days[d].k}: ${days[d].title}`}>
            <defs>
              <radialGradient id="adHi"><stop offset="0" stopColor="#fff" stopOpacity=".28" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
              <radialGradient id="adSkin" cx=".38" cy=".3" r=".95"><stop offset="0" stopColor="#f7dccb" /><stop offset=".6" stopColor="#eec3ab" /><stop offset="1" stopColor="#e3ad94" /></radialGradient>
              <radialGradient id="adGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#fbe3d4" stopOpacity=".8" /><stop offset="1" stopColor="#fbe3d4" stopOpacity="0" /></radialGradient>
              <filter id="adNoise" x="0" y="0" width="100%" height="100%">
                <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4" result="n" />
                <feColorMatrix in="n" type="matrix" values="0 0 0 0 .55  0 0 0 0 .32  0 0 0 0 .24  0 0 0 .09 0" />
              </filter>
              <filter id="adSoft"><feGaussianBlur stdDeviation="2.4" /></filter>
              <filter id="adFlake"><feDropShadow dx="0" dy="1.2" stdDeviation=".8" floodColor="#3a2014" floodOpacity=".45" /></filter>
            </defs>
            <rect width="600" height="450" fill="url(#adSkin)" />
            <rect width="600" height="450" filter="url(#adNoise)" />
            {PORES.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#c98f76" opacity=".35" />)}
            <ellipse cx="190" cy="100" rx="260" ry="170" fill="url(#adHi)" />

            {/* plamy: miękka krawędź + ciemniejszy środek */}
            <g className="ad__spots" style={{ opacity: S.op }}>
              {SPOTS.map((s) => (
                <g key={s.d} className="ad__spot" style={{ transform: `scale(${S.scale})`, transformOrigin: `${s.x}px ${s.y}px` }}>
                  <path className="ad__fill" d={s.d} fill={S.fill} filter="url(#adSoft)" />
                  <path className="ad__fill" d={s.core} fill={S.core} opacity=".55" filter="url(#adSoft)" />
                </g>
              ))}
            </g>

            {/* strupki w dniach 4–10 */}
            <g className="ad__flakes" style={{ opacity: S.crust }} filter="url(#adFlake)">
              {FLAKES.map((f, i) => (
                <path key={i} d={f.d} fill={i % 3 ? "#4a2a1a" : "#6b3f27"} style={{ transform: `translateY(${S.crust ? -f.lift * 2 : 0}px)` }} />
              ))}
            </g>

            {/* odnowiona skóra: jaśniejsze, wyrównane miejsca po plamach */}
            <g className="ad__glow" style={{ opacity: S.glow }}>
              {SPOTS.map((s) => <ellipse key={s.d} cx={s.x} cy={s.y} rx={s.r * 1.25} ry={s.r * 1.1} fill="url(#adGlow)" />)}
            </g>
          </svg>
        </div>
        <span className="lab__chip">{days[d].k}</span>
      </div>

      <div className="lab__panel">
        <h2 className="h2 tp-h">{title[0]} <em>{title[1]}</em></h2>
        <p className="tp-sub lab__lead">{lead}</p>
        <div className="lab__tabs is-row" role="tablist" aria-label="Etapy po zabiegu">
          {days.map((x, i) => (
            <button key={x.k} type="button" role="tab" aria-selected={i === d} className={i === d ? "is-on" : i < d ? "is-done" : undefined}
              onClick={(e) => { setD(i); toView(e.currentTarget); }}>
              {x.k}
            </button>
          ))}
        </div>
        <div className="lab__step" key={d} aria-live="polite">
          <b>{days[d].title}</b>
          <p>{days[d].txt}</p>
        </div>
        {note && <p className="lab__note">{note}</p>}
      </div>
    </div>
  );
}
