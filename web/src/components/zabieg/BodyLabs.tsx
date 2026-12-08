"use client";
/* Moduły „lab” zabiegów modelowania sylwetki (rama: LabTabs):
   - CelluliteStages (fala uderzeniowa): 4 stopnie cellulitu w skali Nürnbergera–Müllera — przekrój skóry,
     im wyższy stopień, tym mocniej płaty tłuszczu wypychają skórę między przegrodami.
   - FatCell (Cavi Lipo DEX): co dzieje się z komórką tłuszczową — ultradźwięki, mikropęcherzyki, komórka oddaje tłuszcz, drenaż. */
import { LabTabs, type LabStep } from "./LabTabs";

const SKIN_DEFS = (
  <defs>
    <linearGradient id="clSkin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3d3c2" /><stop offset="1" stopColor="#e9bca8" /></linearGradient>
    <linearGradient id="clFat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f8ead0" /><stop offset="1" stopColor="#efd6aa" /></linearGradient>
    <radialGradient id="clLobe" cx=".45" cy=".4"><stop offset="0" stopColor="#fcf2dc" /><stop offset="1" stopColor="#f0d6a4" /></radialGradient>
    <linearGradient id="clBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7f3f1" /><stop offset="1" stopColor="#efe7e3" /></linearGradient>
  </defs>
);

/* ── stopnie cellulitu ──
   Przekrój: skóra (różowa) nad tkanką tłuszczową. Przegrody (włókna) trzymają skórę w miejscach dołeczków,
   a płaty tłuszczu między nimi z każdym stopniem mocniej wpychają się w skórę i wypychają jej powierzchnię. */
const AMP = [0, 4, 11, 20];       // wybrzuszenie powierzchni nad płatem
const LOBE = [3, 14, 30, 46];     // o ile płat wchodzi w skórę
const SEPT = [2.5, 3.5, 5, 6.5];  // grubość przegród (zwłóknienie)

function wave(base: number, amp: number) {
  // łuki nad płatami (środki co 100 px), dołki przy przegrodach (x = 100, 200, …)
  const dip = amp * .35;
  let d = `M-20 ${base + dip} L0 ${base + dip}`;
  for (let k = 0; k < 6; k++) d += ` Q ${50 + 100 * k} ${base - 2 * amp - dip} ${100 + 100 * k} ${base + dip}`;
  return d + ` L620 ${base + dip}`;
}

export function CelluliteStages({ title, lead, steps, note }: { title: [string, string]; lead: string; steps: LabStep[]; note?: string }) {
  return (
    <LabTabs title={title} lead={lead} steps={steps} note={note} art={(i) => {
      const top = wave(150, AMP[i]), deep = wave(236, LOBE[i]);
      return (
        <svg className="lab__svg" viewBox="0 0 600 450" role="img" aria-label={steps[i].title}>
          {SKIN_DEFS}
          <rect width="600" height="450" fill="url(#clBg)" />
          <path className="cl__surf" d={top + " L620 470 L-20 470 Z"} fill="url(#clSkin)" />
          <path className="cl__surf" d={deep + " L620 470 L-20 470 Z"} fill="url(#clFat)" />
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <ellipse key={k} className="cl__lobe" cx={50 + 100 * k} cy={318 - LOBE[i] * .9} rx="38" ry={64 + LOBE[i] * .25} fill="url(#clLobe)" stroke="#e7c48f" strokeWidth="1.5" />
          ))}
          {[1, 2, 3, 4, 5].map((k) => (
            <path key={k} className="cl__sept" d={`M${100 * k} ${236 + LOBE[i] * .35} C ${100 * k - 6} 320, ${100 * k + 6} 390, ${100 * k} 470`} fill="none" stroke="#d9a877" strokeWidth={SEPT[i]} strokeLinecap="round" />
          ))}
          <path className="cl__surf" d={top} fill="none" stroke="#dca08a" strokeWidth="2.5" />
          <g className="ipl__lbls">
            <text x="112" y="200">skóra</text>
            <text x="112" y="436">tkanka tłuszczowa</text>
          </g>
        </svg>
      );
    }} />
  );
}

/* ── komórka tłuszczowa ── */
const CELLS = [[180, 170], [282, 140], [384, 172], [130, 270], [232, 250], [334, 262], [436, 268], [270, 350], [386, 360], [170, 365]];
const DROPS = [[218, 206], [252, 196], [318, 212], [352, 226], [206, 300], [300, 312], [402, 312], [320, 400]];

export function FatCell({ title, lead, steps, note }: { title: [string, string]; lead: string; steps: LabStep[]; note?: string }) {
  return (
    <LabTabs title={title} lead={lead} steps={steps} note={note} art={(i) => (
      <svg className="lab__svg" viewBox="0 0 600 450" role="img" aria-label={steps[i].title}>
        {SKIN_DEFS}
        <rect width="600" height="450" fill="#f6e9cf" />
        {/* naczynie limfatyczne */}
        <path d="M-10 430 C 120 410, 260 440, 380 420 S 560 410, 610 424" fill="none" stroke="#bcd6e6" strokeWidth="22" strokeLinecap="round" opacity=".7" />
        <path className={`fc__flow${i >= 3 ? " is-on" : ""}`} d="M-10 430 C 120 410, 260 440, 380 420 S 560 410, 610 424" fill="none" stroke="#7fb3d6" strokeWidth="4" strokeDasharray="8 16" strokeLinecap="round" />
        {/* komórki */}
        {CELLS.map(([x, y], k) => (
          <g key={k} className="fc__cell" style={{ transform: `scale(${i >= 2 ? 0.8 : 1})`, transformOrigin: `${x}px ${y}px` }}>
            <circle cx={x} cy={y} r="56" fill="url(#clLobe)" stroke={i === 2 ? "#e7a86a" : "#e2c08c"} strokeWidth="2" strokeDasharray={i === 2 ? "10 6" : "none"} />
            <circle cx={x + 26} cy={y + 20} r="6" fill="#d8b07c" />
          </g>
        ))}
        {/* ultradźwięki */}
        <g className={`fc__us${i === 0 ? " is-on" : ""}`}>
          {[0, 1, 2, 3].map((k) => <path key={k} d={`M${120 + k * 40} 20 Q 300 ${80 + k * 26} ${480 - k * 40} 20`} fill="none" stroke="#7fb8c9" strokeWidth="3" strokeLinecap="round" strokeDasharray="5 9" />)}
        </g>
        {/* mikropęcherzyki */}
        <g className={`fc__bub${i === 1 ? " is-on" : ""}`}>
          {CELLS.flatMap(([x, y], k) => [[x - 40, y - 34], [x + 44, y - 20], [x - 12, y + 50]].map(([bx, by], j) => (
            <circle key={`${k}${j}`} cx={bx} cy={by} r={5 + ((k + j) % 3) * 2} fill="#eef8fc" stroke="#9cc8da" strokeWidth="1.5" />
          )))}
        </g>
        {/* tłuszcz wypływający z komórek i odpływający z limfą */}
        <g className={`fc__drops${i >= 2 ? " is-on" : ""}${i >= 3 ? " is-away" : ""}`}>
          {DROPS.map(([x, y], k) => <circle key={k} cx={x} cy={y} r={7 + (k % 3) * 2} fill="#f3c35a" opacity=".85" />)}
        </g>
      </svg>
    )} />
  );
}
