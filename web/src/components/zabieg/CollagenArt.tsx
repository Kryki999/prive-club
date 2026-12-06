/* Ilustracja „Jak to działa” dla działu Kosmetologia estetyczna: przekrój skóry.
   Pętla 8 s (czysty SVG + CSS): mikroigły otwierają kanaliki i wprowadzają składniki aktywne →
   komórki skóry właściwej ruszają do pracy → przybywa nowych włókien kolagenu. Podpisy w scenie, jak w HairArt. */
const NEEDLES = [232, 256, 280, 304, 328];
const OLD = [
  "M-10 196 C 60 186, 120 206, 200 194 S 340 186, 420 198 S 520 206, 570 192",
  "M-10 262 C 70 272, 150 252, 240 264 S 380 274, 460 258 S 540 254, 570 266",
];
const NEW = [
  "M-10 176 C 50 168, 110 188, 180 176 S 300 166, 380 180 S 500 188, 570 174",
  "M-10 216 C 80 226, 150 206, 230 218 S 360 228, 440 212 S 530 206, 570 220",
  "M-10 238 C 60 230, 140 248, 220 236 S 350 226, 430 242 S 520 248, 570 234",
  "M-10 284 C 70 276, 160 294, 250 282 S 380 272, 470 288 S 540 292, 570 280",
];
const CELLS = [[118, 228], [196, 252], [366, 226], [452, 250], [280, 240], [60, 232], [520, 236]];

export function CollagenArt() {
  return (
    <div className="ipl cla" aria-hidden="true">
      <div className="ipl__stage">
        <svg className="ipl__svg" viewBox="0 0 560 380">
          <defs>
            <pattern id="claCells" width="22" height="14" patternUnits="userSpaceOnUse">
              <rect x="1" y="1" width="20" height="12" rx="6" fill="#f6dccd" stroke="#e8c2b0" strokeWidth="1" />
            </pattern>
            <linearGradient id="claDerm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f1cdbd" /><stop offset="1" stopColor="#e8bcaa" /></linearGradient>
            <linearGradient id="claFat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4e2c4" /><stop offset="1" stopColor="#efd6ad" /></linearGradient>
            <radialGradient id="claGlow"><stop offset="0" stopColor="#ffd2a8" stopOpacity=".9" /><stop offset="1" stopColor="#ffd2a8" stopOpacity="0" /></radialGradient>
            <linearGradient id="claPen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c9d6dd" /><stop offset=".5" stopColor="#f2f6f8" /><stop offset="1" stopColor="#b9c8d0" /></linearGradient>
            <clipPath id="claSkin"><rect x="0" y="120" width="560" height="260" /></clipPath>
          </defs>

          <g clipPath="url(#claSkin)">
            <rect x="0" y="120" width="560" height="260" fill="url(#claDerm)" />
            <rect x="0" y="318" width="560" height="62" fill="url(#claFat)" />
            {[[40, 346], [130, 356], [220, 344], [330, 354], [430, 344], [520, 354]].map(([x, y]) => (
              <ellipse key={x} cx={x} cy={y} rx="36" ry="19" fill="#f7e8cc" stroke="#e8cfa4" strokeWidth="1.5" />
            ))}
            {/* stare włókna: cienkie i rzadkie */}
            {OLD.map((d) => <path key={d} d={d} fill="none" stroke="#f6dfd4" strokeWidth="3" strokeLinecap="round" />)}
            {/* komórki skóry właściwej: „budzą się” po mikronakłuciach */}
            {CELLS.map(([x, y], k) => (
              <g key={x} style={{ transformOrigin: `${x}px ${y}px` }}>
                <circle className="cla__glow" cx={x} cy={y} r="26" fill="url(#claGlow)" style={{ transformOrigin: `${x}px ${y}px`, animationDelay: `${(k % 3) * 0.12}s` }} />
                <ellipse className="cla__cell" cx={x} cy={y} rx="9" ry="6" />
              </g>
            ))}
            {/* nowe włókna kolagenu — rysują się w trzeciej fazie */}
            {NEW.map((d, k) => <path key={d} className="cla__fib" d={d} style={{ animationDelay: `${k * 0.1}s` }} />)}
            {/* mikrokanaliki po nakłuciach */}
            {NEEDLES.map((x) => <rect key={x} className="cla__ch" x={x - 1.5} y="120" width="3" height="40" rx="1.5" />)}
            {/* składniki aktywne spływają kanalikami */}
            {NEEDLES.map((x, k) => <circle key={x} className="cla__drop" cx={x} cy="124" r="3.6" style={{ animationDelay: `${k * 0.08}s` }} />)}
            <rect x="0" y="120" width="560" height="24" fill="url(#claCells)" />
            <rect x="0" y="120" width="560" height="3" fill="#e9b9a3" />
          </g>

          {/* głowica z mikroigłami: dwa „stemple” */}
          <g className="cla__pen">
            <rect x="244" y="-20" width="72" height="80" rx="14" fill="url(#claPen)" stroke="#a9b8c1" strokeWidth="1.2" />
            <rect x="222" y="56" width="116" height="22" rx="8" fill="#e3eaee" stroke="#a9b8c1" strokeWidth="1.2" />
            {NEEDLES.map((x) => <path key={x} d={`M${x} 78 L${x} 112`} stroke="#8a9aa4" strokeWidth="2" strokeLinecap="round" />)}
          </g>

          <g className="ipl__lbls">
            <text x="548" y="137" textAnchor="end">naskórek</text>
            <text x="22" y="312">skóra właściwa</text>
            <text x="548" y="372" textAnchor="end">tkanka podskórna</text>
          </g>
        </svg>
        <span className="ipl__note cla__note--1">Mikronakłucia i składniki aktywne</span>
        <span className="ipl__note cla__note--2">Skóra uruchamia regenerację</span>
        <span className="ipl__note cla__note--3">Przybywa kolagenu i elastyny</span>
      </div>
    </div>
  );
}
