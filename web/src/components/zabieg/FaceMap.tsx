"use client";
/* Kosmetologia estetyczna: mapa twarzy (zdjęcie) — punkt na twarzy → zabiegi na tę okolicę z cenami.
   Pod spodem oś czasu efektu: jak narasta kolagen po zabiegach z mikronakłuciami. */
import Image from "next/image";
import { useState } from "react";
import type { Feature } from "@/data/kategorie";

type F = Extract<Feature, { kind: "face" }>;
const Arrow = () => <svg aria-hidden="true"><use href="#i-arrow" /></svg>;
/* podświetlenie okolicy na zdjęciu: środek x/y i rozmiar w % */
const GLOW: Record<string, [number, number, number, number]> = {
  czolo: [48, 30, 44, 16], oczy: [48, 50, 52, 12], policzki: [48, 62, 58, 20], owal: [46, 79, 42, 14], szyja: [48, 93, 30, 12],
};

export function FaceMap({ f }: { f: F }) {
  const [cur, setCur] = useState(f.zones[1]?.id ?? f.zones[0].id);
  const z = f.zones.find((x) => x.id === cur) ?? f.zones[0];
  const g = GLOW[z.id];
  return (
    <div className="fcm">
      <div className="fcm__map">
        <div className="fcm__art">
          {/* zdjęcie twarzy z mapy ciała na stronie głównej (public/media/bodymap/kf-head.webp) */}
          <Image className="fcm__photo" src="/media/bodymap/kf-head.webp" alt="" fill sizes="(max-width: 900px) 80vw, 420px" priority={false} />
          <span className="fcm__glow" style={{ left: `${g[0]}%`, top: `${g[1]}%`, width: `${g[2]}%`, height: `${g[3]}%` }} aria-hidden="true" />
          {f.zones.map((x) => (
            <button key={x.id} type="button" className={`fcm__dot${x.id === cur ? " is-on" : ""}`} style={{ left: `${x.x}%`, top: `${x.y}%` }}
              aria-pressed={x.id === cur} aria-label={x.name} onClick={() => setCur(x.id)}><span /></button>
          ))}
        </div>
      </div>
      <div className="fcm__panel">
        <div className="fcm__tabs" role="group" aria-label="Okolica twarzy">
          {f.zones.map((x) => <button key={x.id} type="button" aria-pressed={x.id === cur} onClick={() => setCur(x.id)}>{x.name}</button>)}
        </div>
        {/* wszystkie okolice w jednej komórce siatki: panel ma stałą wysokość (największej listy),
            więc twarz obok nie skacze przy zmianie okolicy z 3 na 4 zabiegi */}
        <div className="fcm__stack">
          {f.zones.map((zz) => (
            <div key={zz.id} className={`fcm__zone${zz.id === cur ? " is-on" : ""}`} aria-hidden={zz.id !== cur} inert={zz.id !== cur}>
              <h3 className="fcm__t">{zz.name}</h3>
              <ul className="fcm__list">
                {zz.items.map((it) => (
                  <li key={it.name}>
                    <a href={it.href}>
                      <span><b>{it.name}</b><small>{it.hit}</small></span>
                      {it.from && <em>{it.from}</em>}
                      <span className="fcm__go" aria-hidden="true"><Arrow /></span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function EffectTimeline({ t }: { t: F["timeline"] }) {
  return (
    <ol className="eft">
      {t.steps.map((s, k) => (
        <li key={s.k}>
          {/* rosnąca liczba włókien kolagenu w każdym kroku */}
          <svg className="eft__fib" viewBox="0 0 120 40" aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => (
              <path key={i} d={`M4 ${8 + i * 6} C 30 ${4 + i * 6}, 60 ${12 + i * 6}, 116 ${6 + i * 6}`} className={i <= k + (k > 1 ? 1 : 0) ? "on" : ""} />
            ))}
          </svg>
          <span className="eft__k">{s.k}</span>
          <b>{s.t}</b>
          <p>{s.txt}</p>
        </li>
      ))}
    </ol>
  );
}
