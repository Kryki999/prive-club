"use client";
/* Salon fryzjerski: „Techniki koloryzacji” — wybór techniki → na rysunku włosów widać, gdzie trafia kolor
   (jednolity, balejaż, sombre/ombre, Air Touch, wielotonowa, dekoloryzacja), obok opis i widełki cen ze starej strony. */
import { toView } from "@/lib/to-view";
import { useState } from "react";
import type { Feature } from "@/data/kategorie";

type F = Extract<Feature, { kind: "color" }>;
const Arrow = () => <svg aria-hidden="true"><use href="#i-arrow" /></svg>;
/* pasma: x startu (u góry) i delikatne wygięcie — wspólne dla wszystkich technik */
const STR = Array.from({ length: 24 }, (_, k) => {
  const bx = 70 + k * 11.5; /* dół pasma */
  const tx = 200 + (bx - 200) * 0.18; /* czubek głowy */
  const w = ((k * 37) % 9) - 4;
  return { bx, tx, d: (y0: number) => `M${tx + (bx - tx) * (y0 - 40) / 430} ${y0} C ${tx + (bx - tx) * 0.55 + w} 210, ${bx + w * 2} 340, ${bx} 462` };
});
const HAIR = "M200 30 C 120 30, 78 92, 80 170 C 82 250, 64 330, 58 410 C 56 440, 70 462, 92 470 L 110 454 L 128 474 L 150 458 L 172 478 L 200 462 L 228 478 L 250 458 L 272 474 L 290 454 L 308 470 C 330 462, 344 440, 342 410 C 336 330, 318 250, 320 170 C 322 92, 280 30, 200 30 Z";

function Overlay({ id }: { id: string }) {
  if (id === "jednolita") return <rect x="0" y="0" width="400" height="480" fill="#8d4f2e" opacity=".85" />;
  if (id === "dekoloryzacja") return <rect x="0" y="0" width="400" height="480" fill="url(#clbDeco)" />;
  if (id === "ombre") return <rect x="0" y="0" width="400" height="480" fill="url(#clbOmbre)" />;
  const wide = id === "balejaz";
  const air = id === "airtouch";
  const multi = id === "wielotonowa";
  const tones = ["#d8b07a", "#b5703f", "#e6c695"];
  return (
    <g>
      {STR.filter((_, k) => (air ? true : wide ? k % 3 !== 1 : k % 2 === 0)).map((s, k) => (
        <path key={s.bx} d={s.d(air ? 60 : wide ? 96 : 80)}
          stroke={multi ? tones[k % 3] : "#e2bf86"} strokeWidth={air ? 4 : wide ? 13 : 7} strokeLinecap="round" fill="none"
          opacity={air ? 0.75 : 0.9} mask="url(#clbFade)" />
      ))}
    </g>
  );
}

export function ColorLab({ f, link = true }: { f: Pick<F, "list" | "href" | "note">; link?: boolean }) {
  const [k, setK] = useState(1);
  const t = f.list[k];
  return (
    <div className="clb">
      <div className="clb__stage">
        <svg className="clb__svg" viewBox="0 0 400 480" aria-hidden="true">
          <defs>
            <clipPath id="clbClip"><path d={HAIR} /></clipPath>
            <linearGradient id="clbBase" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3d2a20" /><stop offset="1" stopColor="#4c3326" /></linearGradient>
            <linearGradient id="clbOmbre" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#e2bf86" stopOpacity="0" /><stop offset=".45" stopColor="#e2bf86" stopOpacity="0" /><stop offset=".78" stopColor="#e2bf86" stopOpacity=".95" /><stop offset="1" stopColor="#ecd2a4" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="clbDeco" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b98a5c" stopOpacity=".9" /><stop offset="1" stopColor="#d3ad7f" stopOpacity=".95" /></linearGradient>
            <linearGradient id="clbFadeG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".35" stopColor="#fff" stopOpacity=".55" /><stop offset=".7" stopColor="#fff" stopOpacity="1" /></linearGradient>
            <mask id="clbFade"><rect x="0" y="0" width="400" height="480" fill="url(#clbFadeG)" /></mask>
          </defs>
          {/* sylwetka: kark i ramiona, włosy widziane od tyłu */}
          <path d="M160 280 C 160 350, 150 390, 40 430 C 14 440, 4 460, 0 480 L 400 480 C 396 460, 386 440, 360 430 C 250 390, 240 350, 240 280 Z" fill="#efd9cb" />
          <g clipPath="url(#clbClip)">
            <rect x="0" y="0" width="400" height="480" fill="url(#clbBase)" />
            <g className="clb__ov" key={t.id}><Overlay id={t.id} /></g>
            {STR.map((s) => <path key={s.bx} d={s.d(36)} stroke="#000" strokeOpacity=".16" strokeWidth="1.3" fill="none" transform="translate(5 0)" />)}
            {/* połysk */}
            <ellipse cx="170" cy="150" rx="60" ry="110" fill="#fff" opacity=".09" />
          </g>
        </svg>
      </div>
      <div className="clb__panel">
        <div className="clb__tabs" role="tablist" aria-label="Techniki koloryzacji">
          {f.list.map((x, i) => (
            <button key={x.id} type="button" role="tab" aria-selected={i === k} onClick={(e) => { setK(i); toView(e.currentTarget); }}>{x.name}</button>
          ))}
        </div>
        <div className="clb__info" key={t.id}>
          <h3 className="clb__t">{t.name}</h3>
          <p className="clb__d">{t.desc}</p>
          <p className="clb__for"><b>Dla kogo:</b> {t.for}</p>
          <div className="clb__foot">
            <span className="clb__price">{t.price}</span>
            {link && <a className="fcard__btn dvl__btn" href={f.href}>Szczegóły koloryzacji <Arrow /></a>}
          </div>
          <p className="clb__note">{f.note}</p>
        </div>
      </div>
    </div>
  );
}
