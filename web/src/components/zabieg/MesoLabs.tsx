"use client";
/* Moduły autorskie kosmetologii estetycznej, w ramie LabTabs (ilustracja + przyciski, bez autoodtwarzania):
   - Ingredients (mezoterapia igłowa): co jest w preparacie i co robi każdy składnik — powiększenie skóry właściwej;
   - Depth (Dermapen 4.0): jak głęboko pracują igły — przekrój skóry z miarką w milimetrach. */
import { LabTabs, type LabStep } from "./LabTabs";

const DEFS = (
  <defs>
    <linearGradient id="mlDerm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3d3c4" /><stop offset="1" stopColor="#eab8a5" /></linearGradient>
    <linearGradient id="mlFat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f8ebd2" /><stop offset="1" stopColor="#f0d9b0" /></linearGradient>
    <linearGradient id="mlBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7f3f1" /><stop offset="1" stopColor="#efe7e3" /></linearGradient>
    <linearGradient id="mlMetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c9d6dd" /><stop offset=".5" stopColor="#f1f5f7" /><stop offset="1" stopColor="#b9c8d0" /></linearGradient>
    <clipPath id="mlLens"><circle cx="300" cy="225" r="168" /></clipPath>
  </defs>
);

/* ── składniki preparatu ── */
const WATER = [[170, 150], [214, 120], [262, 168], [318, 132], [372, 176], [420, 140], [196, 300], [252, 330], [350, 318], [410, 290], [160, 236], [442, 236]];
const BEADS = Array.from({ length: 11 }, (_, k) => k);

function Ingredient({ i }: { i: number }) {
  return (
    <g clipPath="url(#mlLens)">
      <rect x="100" y="40" width="400" height="380" fill="url(#mlDerm)" />
      {[120, 170, 220, 270, 320, 370].map((y) => (
        <path key={y} d={`M110 ${y} C 170 ${y - 10}, 230 ${y + 10}, 300 ${y} S 430 ${y - 10}, 490 ${y}`} fill="none" stroke="#dca08c" strokeWidth="2.4" opacity=".45" />
      ))}
      {/* 0: kwas hialuronowy — łańcuch, który wiąże cząsteczki wody */}
      <g className={`ml__g${i === 0 ? " is-on" : ""}`}>
        <path d="M130 228 C 180 190, 220 270, 270 228 S 360 190, 410 228 S 460 262, 480 236" fill="none" stroke="#5aa7cf" strokeWidth="7" strokeLinecap="round" />
        {WATER.map(([x, y], k) => (
          <g key={k} className="ml__h2o" style={{ animationDelay: `${(k % 6) * 0.18}s` }}>
            <circle cx={x} cy={y} r="11" fill="#d9eef8" stroke="#8cc3df" strokeWidth="1.5" />
            <circle cx={x - 8} cy={y - 7} r="4.5" fill="#fff" stroke="#8cc3df" strokeWidth="1.2" />
            <circle cx={x + 8} cy={y - 7} r="4.5" fill="#fff" stroke="#8cc3df" strokeWidth="1.2" />
          </g>
        ))}
      </g>
      {/* 1: witaminy — antyoksydanty gaszą wolne rodniki */}
      <g className={`ml__g${i === 1 ? " is-on" : ""}`}>
        {[[190, 160], [380, 150], [240, 296], [380, 282], [300, 220]].map(([x, y], k) => (
          <g key={k}>
            <circle className="ml__rad" cx={x} cy={y} r="14" fill="#e98a6b" style={{ animationDelay: `${k * 0.22}s` }} />
            <path className="ml__rad" d={`M${x - 22} ${y} h-10 M${x + 22} ${y} h10 M${x} ${y - 22} v-10 M${x} ${y + 22} v10`} stroke="#e98a6b" strokeWidth="3" strokeLinecap="round" style={{ animationDelay: `${k * 0.22}s` }} />
            <circle cx={x + 34} cy={y + 26} r="16" fill="#f6c95c" stroke="#e0a93a" strokeWidth="1.5" />
            <path d={`M${x + 27} ${y + 26} l5 5 9 -10`} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
      </g>
      {/* 2: aminokwasy — cegiełki, z których skóra składa kolagen */}
      <g className={`ml__g${i === 2 ? " is-on" : ""}`}>
        {BEADS.map((k) => (
          <circle key={k} className="ml__bead" cx={150 + k * 30} cy={228 + Math.sin(k * 1.1) * 18} r="13" fill={["#f2a6b8", "#f6c95c", "#9fd0b5", "#a9c7ee"][k % 4]} stroke="#fff" strokeWidth="2" style={{ animationDelay: `${k * 0.08}s` }} />
        ))}
        <path className="ml__coll" d="M130 150 C 200 130, 260 170, 330 150 S 440 130, 480 150" fill="none" stroke="#e48aa0" strokeWidth="9" strokeLinecap="round" />
        <path className="ml__coll" d="M130 310 C 200 290, 260 330, 330 310 S 440 290, 480 310" fill="none" stroke="#e48aa0" strokeWidth="9" strokeLinecap="round" />
      </g>
      {/* 3: mikroelementy — drobne jony wspierają pracę komórek */}
      <g className={`ml__g${i === 3 ? " is-on" : ""}`}>
        {[[220, 230], [360, 210]].map(([x, y], k) => (
          <g key={k}>
            <ellipse cx={x} cy={y} rx="62" ry="40" fill="#f7dccf" stroke="#d99a86" strokeWidth="2" />
            <circle cx={x + 10} cy={y + 4} r="14" fill="#c98f7c" />
          </g>
        ))}
        {[[195, 145, "Zn"], [300, 112, "Cu"], [405, 145, "Mg"], [200, 318, "Si"], [300, 338, "Zn"], [400, 318, "Mg"]].map(([x, y, t], k) => (
          <g key={k} className="ml__ion" style={{ animationDelay: `${k * 0.2}s` }}>
            <circle cx={x as number} cy={y as number} r="18" fill="#fff" stroke="#b9a1c9" strokeWidth="2" />
            <text x={x as number} y={(y as number) + 5} textAnchor="middle" className="ml__sym">{t}</text>
          </g>
        ))}
      </g>
    </g>
  );
}

export function IngredientsLab({ title, lead, steps, note }: { title: [string, string]; lead: string; steps: LabStep[]; note?: string }) {
  return (
    <LabTabs title={title} lead={lead} steps={steps} note={note} art={(i) => (
      <svg className="lab__svg" viewBox="0 0 600 450" role="img" aria-label={steps[i].title}>
        {DEFS}
        <rect width="600" height="450" fill="url(#mlBg)" />
        <Ingredient i={i} />
        <circle cx="300" cy="225" r="168" fill="none" stroke="#fff" strokeWidth="10" />
        <circle cx="300" cy="225" r="174" fill="none" stroke="rgba(27,18,25,.08)" strokeWidth="2" />
        <g className="ipl__lbls"><text x="300" y="432" textAnchor="middle">skóra właściwa w powiększeniu</text></g>
      </svg>
    )} />
  );
}

/* ── głębokość igieł Dermapen ── */
const MM = 120; // px na 1 mm
const SURF = 70;
const DEPTHS = [0.5, 1, 1.5, 2];

export function DepthLab({ title, lead, steps, note }: { title: [string, string]; lead: string; steps: LabStep[]; note?: string }) {
  return (
    <LabTabs title={title} lead={lead} steps={steps} note={note} art={(i) => {
      const d = DEPTHS[Math.min(i, DEPTHS.length - 1)];
      const tip = SURF + d * MM * .78;
      return (
        <svg className="lab__svg" viewBox="0 0 600 450" role="img" aria-label={steps[i].title}>
          {DEFS}
          <rect width="600" height="450" fill="url(#mlBg)" />
          <rect x="0" y={SURF} width="600" height="380" fill="url(#mlFat)" />
          <rect x="0" y={SURF} width="600" height={MM * 1.6} fill="url(#mlDerm)" />
          <rect x="0" y={SURF} width="600" height="16" fill="#f6dccf" />
          {[118, 156, 194, 232].map((y) => <path key={y} d={`M90 ${y} C 190 ${y - 8}, 290 ${y + 8}, 390 ${y} S 540 ${y - 8}, 610 ${y}`} fill="none" stroke="#dca08c" strokeWidth="2" opacity=".5" />)}
          {/* miarka */}
          <g className="ml__ruler">
            {[0, 0.5, 1, 1.5, 2].map((m) => (
              <g key={m}>
                <path d={`M96 ${SURF + m * MM * .78} h22`} stroke={m === d ? "#1b1219" : "#a99aa2"} strokeWidth={m === d ? 3 : 1.6} />
                <text x="126" y={SURF + m * MM * .78 + 5} className={`ml__mm${m === d ? " is-on" : ""}`}>{String(m).replace(".", ",")} mm</text>
              </g>
            ))}
          </g>
          {/* mikrokanaliki do wybranej głębokości */}
          {[240, 278, 316, 354, 392, 430].map((x, k) => (
            <path key={`${x}${i}`} className="ml__ch" d={`M${x} ${SURF + 2} V ${tip}`} style={{ animationDelay: `${k * 0.05}s` }} />
          ))}
          <path className="ml__depth" d={`M196 ${tip} H 470`} />
          {/* głowica z igłami */}
          <g className="ml__pen" key={`p${i}`}>
            {[240, 278, 316, 354, 392, 430].map((x) => <path key={x} d={`M${x} ${SURF - 50} V ${tip}`} stroke="#8a98a1" strokeWidth="2.2" strokeLinecap="round" />)}
            <rect x="222" y={SURF - 84} width="226" height="34" rx="10" fill="#bfe1f2" stroke="#7fb8c9" strokeWidth="1.4" />
          </g>
          <g className="ipl__lbls">
            <text x="500" y={SURF + 12} textAnchor="end">naskórek</text>
            <text x="500" y={SURF + MM * 1.6 - 10} textAnchor="end">skóra właściwa</text>
            <text x="500" y="430" textAnchor="end">tkanka podskórna</text>
          </g>
        </svg>
      );
    }} />
  );
}
