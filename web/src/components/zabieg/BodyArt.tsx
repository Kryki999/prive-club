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

/* Warianty dla podstron zabiegów (ta sama tkanka, inne narzędzie i inny efekt):
   wave — fala uderzeniowa (kręgi od głowicy), cavi — ultradźwięki i mikropęcherzyki w płatach tłuszczu,
   lpg — głowica z rolkami zasysa i roluje fałd skóry, drenaż, co2 — igła i pęcherzyki CO₂, lepsze ukrwienie. */
export type BodyVariant = "wave" | "cavi" | "lpg" | "co2";
const NOTES: Record<BodyVariant, [string, string, string]> = {
  wave: ["Fala dociera w głąb tkanki", "Lepsze krążenie i drenaż", "Skóra gładsza i jędrniejsza"],
  cavi: ["Ultradźwięki tworzą mikropęcherzyki", "Komórki tłuszczowe oddają tłuszcz", "Masaż wspiera drenaż"],
  lpg: ["Rolki zasysają i rolują skórę", "Krążenie i drenaż przyspieszają", "Skóra gładsza i jędrniejsza"],
  co2: ["CO₂ podany cienką igłą", "Tkanka lepiej ukrwiona i dotleniona", "Skóra produkuje więcej kolagenu"],
};
const BUBBLES = [[40, 236], [62, 268], [138, 226], [160, 262], [132, 290], [236, 240], [254, 276], [330, 232], [352, 266], [326, 292], [428, 238], [446, 272], [520, 250]];
const GAS = [[214, 168], [238, 160], [262, 172], [288, 162], [312, 174], [336, 164], [226, 186], [302, 190], [250, 196], [326, 198], [276, 204]];

export function BodyArt({ variant = "wave" }: { variant?: BodyVariant }) {
  const N = NOTES[variant];
  return (
    <div className={`ipl bda bda--${variant}`} aria-hidden="true">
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

          {/* kawitacja: mikropęcherzyki w płatach tłuszczu */}
          {variant === "cavi" && (
            <g className="bda__bubs">
              {BUBBLES.map(([x, y], k) => <circle key={k} className="bda__bub" cx={x} cy={y} r={5 + (k % 3) * 2} style={{ animationDelay: `${(k % 5) * 0.12}s` }} />)}
              {[0, 1, 2].map((k) => <path key={k} className="bda__us" d={`M${238 - k * 18} ${150 + k * 22} Q 280 ${170 + k * 30} ${322 + k * 18} ${150 + k * 22}`} style={{ animationDelay: `${k * 0.25}s` }} />)}
            </g>
          )}
          {/* karboksyterapia: pęcherzyki CO₂ rozchodzą się w skórze */}
          {variant === "co2" && (
            <g className="bda__gas">
              {GAS.map(([x, y], k) => <circle key={k} className="bda__g" cx={x} cy={y} r={4 + (k % 3) * 1.6} style={{ animationDelay: `${(k % 6) * 0.1}s` }} />)}
            </g>
          )}

          {/* fala: kręgi rozchodzące się od głowicy w głąb tkanki */}
          {variant === "wave" && <g className="bda__waves">
            {[0, 1, 2].map((k) => (
              <circle key={k} className="bda__wave" cx="280" cy="122" r="40" style={{ animationDelay: `${k * 0.4}s` }} />
            ))}
          </g>}

          {/* głowica urządzenia: inna dla każdego zabiegu */}
          {(variant === "wave" || variant === "cavi") && (
            <g className="bda__head">
              <rect x="262" y="-10" width="36" height="96" rx="12" fill="url(#bdaHead)" stroke="#a9b8c1" strokeWidth="1.2" />
              <rect x={variant === "cavi" ? 246 : 254} y="82" width={variant === "cavi" ? 68 : 52} height="30" rx="14" fill="#dfe7eb" stroke="#a9b8c1" strokeWidth="1.2" />
              <rect x={variant === "cavi" ? 254 : 262} y="108" width={variant === "cavi" ? 52 : 36} height="8" rx="4" fill={variant === "cavi" ? "#7fb8c9" : "#8fa7b4"} />
            </g>
          )}
          {variant === "lpg" && (
            <g className="bda__lpg">
              <path className="bda__fold" d="M206 126 C 236 126, 248 96, 280 96 S 324 126, 354 126 Z" />
              <rect x="226" y="40" width="108" height="58" rx="22" fill="url(#bdaHead)" stroke="#a9b8c1" strokeWidth="1.2" />
              <g className="bda__roll"><circle cx="246" cy="106" r="15" fill="#e8eef1" stroke="#a9b8c1" strokeWidth="1.5" /><path d="M236 106h20M246 96v20" stroke="#a9b8c1" strokeWidth="1.5" /></g>
              <g className="bda__roll"><circle cx="314" cy="106" r="15" fill="#e8eef1" stroke="#a9b8c1" strokeWidth="1.5" /><path d="M304 106h20M314 96v20" stroke="#a9b8c1" strokeWidth="1.5" /></g>
              <path d="M280 40V-10" stroke="#a9b8c1" strokeWidth="10" strokeLinecap="round" />
            </g>
          )}
          {variant === "co2" && (
            <g className="bda__ndl">
              <path d="M360 20 L 300 150" stroke="#9aa9b2" strokeWidth="3" strokeLinecap="round" />
              <rect x="350" y="-30" width="22" height="56" rx="6" transform="rotate(25 361 -2)" fill="url(#bdaHead)" stroke="#a9b8c1" strokeWidth="1.2" />
            </g>
          )}

          <g className="ipl__lbls">
            <text x="548" y="176" textAnchor="end">skóra</text>
            <text x="548" y="372" textAnchor="end">tkanka podskórna</text>
          </g>
        </svg>
        <span className="ipl__note bda__note--1">{N[0]}</span>
        <span className="ipl__note bda__note--2">{N[1]}</span>
        <span className="ipl__note bda__note--3">{N[2]}</span>
      </div>
    </div>
  );
}
