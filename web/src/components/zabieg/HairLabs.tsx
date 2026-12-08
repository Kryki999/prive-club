"use client";
/* Moduły autorskie fryzjera w ramie LabTabs (ilustracja + przyciski, bez autoodtwarzania):
   ExtLab  — przedłużanie: jak mocujemy pasmo (taśmy, keratyna, nano ringi), zbliżenie przy skórze głowy;
   CurlLab — flising i trwała: od delikatnej fali do mocnego loka, z grubością wałka. */
import { LabTabs, type LabStep } from "./LabTabs";

const OWN = [70, 86, 102, 118, 134, 150];

function Ext({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="hlb__svg">
      <rect x="-100" y="-100" width="600" height="500" fill="#f4e7df" />
      {/* skóra głowy u góry, własne włosy rosną w dół */}
      <path d="M0 0 H 400 V 44 Q 200 62 0 44 Z" fill="#efc9b8" />
      {OWN.map((x, k) => <path key={x} d={`M${x + 90} 52 C ${x + 88} 120, ${x + 96} 200, ${x + 92} 300`} stroke="#5c3722" strokeWidth="3" fill="none" strokeLinecap="round" opacity={k % 2 ? .85 : 1} />)}
      {/* pasmo przedłużające: dobrane kolorem, dołączone ok. 1 cm od skóry */}
      <g className="hlb__in" key={i}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <path key={k} d={`M${(i === 0 ? 152 : 180) + k * (i === 0 ? 12 : 6)} ${i === 0 ? 96 : 104} C ${165 + k * 10} 180, ${160 + k * 11} 240, ${158 + k * 12} 300`} stroke="#6b432b" strokeWidth="2.6" fill="none" strokeLinecap="round" opacity=".9" />)}
        {i === 0 && (
          <g>
            {/* dwie taśmy z włosem własnym pomiędzy */}
            <rect x="140" y="80" width="120" height="16" rx="4" fill="#f7f1ea" stroke="#cdbdb0" strokeWidth="1.5" />
            <rect x="140" y="98" width="120" height="16" rx="4" fill="#f7f1ea" stroke="#cdbdb0" strokeWidth="1.5" opacity=".92" />
          </g>
        )}
        {i === 1 && (
          <g>
            {/* zgrzew keratynowy: małe, płaskie łączenie */}
            <ellipse cx="200" cy="102" rx="12" ry="18" fill="#e8c36a" stroke="#c9a24a" strokeWidth="1.5" />
            <path d="M188 92 h 24 M188 102 h 24 M188 112 h 24" stroke="#c9a24a" strokeWidth="1" />
          </g>
        )}
        {i === 2 && (
          <g>
            {/* nano ring: maleńki metalowy pierścień zaciśnięty na paśmie */}
            <circle cx="200" cy="100" r="9" fill="none" stroke="#9aa6b1" strokeWidth="5" />
            <circle cx="200" cy="100" r="9" fill="none" stroke="#e7ebef" strokeWidth="1.5" />
          </g>
        )}
      </g>
      <g className="ipl__lbls">
        <text x="270" y="30">skóra głowy</text>
      </g>
    </svg>
  );
}

/* skręt: fala = sinus, loki i mocny skręt = pętle (rzut spirali), wałek w tej samej skali */
const CURL = [{ r: 30, A: 14, B: 9, C: 0 }, { r: 20, A: 15, B: 5.2, C: 9 }, { r: 12, A: 10, B: 3, C: 7 }];
function Curl({ i }: { i: number }) {
  const c = CURL[i];
  const lock = (x0: number, k: number) => {
    const pts: string[] = [];
    const T = (250 / c.B);
    for (let t = 0; t <= T; t += 0.18) {
      const x = x0 + c.A * Math.cos(t + k * 0.9);
      const y = 30 + c.B * t + c.C * Math.sin(t + k * 0.9);
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return `M${pts.join(" L")}`;
  };
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="hlb__svg">
      <rect x="-100" y="-100" width="600" height="500" fill="#f4e7df" />
      <g className="hlb__in" key={i}>
        {[100, 140, 180, 220, 260].map((x, k) => <path key={x} d={lock(x, k)} stroke={k % 2 ? "#8a5a3a" : "#6b432b"} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
        <g transform="translate(336 150)">
          <circle r={c.r} fill="#f1b9c8" stroke="#d98ea3" strokeWidth="2" />
          <circle r={c.r * .45} fill="#fbe3ea" />
        </g>
      </g>
      <g className="ipl__lbls">
        <text x="384" y={150 + c.r + 22} textAnchor="end">wałek</text>
      </g>
    </svg>
  );
}

export function ExtLab({ title, lead, steps, note }: { title: [string, string]; lead: string; steps: LabStep[]; note?: string }) {
  return <LabTabs title={title} lead={lead} steps={steps} note={note} art={(i) => <Ext i={i} />} />;
}

export function CurlLab({ title, lead, steps, note }: { title: [string, string]; lead: string; steps: LabStep[]; note?: string }) {
  return <LabTabs title={title} lead={lead} steps={steps} note={note} art={(i) => <Curl i={i} />} />;
}
