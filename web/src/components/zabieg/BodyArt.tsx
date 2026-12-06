/* Ilustracja „Jak to działa” dla działu Modelowanie sylwetki: przekrój skóry z cellulitem.
   Pętla 8 s (czysty SVG + CSS): fala z głowicy wchodzi w tkankę → krążenie i drenaż → płaty tłuszczu
   mniejsze, „skórka pomarańczowa” na powierzchni się wygładza. Podpisy w scenie, jak w IplArt/HairArt. */
const LOBES = [
  { x: 52, y: 250, rx: 46, ry: 76 },
  { x: 148, y: 246, rx: 45, ry: 80 },
  { x: 244, y: 252, rx: 46, ry: 74 },
  { x: 340, y: 246, rx: 45, ry: 80 },
  { x: 436, y: 250, rx: 46, ry: 76 },
  { x: 528, y: 246, rx: 41, ry: 78 },
];
const BUMPS = [52, 148, 244, 340, 436, 528];

export function BodyArt() {
  return (
    <div className="ipl bda" aria-hidden="true">
      <div className="ipl__stage">
        <svg className="ipl__svg" viewBox="0 0 560 380">
          <defs>
            <linearGradient id="bdaDerm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#efc9b8" /><stop offset="1" stopColor="#e9bba8" /></linearGradient>
            <linearGradient id="bdaFat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6e6c8" /><stop offset="1" stopColor="#efd5a8" /></linearGradient>
            <radialGradient id="bdaLobe" cx=".45" cy=".4"><stop offset="0" stopColor="#fbf0d8" /><stop offset="1" stopColor="#f0d7a6" /></radialGradient>
            <linearGradient id="bdaHead" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c9d6dd" /><stop offset=".5" stopColor="#eef3f5" /><stop offset="1" stopColor="#b9c8d0" /></linearGradient>
            <clipPath id="bdaSkin"><rect x="0" y="124" width="560" height="256" /></clipPath>
          </defs>

          {/* „skórka pomarańczowa”: wybrzuszenia nad płatami tłuszczu — spłaszczają się w trzeciej fazie */}
          <g className="bda__bumps">
            {BUMPS.map((x) => <ellipse key={x} className="bda__bump" cx={x} cy="134" rx="42" ry="24" />)}
          </g>

          <g clipPath="url(#bdaSkin)">
            <rect x="0" y="124" width="560" height="256" fill="url(#bdaFat)" />
            <rect x="0" y="124" width="560" height="64" fill="url(#bdaDerm)" />
            {/* przegrody łącznotkankowe między płatami */}
            {[100, 196, 292, 388, 484].map((x) => <path key={x} d={`M${x} 186 C ${x - 6} 240, ${x + 6} 300, ${x} 380`} fill="none" stroke="#e2bf92" strokeWidth="3" />)}
            {/* płaty tłuszczu: wpychają się w skórę, potem maleją */}
            {LOBES.map((l) => (
              <ellipse key={l.x} className="bda__lobe" cx={l.x} cy={l.y} rx={l.rx} ry={l.ry} fill="url(#bdaLobe)" stroke="#e7c48f" strokeWidth="1.5" />
            ))}
            {/* krążenie i drenaż */}
            <path className="bda__vsl" d="M-10 206 C 80 196, 160 214, 280 204 S 470 196, 570 210" />
            <path className="bda__flow" d="M-10 206 C 80 196, 160 214, 280 204 S 470 196, 570 210" />
            <path className="bda__lymph" d="M-10 352 C 100 344, 200 360, 300 350 S 480 344, 570 356" />
            <rect x="0" y="124" width="560" height="3" fill="#e5b39d" />
          </g>

          {/* fala: kręgi rozchodzące się od głowicy w głąb tkanki */}
          <g className="bda__waves">
            {[0, 1, 2].map((k) => (
              <circle key={k} className="bda__wave" cx="280" cy="122" r="40" style={{ animationDelay: `${k * 0.4}s` }} />
            ))}
          </g>

          {/* głowica urządzenia */}
          <g className="bda__head">
            <rect x="262" y="-10" width="36" height="96" rx="12" fill="url(#bdaHead)" stroke="#a9b8c1" strokeWidth="1.2" />
            <rect x="254" y="82" width="52" height="30" rx="10" fill="#dfe7eb" stroke="#a9b8c1" strokeWidth="1.2" />
            <rect x="262" y="108" width="36" height="8" rx="4" fill="#8fa7b4" />
          </g>

          <g className="ipl__lbls">
            <text x="548" y="176" textAnchor="end">skóra</text>
            <text x="548" y="372" textAnchor="end">tkanka podskórna</text>
          </g>
        </svg>
        <span className="ipl__note bda__note--1">Fala dociera w głąb tkanki</span>
        <span className="ipl__note bda__note--2">Lepsze krążenie i drenaż</span>
        <span className="ipl__note bda__note--3">Skóra gładsza i jędrniejsza</span>
      </div>
    </div>
  );
}
