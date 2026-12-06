"use client";
/* Modelowanie sylwetki: „pięć urządzeń, pięć sposobów” — wybór urządzenia → animowany przekrój pokazuje,
   jak pracuje w tkance (fala / mikropęcherzyki kawitacji / rolki i drenaż / CO₂), obok konkrety i cena. */
import Image from "next/image";
import { useState } from "react";
import type { Feature } from "@/data/kategorie";

type F = Extract<Feature, { kind: "devices" }>;
const Arrow = () => <svg aria-hidden="true"><use href="#i-arrow" /></svg>;
const LOBES = [60, 170, 280, 390, 500];

function Scene({ id }: { id: string }) {
  return (
    <svg className={`dvl__svg is-${id}`} viewBox="0 0 560 300" aria-hidden="true">
      <defs>
        <linearGradient id="dvlDerm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#efc9b8" /><stop offset="1" stopColor="#e9bba8" /></linearGradient>
        <linearGradient id="dvlFat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6e6c8" /><stop offset="1" stopColor="#efd5a8" /></linearGradient>
        <radialGradient id="dvlLobe" cx=".45" cy=".4"><stop offset="0" stopColor="#fbf0d8" /><stop offset="1" stopColor="#f0d7a6" /></radialGradient>
        <clipPath id="dvlClip"><rect x="0" y="80" width="560" height="220" /></clipPath>
      </defs>
      <g clipPath="url(#dvlClip)">
        <rect x="0" y="80" width="560" height="220" fill="url(#dvlFat)" />
        <rect x="0" y="80" width="560" height="56" fill="url(#dvlDerm)" />
        {LOBES.map((x) => <ellipse key={x} cx={x} cy="205" rx="52" ry="62" fill="url(#dvlLobe)" stroke="#e7c48f" strokeWidth="1.5" />)}
        {[115, 225, 335, 445].map((x) => <path key={x} d={`M${x} 136 C ${x - 6} 190, ${x + 6} 240, ${x} 300`} fill="none" stroke="#e2bf92" strokeWidth="3" />)}
        <path className="dvl__vsl" d="M-10 150 C 90 140, 170 158, 280 148 S 470 140, 570 154" />
        <path className="dvl__flow" d="M-10 150 C 90 140, 170 158, 280 148 S 470 140, 570 154" />
        <path className="dvl__lymph" d="M-10 284 C 100 276, 200 292, 300 282 S 480 276, 570 288" />
        <rect x="0" y="80" width="560" height="3" fill="#e5b39d" />

        {/* kawitacja: mikropęcherzyki w płatach tłuszczu */}
        <g className="dvl__g dvl__g--cavi">
          {LOBES.flatMap((x, i) => [[-18, -14], [12, 6], [-4, 26], [20, -28]].map(([dx, dy], k) => (
            <circle key={`${x}${k}`} className="dvl__bub" cx={x + dx} cy={205 + dy} r="6" style={{ animationDelay: `${(i * 0.23 + k * 0.37) % 1.6}s` }} />
          )))}
        </g>
        {/* CO₂: gaz rozchodzi się od igły */}
        <g className="dvl__g dvl__g--co2">
          {Array.from({ length: 9 }, (_, k) => (
            <circle key={k} className="dvl__gas" cx="300" cy="178" r="5" style={{ ["--dx" as string]: `${Math.cos(k * 0.7) * 120}px`, ["--dy" as string]: `${Math.sin(k * 0.7) * 50}px`, animationDelay: `${k * 0.18}s` }} />
          ))}
        </g>
      </g>

      {/* fala: kręgi od głowicy */}
      <g className="dvl__g dvl__g--wave">
        {[0, 1, 2].map((k) => <circle key={k} className="dvl__ring" cx="280" cy="82" r="40" style={{ animationDelay: `${k * 0.4}s` }} />)}
        <rect x="262" y="0" width="36" height="52" rx="12" fill="#e3eaee" stroke="#a9b8c1" />
        <rect x="254" y="48" width="52" height="28" rx="10" fill="#dfe7eb" stroke="#a9b8c1" />
      </g>
      {/* kawitacja: okrągła głowica ultradźwiękowa i fale ultradźwięków */}
      <g className="dvl__g dvl__g--cavi">
        {[0, 1, 2].map((k) => <path key={k} className="dvl__us" d="M250 92 Q 280 102 310 92" style={{ animationDelay: `${k * 0.3}s` }} />)}
        <rect x="268" y="0" width="24" height="44" rx="10" fill="#e3eaee" stroke="#a9b8c1" />
        <ellipse cx="280" cy="64" rx="38" ry="18" fill="#dfe7eb" stroke="#a9b8c1" />
        <ellipse cx="280" cy="74" rx="30" ry="8" fill="#8fd0e0" opacity=".8" />
      </g>
      {/* LPG: dwie rolki i fałd skóry między nimi */}
      <g className="dvl__g dvl__g--lpg">
        <g className="dvl__head">
          <path d="M226 82 Q 280 54 334 82" fill="#efc9b8" stroke="#e5b39d" strokeWidth="2" />
          <rect x="214" y="10" width="132" height="44" rx="14" fill="#e3eaee" stroke="#a9b8c1" />
          <circle className="dvl__roll" cx="236" cy="70" r="14" fill="#cfd9df" stroke="#a9b8c1" strokeWidth="2" />
          <circle className="dvl__roll" cx="324" cy="70" r="14" fill="#cfd9df" stroke="#a9b8c1" strokeWidth="2" />
        </g>
      </g>
      {/* CO₂: cienka igła */}
      <g className="dvl__g dvl__g--co2">
        <path d="M410 20 L 304 172" stroke="#8a9aa4" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="402" y="-6" width="20" height="34" rx="5" transform="rotate(35 412 11)" fill="#e3eaee" stroke="#a9b8c1" />
      </g>

      <g className="ipl__lbls">
        <text x="548" y="106" textAnchor="end">skóra</text>
        <text x="548" y="276" textAnchor="end">tkanka podskórna</text>
      </g>
    </svg>
  );
}

export function DeviceLab({ f }: { f: F }) {
  const [k, setK] = useState(0);
  const r = f.rows[k];
  return (
    <div className="dvl">
      <div className="dvl__tabs" role="tablist" aria-label="Urządzenia">
        {f.rows.map((x, i) => (
          <button key={x.name} type="button" role="tab" aria-selected={i === k} onClick={() => setK(i)}>
            <span className="dvl__thumb"><Image src={x.img} alt="" fill sizes="44px" /></span>
            <span><b>{x.name}</b><small>{x.from}</small></span>
          </button>
        ))}
      </div>
      <div className="dvl__body">
        <div className="dvl__stage">
          <Scene id={r.id} />
          <span className="dvl__cap">{r.scene}</span>
        </div>
        <div className="dvl__info" key={r.name}>
          <h3 className="dvl__t">{r.full}</h3>
          <p className="dvl__how">{r.how}</p>
          <dl className="dvl__dl">
            <div><dt>Odczucia</dt><dd>{r.feel}</dd></div>
            <div><dt>Najlepiej na</dt><dd>{r.best}</dd></div>
            <div><dt>Seria</dt><dd>{r.series}</dd></div>
          </dl>
          <div className="dvl__zones">{r.zones.map((z) => <span key={z} className="otile__tag">{z}</span>)}</div>
          <div className="dvl__foot">
            <span className="dvl__price">{r.from}</span>
            <a className="fcard__btn dvl__btn" href={r.href}>Szczegóły zabiegu <Arrow /></a>
          </div>
        </div>
      </div>
    </div>
  );
}
