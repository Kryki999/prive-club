"use client";
/* Moduły autorskie kosmetologii estetycznej, w ramie LabTabs (ilustracja + przyciski, bez autoodtwarzania):
   - Blood (osocze i fibryna): z Twojej krwi do skóry — pobranie, wirowanie, płyn czy żel, podanie;
   - Stim (stymulatory tkankowe): stymulator, nie wypełniacz — przekrój skóry ze zmarszczką. */
import { LabTabs, type LabStep } from "./LabTabs";

const DEFS = (
  <defs>
    <linearGradient id="blBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7f3f1" /><stop offset="1" stopColor="#efe7e3" /></linearGradient>
    <linearGradient id="blBlood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b8283d" /><stop offset="1" stopColor="#7e1424" /></linearGradient>
    <linearGradient id="blPlasma" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbe6a6" /><stop offset="1" stopColor="#f2c45c" /></linearGradient>
    <linearGradient id="blGel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f8dc8c" /><stop offset="1" stopColor="#e9b448" /></linearGradient>
    <linearGradient id="blGlass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset=".3" stopColor="#fff" stopOpacity=".05" /><stop offset=".8" stopColor="#fff" stopOpacity=".0" /><stop offset="1" stopColor="#fff" stopOpacity=".35" /></linearGradient>
    <linearGradient id="blDerm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3d3c4" /><stop offset="1" stopColor="#eab8a5" /></linearGradient>
    <linearGradient id="blFat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f8ebd2" /><stop offset="1" stopColor="#f0d9b0" /></linearGradient>
    <linearGradient id="blMetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c9d6dd" /><stop offset=".5" stopColor="#f1f5f7" /><stop offset="1" stopColor="#b9c8d0" /></linearGradient>
    <radialGradient id="blDep"><stop offset="0" stopColor="#fff6d8" /><stop offset=".55" stopColor="#f3c766" stopOpacity=".95" /><stop offset="1" stopColor="#f3c766" stopOpacity="0" /></radialGradient>
    <radialGradient id="blFill"><stop offset="0" stopColor="#e7f4fb" /><stop offset=".7" stopColor="#a9d3ea" stopOpacity=".95" /><stop offset="1" stopColor="#a9d3ea" stopOpacity="0" /></radialGradient>
    <radialGradient id="blStim" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#d9c4ee" stopOpacity=".8" /><stop offset="1" stopColor="#d9c4ee" stopOpacity="0" /></radialGradient>
  </defs>
);

/** probówka: x = środek, layers = od dołu [wysokość 0–1, kolor] */
function Tube({ x, top = 90, h = 280, w = 64, layers, gel, label }: { x: number; top?: number; h?: number; w?: number; layers: [number, string][]; gel?: boolean; label?: string }) {
  const L = x - w / 2;
  const inner = h - 14;
  let acc = 0;
  return (
    <g>
      <clipPath id={`blT${x}`}><path d={`M${L + 4} ${top + 10} V ${top + h - w / 2} a ${w / 2 - 4} ${w / 2 - 4} 0 0 0 ${w - 8} 0 V ${top + 10} Z`} /></clipPath>
      <g clipPath={`url(#blT${x})`}>
        <rect x={L} y={top} width={w} height={h} fill="#fff" opacity=".6" />
        {layers.map(([f, c], k) => {
          const hh = inner * f;
          const y = top + h - acc - hh;
          acc += hh;
          return <rect key={k} className="bl__layer" x={L} y={y} width={w} height={hh + 1} fill={c} style={{ animationDelay: `${k * 0.12}s` }} />;
        })}
        {gel && (
          <g className="bl__mesh" stroke="#c98d24" strokeWidth="1.4" fill="none" opacity=".7">
            {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${L} ${top + 40 + k * 22} q ${w / 2} ${k % 2 ? 14 : -14} ${w} 0`} />)}
            {[0, 1, 2].map((k) => <path key={`v${k}`} d={`M${L + 14 + k * 18} ${top + 30} q ${k % 2 ? 8 : -8} 50 0 100`} />)}
          </g>
        )}
        <rect x={L} y={top} width={w} height={h} fill="url(#blGlass)" />
      </g>
      <path d={`M${L + 4} ${top + 10} V ${top + h - w / 2} a ${w / 2 - 4} ${w / 2 - 4} 0 0 0 ${w - 8} 0 V ${top + 10}`} fill="none" stroke="#b9a9b2" strokeWidth="2.5" />
      <rect x={L - 4} y={top - 14} width={w + 8} height="26" rx="6" fill="#6d5480" />
      {label && <text x={x} y={top + h + 30} textAnchor="middle" className="bl__lbl">{label}</text>}
    </g>
  );
}

function Blood({ i }: { i: number }) {
  if (i === 0) {
    /* pobranie: krew spływa do probówki */
    return (
      <g>
        <Tube x={300} layers={[[0.92, "url(#blBlood)"]]} label="krew" />
        <path d="M300 0 V 74" stroke="#b8283d" strokeWidth="4" opacity=".35" strokeLinecap="round" />
        {[0, 1, 2].map((k) => <path key={k} className="bl__drop" d="M300 -14 c -5 8 -7 12 -7 15 a 7 7 0 0 0 14 0 c 0 -3 -2 -7 -7 -15 z" fill="#b8283d" style={{ animationDelay: `${k * 0.6}s` }} />)}
      </g>
    );
  }
  if (i === 1) {
    /* wirowanie: wirnik z czterema probówkami */
    return (
      <g>
        <circle cx="300" cy="215" r="150" fill="#fff" stroke="#d8ccd3" strokeWidth="3" />
        <circle cx="300" cy="215" r="128" fill="none" stroke="#efe5ea" strokeWidth="10" strokeDasharray="4 18" />
        <g className="bl__spin">
          {[0, 90, 180, 270].map((a) => (
            <g key={a} transform={`rotate(${a} 300 215)`}>
              <rect x="285" y="80" width="30" height="96" rx="15" fill="#fff" stroke="#b9a9b2" strokeWidth="2" />
              <rect x="288" y="84" width="24" height="34" rx="6" fill="url(#blPlasma)" />
              <rect x="288" y="118" width="24" height="4" fill="#f6f1f2" />
              <rect x="288" y="122" width="24" height="50" rx="11" fill="url(#blBlood)" />
            </g>
          ))}
          <circle cx="300" cy="215" r="22" fill="#6d5480" />
        </g>
        <text x="300" y="406" textAnchor="middle" className="bl__lbl">wirówka rozdziela krew na warstwy</text>
      </g>
    );
  }
  if (i === 2) {
    /* osocze (płyn) czy fibryna (żel) */
    return (
      <g>
        <Tube x={200} top={84} h={270} layers={[[0.44, "url(#blBlood)"], [0.03, "#f6f1f2"], [0.43, "url(#blPlasma)"]]} label="osocze PRP · płyn" />
        <Tube x={400} top={84} h={270} layers={[[0.44, "url(#blBlood)"], [0.03, "#f6f1f2"], [0.43, "url(#blGel)"]]} gel label="fibryna PRF · żel" />
        <path className="bl__wave" d="M172 202 q 14 -6 28 0 t 28 0" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity=".8" />
      </g>
    );
  }
  /* podanie: złote depozyty w skórze, czynniki wzrostu, nowe włókna */
  return (
    <g>
      <rect x="0" y="150" width="600" height="300" fill="url(#blFat)" />
      <rect x="0" y="150" width="600" height="150" fill="url(#blDerm)" />
      <rect x="0" y="150" width="600" height="16" fill="#f6dccf" />
      {[200, 236, 272].map((y) => <path key={y} d={`M0 ${y} C 120 ${y - 8}, 220 ${y + 8}, 320 ${y} S 520 ${y - 8}, 600 ${y}`} fill="none" stroke="#d99a86" strokeWidth="2" opacity=".6" />)}
      {[210, 246, 282].map((y, k) => <path key={`n${y}`} className="bl__fib" d={`M0 ${y} C 140 ${y - 6}, 240 ${y + 10}, 340 ${y} S 520 ${y - 6}, 600 ${y}`} style={{ animationDelay: `${0.6 + k * 0.15}s` }} />)}
      {[170, 245, 320, 395].map((x, k) => (
        <g key={x}>
          <ellipse className="bl__dep" cx={x} cy="222" rx="24" ry="13" fill="url(#blDep)" style={{ animationDelay: `${k * 0.12}s` }} />
          {[[-20, -18], [18, -24], [4, 16]].map(([dx, dy]) => (
            <path key={dx} className="bl__spk" d={`M${x + dx} ${222 + dy - 5} l1.6 3.4 3.4 1.6 -3.4 1.6 -1.6 3.4 -1.6 -3.4 -3.4 -1.6 3.4 -1.6 z`} fill="#e8a93a" style={{ animationDelay: `${0.3 + k * 0.12}s` }} />
          ))}
        </g>
      ))}
      <g className="bl__syr">
        <path d="M440 214 L 440 120" stroke="#9aa9b2" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="428" y="42" width="24" height="80" rx="5" fill="url(#blMetal)" stroke="#a9b8c1" strokeWidth="1.2" />
        <rect x="431" y="70" width="18" height="40" rx="3" fill="url(#blPlasma)" />
      </g>
      <g className="ipl__lbls">
        <text x="500" y="292" textAnchor="end">skóra właściwa</text>
        <text x="500" y="420" textAnchor="end">tkanka podskórna</text>
      </g>
    </g>
  );
}

export function BloodLab({ title, lead, steps, note }: { title: [string, string]; lead: string; steps: LabStep[]; note?: string }) {
  return (
    <LabTabs title={title} lead={lead} steps={steps} note={note} art={(i) => (
      <svg className="lab__svg" viewBox="0 0 600 450" role="img" aria-label={steps[i].title}>
        {DEFS}
        <rect width="600" height="450" fill="url(#blBg)" />
        <g key={i} className="bl__in"><Blood i={i} /></g>
      </svg>
    )} />
  );
}

/* ── stymulator, nie wypełniacz ── */
const SURF = 140;
const surface = (d: number) => `M0 ${SURF} H 220 C 250 ${SURF}, 275 ${SURF + d}, 300 ${SURF + d} C 325 ${SURF + d}, 350 ${SURF}, 380 ${SURF} H 600`;
const FIBERS = [190, 214, 238, 262, 286];

function Stim({ i }: { i: number }) {
  const d = i === 0 ? -6 : i === 1 ? 24 : 10;
  return (
    <g>
      <rect x="0" y={SURF} width="600" height={450 - SURF} fill="url(#blFat)" />
      <path d={`${surface(d)} V 320 H 0 Z`} fill="url(#blDerm)" className="st__skin" />
      <path d={surface(d)} fill="none" stroke="#e5b39d" strokeWidth="14" strokeLinejoin="round" opacity=".7" className="st__skin" />
      <path d={surface(d)} fill="none" stroke="#d99a86" strokeWidth="2.5" className="st__skin" />
      {/* stare włókna — przerwane, rzadsze */}
      {FIBERS.slice(0, i === 2 ? 5 : 3).map((y) => (
        <path key={y} d={`M0 ${y} C 90 ${y - 8}, 160 ${y + 8}, 240 ${y} M 360 ${y} C 430 ${y - 8}, 520 ${y + 8}, 600 ${y}`} fill="none" stroke="#d99a86" strokeWidth="2.2" opacity=".55" />
      ))}
      {i === 0 && (
        /* wypełniacz: żel w jednym miejscu podnosi zmarszczkę od spodu */
        <g className="st__in">
          <ellipse cx="300" cy={SURF + 50} rx="62" ry="38" fill="url(#blFill)" />
          <path d={`M300 ${SURF + 26} v -14 m -8 6 l 8 -8 8 8`} stroke="#5aa7cf" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="300" y="380" textAnchor="middle" className="bl__lbl">żel wypełnia jedno miejsce</text>
        </g>
      )}
      {i === 1 && (
        /* stymulator: rozchodzi się szeroko i budzi fibroblasty */
        <g className="st__in">
          <ellipse className="st__spread" cx="300" cy={SURF + 70} rx="230" ry="56" fill="url(#blStim)" />
          {[180, 300, 420].map((x, k) => (
            <g key={x} className="st__cell" style={{ animationDelay: `${k * 0.2}s` }}>
              <ellipse cx={x} cy={SURF + 72} rx="26" ry="13" fill="#f7dccf" stroke="#c98f7c" strokeWidth="2" />
              <circle cx={x + 4} cy={SURF + 72} r="6" fill="#a86f9e" />
              <path className="st__new" d={`M${x + 26} ${SURF + 72} c 22 -6 36 8 56 0`} style={{ animationDelay: `${0.5 + k * 0.2}s` }} />
              <path className="st__new" d={`M${x - 26} ${SURF + 72} c -22 6 -36 -8 -56 0`} style={{ animationDelay: `${0.6 + k * 0.2}s` }} />
            </g>
          ))}
          <text x="300" y="380" textAnchor="middle" className="bl__lbl">preparat budzi komórki skóry</text>
        </g>
      )}
      {i === 2 && (
        /* po serii: gęsta sieć nowego kolagenu na całej szerokości */
        <g className="st__in">
          {[176, 200, 224, 248, 272, 296].map((y, k) => (
            <path key={y} className="st__new st__new--full" d={`M0 ${y} C 120 ${y - 10}, 220 ${y + 10}, 320 ${y} S 520 ${y - 10}, 600 ${y}`} style={{ animationDelay: `${k * 0.1}s` }} />
          ))}
          <text x="300" y="380" textAnchor="middle" className="bl__lbl">gęstsza skóra na całej powierzchni</text>
        </g>
      )}
      <g className="ipl__lbls">
        <text x="300" y={SURF - 22} textAnchor="middle">zmarszczka</text>
        <text x="500" y="430" textAnchor="end">tkanka podskórna</text>
      </g>
    </g>
  );
}

export function StimLab({ title, lead, steps, note }: { title: [string, string]; lead: string; steps: LabStep[]; note?: string }) {
  return (
    <LabTabs title={title} lead={lead} steps={steps} note={note} art={(i) => (
      <svg className="lab__svg" viewBox="0 0 600 450" role="img" aria-label={steps[i].title}>
        {DEFS}
        <rect width="600" height="450" fill="url(#blBg)" />
        <g key={i}><Stim i={i} /></g>
      </svg>
    )} />
  );
}
