/* Ilustracja „Jak to działa” dla działu Kosmetologia pielęgnacyjna i peelingi: przekrój naskórka.
   Pętla 8 s (czysty SVG + CSS): pędzel nakłada kwas → martwe komórki i zawartość porów odchodzą →
   świeża, gładka warstwa i jaśniejsze przebarwienia. Podpisy w scenie, jak w HairArt. */
const FLAKES = Array.from({ length: 14 }, (_, k) => {
  const x = 6 + k * 40;
  const h = 10 + ((k * 7) % 5) * 2;
  const tilt = ((k * 37) % 9) - 4;
  return { x, h, tilt, d: (k % 5) * 0.09 };
});
const SPOTS = [[86, 186], [104, 192], [96, 180], [214, 190], [232, 184], [470, 188], [488, 192], [480, 182]];

export function PeelArt() {
  return (
    <div className="ipl pla" aria-hidden="true">
      <div className="ipl__stage">
        <svg className="ipl__svg" viewBox="0 0 560 380">
          <defs>
            <pattern id="plaCells" width="24" height="16" patternUnits="userSpaceOnUse">
              <rect x="1" y="1" width="22" height="14" rx="7" fill="#f7dfd1" stroke="#ebc6b3" strokeWidth="1" />
            </pattern>
            <linearGradient id="plaDerm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#efc9b8" /><stop offset="1" stopColor="#e6b8a6" /></linearGradient>
            <linearGradient id="plaAcid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb54d" stopOpacity=".75" /><stop offset="1" stopColor="#ff9f3d" stopOpacity=".35" /></linearGradient>
            <linearGradient id="plaShine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".9" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
            <clipPath id="plaSkin"><rect x="0" y="138" width="560" height="242" /></clipPath>
          </defs>

          <g clipPath="url(#plaSkin)">
            <rect x="0" y="138" width="560" height="242" fill="url(#plaDerm)" />
            <rect x="0" y="138" width="560" height="64" fill="url(#plaCells)" />
            <rect x="0" y="200" width="560" height="4" fill="#e2ad98" opacity=".6" />
            {[236, 268, 300].map((y, k) => (
              <path key={y} d={`M-10 ${y} C 90 ${y - 8}, 170 ${y + 8}, 280 ${y} S 460 ${y - 8}, 570 ${y + 4}`} fill="none" stroke="#f4d3c4" strokeWidth={k % 2 ? 1.5 : 2.5} opacity=".7" />
            ))}
            {/* przebarwienia w dolnej warstwie naskórka — jaśnieją */}
            {SPOTS.map(([x, y]) => <circle key={`${x}${y}`} className="pla__spot" cx={x} cy={y} r="7" />)}
            {/* por z zaskórnikiem */}
            <path d="M372 138 C 376 170, 362 196, 364 232 L 392 232 C 394 196, 380 170, 384 138 Z" fill="#e3aa95" />
            <ellipse className="pla__plug" cx="378" cy="160" rx="8" ry="16" />
          </g>

          {/* świeża, gładka powierzchnia */}
          <rect className="pla__shine" x="0" y="134" width="560" height="7" rx="3.5" fill="url(#plaShine)" />

          {/* martwy naskórek: szare łuski — odchodzą po kwasie */}
          {FLAKES.map((f) => (
            <path key={f.x} className="pla__flake" d={`M${f.x} 140 l 4 -${f.h} l 30 ${f.tilt} l 2 ${f.h - f.tilt} Z`}
              style={{ transformOrigin: `${f.x + 18}px 136px`, animationDelay: `${f.d}s` }} />
          ))}

          {/* warstwa kwasu */}
          <rect className="pla__acid" x="0" y="116" width="560" height="26" rx="4" fill="url(#plaAcid)" />

          {/* pędzel */}
          <g className="pla__brush">
            <rect x="-6" y="18" width="12" height="70" rx="5" fill="#d9c2a5" transform="rotate(-28 0 88)" />
            <path d="M-12 86 L 12 86 L 18 118 L -18 118 Z" fill="#ffb54d" stroke="#e48b2b" strokeWidth="1" />
          </g>

          <g className="ipl__lbls">
            <text x="22" y="224">naskórek</text>
            <text x="548" y="372" textAnchor="end">skóra właściwa</text>
            <text x="404" y="250">por</text>
          </g>
        </svg>
        <span className="ipl__note pla__note--1">Kwas rozpuszcza martwy naskórek</span>
        <span className="ipl__note pla__note--2">Złuszczanie i oczyszczenie porów</span>
        <span className="ipl__note pla__note--3">Skóra gładka i promienna</span>
      </div>
    </div>
  );
}
