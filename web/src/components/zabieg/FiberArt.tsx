/* Ilustracja „Jak to działa” dla działu Salon fryzjerski: włos w powiększeniu.
   Pętla 8 s (czysty SVG + CSS): uniesione łuski i puszenie → keratyna wypełnia ubytki →
   łuski się zamykają, po włosie przesuwa się połysk. Podpisy w scenie, jak w IplArt/HairArt. */
const XS = Array.from({ length: 16 }, (_, k) => -20 + k * 38);
const GAPS = [[96, 186], [212, 198], [318, 182], [430, 196], [150, 206], [372, 204]];
const FLY = [[60, 140, -14], [180, 138, 10], [300, 142, -8], [420, 136, 14], [520, 140, -10], [120, 246, 12], [260, 248, -12], [470, 246, 10]];

export function FiberArt() {
  return (
    <div className="ipl fba" aria-hidden="true">
      <div className="ipl__stage">
        <svg className="ipl__svg" viewBox="0 0 560 380">
          <defs>
            <linearGradient id="fbaHair" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8a5a3a" /><stop offset=".45" stopColor="#6b432b" /><stop offset="1" stopColor="#4a2e1e" />
            </linearGradient>
            <linearGradient id="fbaShine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".75" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <clipPath id="fbaClip"><rect x="-10" y="150" width="580" height="80" rx="40" /></clipPath>
          </defs>

          {/* odstające włoski (puszenie) — znikają w trzeciej fazie */}
          <g className="fba__fly">
            {FLY.map(([x, y, r], k) => (
              <path key={k} d={y < 200 ? `M${x} ${y + 12} q ${r} -22 ${r * 2} -40` : `M${x} ${y - 12} q ${r} 22 ${r * 2} 40`} fill="none" stroke="#6b432b" strokeWidth="2" strokeLinecap="round" />
            ))}
          </g>

          {/* trzon włosa */}
          <rect x="-10" y="150" width="580" height="80" rx="40" fill="url(#fbaHair)" />
          <g clipPath="url(#fbaClip)">
            {/* włókna kory */}
            {[170, 182, 194, 206, 218].map((y) => <path key={y} d={`M-10 ${y} C 140 ${y - 4}, 280 ${y + 4}, 570 ${y - 2}`} fill="none" stroke="#3e2618" strokeWidth="1" opacity=".35" />)}
            {/* ubytki we wnętrzu włosa — wypełnia je keratyna */}
            {GAPS.map(([x, y]) => <ellipse key={`${x}${y}`} className="fba__gap" cx={x} cy={y} rx="16" ry="6" />)}
            {/* połysk na zdrowym włosie */}
            <rect className="fba__shine" x="-200" y="156" width="200" height="22" rx="11" fill="url(#fbaShine)" />
          </g>

          {/* łuski (kutykula): górna i dolna krawędź */}
          {XS.map((x) => (
            <path key={`t${x}`} className="fba__sc fba__sc--t" d={`M${x} 152 q 20 -8 42 -2`} style={{ transformOrigin: `${x}px 152px` }} />
          ))}
          {XS.map((x) => (
            <path key={`b${x}`} className="fba__sc fba__sc--b" d={`M${x} 228 q 20 8 42 2`} style={{ transformOrigin: `${x}px 228px` }} />
          ))}

          {/* keratyna: drobinki wnikają we włos */}
          {GAPS.map(([x, y], k) => (
            <circle key={k} className="fba__ker" cx={x} cy="92" r="5" style={{ ["--dy" as string]: `${y - 92}px`, animationDelay: `${k * 0.12}s` }} />
          ))}

          <g className="ipl__lbls">
            <text x="22" y="128">łuski</text>
            <text x="548" y="270" textAnchor="end">wnętrze włosa</text>
          </g>
        </svg>
        <span className="ipl__note fba__note--1">Uniesione łuski: puszenie i matowość</span>
        <span className="ipl__note fba__note--2">Keratyna wypełnia ubytki</span>
        <span className="ipl__note fba__note--3">Łuski się zamykają, włos lśni</span>
      </div>
    </div>
  );
}
