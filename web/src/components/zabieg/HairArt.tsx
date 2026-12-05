/* Ilustracja „Jak to działa” dla działu wypadania włosów: przekrój skóry głowy z trzema mieszkami.
   Pętla 8 s (czysty SVG + CSS): składniki aktywne docierają do cebulek → naczynko ożywia się (ukrwienie) →
   włosy grubieją i rosną. Podpisy pojawiają się w scenie, jak w IplArt. */
const F = [
  { x: 150, s: 70, e: 0 },
  { x: 280, s: 82, e: 6 },
  { x: 410, s: 64, e: 0 },
];

export function HairArt() {
  return (
    <div className="ipl hla" aria-hidden="true">
      <div className="ipl__stage">
        <svg className="ipl__svg" viewBox="0 0 560 380">
          <defs>
            <pattern id="hlaCells" width="22" height="14" patternUnits="userSpaceOnUse">
              <rect x="1" y="1" width="20" height="12" rx="6" fill="#f6dccd" stroke="#e8c2b0" strokeWidth="1" />
            </pattern>
            <linearGradient id="hlaDerm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#efc9b8" /><stop offset="1" stopColor="#e6b8a6" /></linearGradient>
            <linearGradient id="hlaFat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4e2c4" /><stop offset="1" stopColor="#efd6ad" /></linearGradient>
            <radialGradient id="hlaGlow"><stop offset="0" stopColor="#ffb37a" stopOpacity=".85" /><stop offset=".6" stopColor="#ffc999" stopOpacity=".3" /><stop offset="1" stopColor="#ffd9b5" stopOpacity="0" /></radialGradient>
            <clipPath id="hlaSkin"><rect x="0" y="120" width="560" height="260" /></clipPath>
          </defs>

          {/* warstwy skóry głowy */}
          <g clipPath="url(#hlaSkin)">
            <rect x="0" y="120" width="560" height="260" fill="url(#hlaDerm)" />
            <rect x="0" y="312" width="560" height="68" fill="url(#hlaFat)" />
            {[[40, 340], [120, 352], [205, 338], [345, 350], [430, 338], [515, 350]].map(([x, y]) => (
              <ellipse key={x} cx={x} cy={y} rx="34" ry="19" fill="#f7e8cc" stroke="#e8cfa4" strokeWidth="1.5" />
            ))}
            {[176, 206, 236].map((y, k) => (
              <path key={y} d={`M-10 ${y} C 90 ${y - 8}, 170 ${y + 8}, 280 ${y} S 460 ${y - 8}, 570 ${y + 4}`} fill="none" stroke="#f4d3c4" strokeWidth={k % 2 ? 1.5 : 2.5} opacity=".7" />
            ))}
            <rect x="0" y="120" width="560" height="24" fill="url(#hlaCells)" />
            <rect x="0" y="120" width="560" height="3" fill="#e9b9a3" />

            {/* naczynko pod cebulkami + odgałęzienia do brodawek */}
            <path className="hla__vsl-bg" d="M-10 304 C 60 296, 100 306, 150 298 S 240 304, 280 298 S 370 304, 410 298 S 520 306, 570 300" />
            <path className="hla__vsl" d="M-10 304 C 60 296, 100 306, 150 298 S 240 304, 280 298 S 370 304, 410 298 S 520 306, 570 300" />
            <path className="hla__flow" d="M-10 304 C 60 296, 100 306, 150 298 S 240 304, 280 298 S 370 304, 410 298 S 520 306, 570 300" />
            {F.map((f) => <path key={`b${f.x}`} className="hla__vsl hla__vsl--br" d={`M${f.x} 298 L${f.x} 286`} />)}

            {/* mieszki: pochewka, poświata, cebulka, brodawka */}
            {F.map((f) => (
              <g key={f.x}>
                <rect x={f.x - 8} y="118" width="16" height="160" rx="8" fill="#eebba9" stroke="#dca08c" strokeWidth="1.2" />
                <circle className="hla__glow" cx={f.x} cy="276" r="34" fill="url(#hlaGlow)" style={{ transformOrigin: `${f.x}px 276px` }} />
                <ellipse className="hla__bulb" cx={f.x} cy="276" rx="17" ry="14" />
                <ellipse cx={f.x} cy="281" rx="7" ry="5.5" fill="#b8574a" />
              </g>
            ))}
          </g>

          {/* włosy: od cebulki ponad skórę — grubieją i rosną (stroke-dashoffset + stroke-width) */}
          {F.map((f) => (
            <path key={`h${f.x}`} className="hla__hair" d={`M${f.x} 272 L${f.x} 120 Q ${f.x + 2} 70, ${f.x + 10} 30`}
              style={{ ["--s" as string]: f.s, ["--e" as string]: f.e }} />
          ))}

          {/* składniki aktywne: krople spływają do cebulek */}
          {F.map((f) => [0, 1, 2].map((k) => (
            <circle key={`d${f.x}${k}`} className="hla__drop" cx={f.x + (k - 1) * 9} cy="70" r="4.2" style={{ animationDelay: `${k * 0.12}s` }} />
          )))}

          <g className="ipl__lbls">
            <text x="548" y="137" textAnchor="end">naskórek</text>
            <text x="548" y="228" textAnchor="end">skóra właściwa</text>
            <text x="548" y="372" textAnchor="end">tkanka podskórna</text>
            <text x="22" y="258">cebulka włosa</text>
          </g>
        </svg>
        <span className="ipl__note hla__note--1">Składniki aktywne docierają do cebulki</span>
        <span className="ipl__note hla__note--2">Lepsze ukrwienie i odżywienie</span>
        <span className="ipl__note hla__note--3">Włos rośnie mocniejszy</span>
      </div>
    </div>
  );
}
