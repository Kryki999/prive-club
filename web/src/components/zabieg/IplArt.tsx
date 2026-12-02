/* Ilustracja „Jak to działa” dla zabiegów światłem (IPL): przekrój skóry, głowica, błysk, nagrzanie i zamknięcie naczynka.
   Czysty SVG + CSS (bez JS), jedna pętla 6 s; podpisy pojawiają się w scenie w tym samym rytmie. */
export function IplArt() {
  return (
    <div className="ipl" aria-hidden="true">
      <div className="ipl__stage">
      <svg className="ipl__svg" viewBox="0 0 560 380">
        <defs>
          <pattern id="iplCells" width="22" height="14" patternUnits="userSpaceOnUse">
            <rect x="1" y="1" width="20" height="12" rx="6" fill="#f6dccd" stroke="#e8c2b0" strokeWidth="1" />
          </pattern>
          <linearGradient id="iplDerm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#efc9b8" /><stop offset="1" stopColor="#e6b8a6" /></linearGradient>
          <linearGradient id="iplFat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4e2c4" /><stop offset="1" stopColor="#efd6ad" /></linearGradient>
          <linearGradient id="iplBody" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2c2a31" /><stop offset=".5" stopColor="#4a4752" /><stop offset="1" stopColor="#22202a" /></linearGradient>
          <linearGradient id="iplGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9f2ff" /><stop offset="1" stopColor="#9fd3f0" /></linearGradient>
          <linearGradient id="iplBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6dc" stopOpacity=".95" /><stop offset=".55" stopColor="#ffb36b" stopOpacity=".7" /><stop offset="1" stopColor="#ff9a5c" stopOpacity="0" /></linearGradient>
          <radialGradient id="iplHeat"><stop offset="0" stopColor="#ff8a3d" stopOpacity=".85" /><stop offset=".6" stopColor="#ffb070" stopOpacity=".35" /><stop offset="1" stopColor="#ffd2a0" stopOpacity="0" /></radialGradient>
          <clipPath id="iplSkin"><rect x="0" y="128" width="560" height="252" /></clipPath>
        </defs>

        {/* warstwy skóry */}
        <g clipPath="url(#iplSkin)">
          <rect x="0" y="128" width="560" height="252" fill="url(#iplDerm)" />
          <rect x="0" y="300" width="560" height="80" fill="url(#iplFat)" />
          {[[40, 330], [110, 345], [185, 328], [260, 342], [335, 330], [410, 346], [485, 332]].map(([x, y]) => (
            <ellipse key={x} cx={x} cy={y} rx="34" ry="20" fill="#f7e8cc" stroke="#e8cfa4" strokeWidth="1.5" />
          ))}
          {[168, 188, 252, 272].map((y, k) => (
            <path key={y} d={`M-10 ${y} C 80 ${y - 10}, 160 ${y + 10}, 260 ${y} S 440 ${y - 10}, 570 ${y + 4}`} fill="none" stroke="#f4d3c4" strokeWidth={k % 2 ? 1.5 : 2.5} opacity=".7" />
          ))}
          <rect x="0" y="128" width="560" height="26" fill="url(#iplCells)" />
          <rect x="0" y="128" width="560" height="3" fill="#e9b9a3" />
          {/* naczynka */}
          <path className="ipl__vsl-bg" d="M-10 214 C 90 196, 170 236, 280 214 S 460 196, 570 220" />
          <path className="ipl__vsl" d="M-10 214 C 90 196, 170 236, 280 214 S 460 196, 570 220" />
          <path className="ipl__flow" d="M-10 214 C 90 196, 170 236, 280 214 S 460 196, 570 220" />
          <path className="ipl__vsl ipl__vsl--sm" d="M60 262 C 150 250, 230 280, 330 262 S 480 250, 570 266" />
          <circle className="ipl__heat" cx="280" cy="214" r="70" fill="url(#iplHeat)" />
          <path className="ipl__close" d="M226 220 C 250 218, 262 214, 280 214 S 312 210, 334 207" />
        </g>

        {/* żel i głowica */}
        <ellipse className="ipl__gel" cx="280" cy="127" rx="74" ry="7" fill="#cfeeff" opacity=".8" />
        <g className="ipl__head">
          <polygon className="ipl__beam" points="244,122 316,122 306,222 254,222" fill="url(#iplBeam)" />
          <rect x="236" y="34" width="88" height="80" rx="16" fill="url(#iplBody)" />
          <rect x="250" y="12" width="60" height="30" rx="10" fill="#3a3740" />
          <rect x="244" y="108" width="72" height="14" rx="5" fill="url(#iplGlass)" />
          <rect className="ipl__led" x="270" y="56" width="20" height="5" rx="2.5" fill="#7fe0ff" />
          <text x="280" y="88" textAnchor="middle" className="ipl__brand">IPL</text>
        </g>
        <rect className="ipl__flash" x="0" y="0" width="560" height="380" fill="#fff" />

        {/* podpisy warstw */}
        <g className="ipl__lbls">
          <text x="548" y="146" textAnchor="end">naskórek</text>
          <text x="548" y="244" textAnchor="end">skóra właściwa</text>
          <text x="548" y="370" textAnchor="end">tkanka podskórna</text>
          <text x="22" y="196">naczynko</text>
        </g>
      </svg>
      {/* podpisy w scenie: pojawiają się tam, gdzie coś się dzieje (ten sam rytm 6 s co animacja) */}
      <span className="ipl__note ipl__note--1">Błysk światła</span>
      <span className="ipl__note ipl__note--2">Naczynko się nagrzewa</span>
      <span className="ipl__note ipl__note--3">Naczynko się zamyka</span>
      </div>
    </div>
  );
}
