/* „Jak to działa” dla depilacji SHR: przekrój ogolonej skóry z mieszkami. Głowica przesuwa się po skórze kilka razy,
   mieszki nagrzewają się stopniowo, a na końcu włosy słabną i chowają się. Czysty SVG + CSS, jedna pętla 9 s.
   Podpisy w scenie (.ipl__note) w tym samym rytmie co animacja. */
const F = [92, 186, 280, 374, 468];

export function ShrArt() {
  return (
    <div className="ipl shr" aria-hidden="true">
      <div className="ipl__stage">
        <svg className="ipl__svg" viewBox="0 0 560 380">
          <defs>
            <pattern id="shrCells" width="22" height="14" patternUnits="userSpaceOnUse">
              <rect x="1" y="1" width="20" height="12" rx="6" fill="#f6dccd" stroke="#e8c2b0" strokeWidth="1" />
            </pattern>
            <linearGradient id="shrDerm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#efc9b8" /><stop offset="1" stopColor="#e6b8a6" /></linearGradient>
            <linearGradient id="shrFat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4e2c4" /><stop offset="1" stopColor="#efd6ad" /></linearGradient>
            <linearGradient id="shrBody" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f4f4f6" /><stop offset=".5" stopColor="#ffffff" /><stop offset="1" stopColor="#e4e4e9" /></linearGradient>
            <linearGradient id="shrTip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd08a" /><stop offset="1" stopColor="#f39a3c" /></linearGradient>
            <linearGradient id="shrBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9c2" stopOpacity=".85" /><stop offset="1" stopColor="#ff9a5c" stopOpacity="0" /></linearGradient>
            <radialGradient id="shrHeat"><stop offset="0" stopColor="#ff7a2e" stopOpacity=".95" /><stop offset=".55" stopColor="#ffa766" stopOpacity=".45" /><stop offset="1" stopColor="#ffd2a0" stopOpacity="0" /></radialGradient>
            <clipPath id="shrSkin"><rect x="0" y="128" width="560" height="252" /></clipPath>
            <clipPath id="shrAir"><rect x="0" y="0" width="560" height="129" /></clipPath>
          </defs>

          {/* warstwy skóry */}
          <g clipPath="url(#shrSkin)">
            <rect x="0" y="128" width="560" height="252" fill="url(#shrDerm)" />
            <rect x="0" y="312" width="560" height="68" fill="url(#shrFat)" />
            {[[40, 340], [118, 352], [196, 336], [274, 350], [352, 338], [430, 352], [508, 340]].map(([x, y]) => (
              <ellipse key={x} cx={x} cy={y} rx="34" ry="20" fill="#f7e8cc" stroke="#e8cfa4" strokeWidth="1.5" />
            ))}
            <rect x="0" y="128" width="560" height="26" fill="url(#shrCells)" />
            <rect x="0" y="128" width="560" height="3" fill="#e9b9a3" />
            {/* mieszki: osłonka, ciepło, cebulka, włos w skórze */}
            {F.map((x, i) => (
              <g key={x} className={`shr__f shr__f--${i}`}>
                <path d={`M${x - 9} 131 C ${x - 12} 190, ${x - 22} 240, ${x - 26} 286 L ${x - 6} 290 C ${x - 4} 240, ${x + 2} 190, ${x + 7} 131 Z`} fill="#e7b19c" opacity=".7" />
                <circle className="shr__heat" cx={x - 16} cy={282} r="34" fill="url(#shrHeat)" />
                <path className="shr__root" d={`M${x} 131 C ${x - 2} 190, ${x - 10} 240, ${x - 15} 280`} fill="none" stroke="#3b2a24" strokeWidth="4" strokeLinecap="round" />
                <ellipse className="shr__bulb" cx={x - 16} cy={286} rx="11" ry="9" fill="#5a3b30" />
              </g>
            ))}
          </g>

          {/* ogolone włosy nad skórą (zabieg na ogolonej partii) */}
          <g clipPath="url(#shrAir)">
            {F.map((x, i) => (
              <path key={x} className={`shr__hair shr__hair--${i}`} d={`M${x} 131 L ${x + 3} 119`} fill="none" stroke="#3b2a24" strokeWidth="4" strokeLinecap="round" />
            ))}
          </g>

          {/* głowica SHR w ruchu */}
          <g className="shr__head">
            <polygon className="shr__beam" points="250,124 310,124 318,250 242,250" fill="url(#shrBeam)" />
            <rect x="238" y="28" width="84" height="84" rx="20" fill="url(#shrBody)" stroke="#d9d9e0" strokeWidth="1.5" />
            <rect x="246" y="104" width="68" height="18" rx="6" fill="url(#shrTip)" />
            <rect x="262" y="52" width="36" height="6" rx="3" fill="#cfd3da" />
            <text x="280" y="84" textAnchor="middle" className="shr__brand">SHR</text>
          </g>

          <g className="ipl__lbls">
            <text x="548" y="146" textAnchor="end">naskórek</text>
            <text x="548" y="244" textAnchor="end">skóra właściwa</text>
            <text x="22" y="304">mieszek włosa</text>
          </g>
        </svg>
        <span className="ipl__note shr__note--1">Głowica cały czas w ruchu</span>
        <span className="ipl__note shr__note--2">Mieszki nagrzewają się stopniowo</span>
        <span className="ipl__note shr__note--3">Osłabiony włos wypada</span>
      </div>
    </div>
  );
}
