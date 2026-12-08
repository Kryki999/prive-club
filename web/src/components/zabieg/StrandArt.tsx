/* „Jak to działa” dla zabiegów fryzjerskich na włosach: pasmo albo przekrój włosa zamiast przekroju skóry.
   Pętla 8 s (czysty SVG + CSS), podpisy jak w CareArt (trzy dymki po kolei, w lewym górnym rogu):
   kera  — puszące się pasmo, prostownica przesuwa się po paśmie, za nią włosy proste i lśniące;
   true  — puszenie znika, ale włosy zostają miękko falowane (bez efektu „na blachę”), złota warstwa keratyny;
   rekon — przekrój włosa: ubytki w korze wypełniają cztery preparaty, łuski się domykają;
   spa   — skóra głowy: peeling zdejmuje łuski naskórka, para z klosza, krople maski na włosach;
   split — pasmo z rozdwojonymi końcami na długości, urządzenie Split-Ender ścina tylko je, długość zostaje. */
export type StrandVariant = "kera" | "true" | "rekon" | "spa" | "split";

const NOTES: Record<StrandVariant, [string, string, string]> = {
  kera: ["Puszące się, niesforne pasmo", "Preparat utrwalamy ciepłem prostownicy", "Gładkie, proste włosy na tygodnie"],
  true: ["Łuski uniesione, włos się puszy", "Keratyna wypełnia ubytki i wygładza", "Gładko, ale z naturalnym ruchem"],
  rekon: ["Ubytki we wnętrzu włosa", "Cztery preparaty odbudowują włos", "Mocny, elastyczny włos z połyskiem"],
  spa: ["Peeling oczyszcza skórę głowy", "Ciepła para, maska wnika we włosy", "Nawilżone włosy, spokojna skóra"],
  split: ["Rozdwojone końce odstają od pasma", "Urządzenie ścina tylko je", "Długość zostaje, pasmo gładkie"],
};

/* pasmo: 9 włosów w poprzek kadru; amp = falowanie, fly = odstające włoski */
const LOCK = Array.from({ length: 15 }, (_, k) => 132 + k * 8.5);
const HUE = ["#5c3722", "#6b432b", "#7a4c31", "#8a5a3a"];
/* falowanie w tej samej fazie (jak pasmo), z lekkim przesunięciem i różną amplitudą — nie „siatka” */
const wave = (y: number, amp: number, k: number) => {
  const a = amp * (0.7 + ((k * 37) % 10) / 22);
  let d = `M${-30 - ((k * 13) % 46)} ${y}`;
  for (let s = 0; s < 13; s++) d += ` q 25 ${s % 2 ? a : -a} 50 0`;
  return d;
};
const FLY = Array.from({ length: 18 }, (_, k) => ({ x: 14 + k * 31, up: k % 2 === 0, r: ((k * 29) % 19) - 9 }));
const HOLES: [number, number, number][] = [[250, 160, 12], [312, 176, 10], [276, 222, 14], [330, 236, 9], [228, 206, 9], [300, 270, 11], [250, 258, 8]];
const ACT = ["#e8c36a", "#e58fa4", "#7fb8d9", "#7fbf9a"];

export function StrandArt({ variant = "kera" }: { variant?: StrandVariant }) {
  const v = variant;
  const N = NOTES[v];
  const lock = v === "kera" || v === "true" || v === "split";
  return (
    <div className={`ipl sta sta--${v}`} aria-hidden="true">
      <div className="ipl__stage">
        <svg className="ipl__svg" viewBox="0 0 560 380">
          <defs>
            <linearGradient id="staShine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".8" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="staScalp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2cfbf" /><stop offset="1" stopColor="#e6b29f" /></linearGradient>
            <radialGradient id="staCortex"><stop offset="0" stopColor="#7a4c31" /><stop offset="1" stopColor="#5a3522" /></radialGradient>
            {/* odsłanianie za narzędziem: przed = to, czego narzędzie jeszcze nie minęło, po = to, co już minęło */}
            <clipPath id={`staBefore-${v}`}><rect className="sta__clipB" x="0" y="0" width="600" height="380" /></clipPath>
            <clipPath id={`staAfter-${v}`}><rect className="sta__clipA" x="-600" y="0" width="600" height="380" /></clipPath>
          </defs>

          {lock && (
            <>
              {/* przed zabiegiem: falujące, puszące się pasmo (split: proste, z rozdwojonymi końcami) */}
              <g clipPath={`url(#staBefore-${v})`}>
                {LOCK.map((y, k) => (
                  <path key={y} d={v === "split" ? `M-20 ${y} L 600 ${y}` : wave(y, v === "kera" ? 10 : 12, k)} className="sta__hair" stroke={HUE[k % 4]} />
                ))}
                {v !== "split" && FLY.map((f) => (
                  <path key={f.x} d={f.up ? `M${f.x} 134 q ${f.r} -30 ${f.r * 2.4} -58` : `M${f.x} 250 q ${f.r} 30 ${f.r * 2.4} 58`} className="sta__fly" />
                ))}
                {v === "split" && FLY.map((f) => (
                  <path key={f.x} d={f.up ? `M${f.x} ${134 + (f.x % 3) * 10} l 20 -24 m -20 24 l 28 -12` : `M${f.x} ${222 + (f.x % 3) * 10} l 20 24 m -20 -24 l 28 12`} className="sta__split" />
                ))}
              </g>
              {/* po zabiegu */}
              <g clipPath={`url(#staAfter-${v})`}>
                {LOCK.map((y, k) => (
                  <path key={y} d={v === "true" ? wave(y, 4, k) : `M-20 ${y} L 600 ${y}`} className={`sta__hair sta__hair--ok${v === "true" ? " sta__hair--coat" : ""}`} stroke={HUE[k % 4]} />
                ))}
                <rect className="sta__shine" x="-200" y="140" width="180" height="26" rx="13" fill="url(#staShine)" />
              </g>
              {/* split: ścięte końce spadają */}
              {v === "split" && [80, 200, 330, 450].map((x, k) => (
                <path key={x} className="sta__cut" style={{ animationDelay: `${1.6 + k * 0.6}s` }} d={`M${x} 262 l 14 14 m -14 -14 l 18 6`} />
              ))}
              {/* narzędzie: prostownica (kera), szczotka z keratyną (true), urządzenie Split-Ender (split) */}
              <g className="sta__tool">
                {v === "kera" && (
                  <g>
                    <rect x="-30" y="92" width="60" height="34" rx="9" fill="#2f2a2c" />
                    <rect x="-30" y="262" width="60" height="34" rx="9" fill="#2f2a2c" />
                    <rect x="-26" y="120" width="52" height="7" rx="3.5" fill="#e9a07d" />
                    <rect x="-26" y="261" width="52" height="7" rx="3.5" fill="#e9a07d" />
                    <rect x="-9" y="0" width="18" height="96" rx="9" fill="#2f2a2c" />
                    {[0, 1, 2].map((k) => <path key={k} className="sta__steam" style={{ animationDelay: `${k * 0.4}s` }} d={`M${42 + k * 14} 118 q 6 -10 0 -20 q -6 -10 0 -20`} />)}
                  </g>
                )}
                {v === "true" && (
                  <g>
                    <rect x="-38" y="98" width="76" height="20" rx="10" fill="#e7ebef" stroke="#aab3bb" strokeWidth="1.5" />
                    {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${-32 + k * 8} 118 v 16`} stroke="#aab3bb" strokeWidth="2" />)}
                    <rect x="-8" y="0" width="16" height="100" rx="8" fill="#c9ced4" />
                    {[-24, 0, 24].map((x) => <circle key={x} className="sta__drop" cx={x} cy="150" r="6" />)}
                  </g>
                )}
                {v === "split" && (
                  <g>
                    <rect x="-44" y="112" width="88" height="164" rx="30" fill="#e7ebef" stroke="#aab3bb" strokeWidth="1.5" opacity=".94" />
                    <rect x="-32" y="184" width="64" height="22" rx="11" fill="#cfd6dc" />
                    <rect x="-10" y="0" width="20" height="116" rx="10" fill="#c9ced4" />
                    <circle cx="0" cy="140" r="6" fill="#e48aa0" />
                  </g>
                )}
              </g>
            </>
          )}

          {v === "rekon" && (
            <g>
              {/* przekrój włosa: łuski (pierścień), kora, rdzeń */}
              <circle cx="280" cy="216" r="118" className="sta__cut-ring" />
              <circle cx="280" cy="216" r="104" fill="url(#staCortex)" />
              {[96, 80, 62, 44].map((r) => <circle key={r} cx="280" cy="216" r={r} fill="none" stroke="#3e2618" strokeOpacity=".25" strokeDasharray="4 7" />)}
              <circle cx="280" cy="216" r="18" fill="#3e2618" opacity=".55" />
              {HOLES.map(([x, y, r]) => <circle key={`${x}${y}`} className="sta__hole" cx={x} cy={y} r={r} />)}
              {/* cztery preparaty: odbudowa, wzmocnienie, połysk, nawilżenie */}
              {HOLES.map(([x, y], k) => (
                <circle key={k} className="sta__act" cx={x} cy={y} r="6" fill={ACT[k % 4]}
                  style={{ ["--dx" as string]: `${(k % 2 ? 1 : -1) * (150 + k * 12)}px`, ["--dy" as string]: `${-150 - (k % 3) * 20}px`, animationDelay: `${(k % 4) * 0.18}s` }} />
              ))}
              {Array.from({ length: 22 }, (_, k) => {
                const a = (k / 22) * Math.PI * 2;
                const x = 280 + Math.cos(a) * 118, y = 216 + Math.sin(a) * 118;
                return <path key={k} className="sta__scale" d={`M${x} ${y} l ${Math.cos(a + Math.PI / 2) * 20} ${Math.sin(a + Math.PI / 2) * 20}`} style={{ transformOrigin: `${x}px ${y}px` }} />;
              })}
              <g className="ipl__lbls"><text x="548" y="372" textAnchor="end">przekrój włosa</text></g>
            </g>
          )}

          {v === "spa" && (
            <g>
              {/* klosz z parą */}
              <path d="M40 0 L 520 0 L 520 30 Q 280 70 40 30 Z" fill="#e7ebef" stroke="#c7ced5" strokeWidth="1.5" />
              {[90, 170, 250, 330, 410, 490].map((x, k) => <path key={x} className="sta__steam sta__steam--big" style={{ animationDelay: `${k * 0.35}s` }} d={`M${x} 56 q 10 14 0 28 q -10 14 0 28`} />)}
              {/* skóra głowy i włosy */}
              <rect x="0" y="282" width="560" height="98" fill="url(#staScalp)" />
              {[40, 100, 160, 220, 280, 340, 400, 460, 520].map((x, k) => (
                <g key={x}>
                  <path d={`M${x} 300 C ${x - 6} 250, ${x + 14} 200, ${x + 4} 120`} className="sta__root" />
                  <ellipse cx={x} cy="318" rx="6" ry="12" fill="#c98f7c" />
                  {/* łuski naskórka znikają po peelingu */}
                  <ellipse className="sta__flake" cx={x + 26} cy="284" rx="12" ry="4" style={{ animationDelay: `${k * 0.08}s` }} />
                  {/* krople maski na włosach */}
                  <circle className="sta__mask" cx={x + 2} cy={170 + (k % 3) * 34} r="6" style={{ animationDelay: `${k * 0.1}s` }} />
                </g>
              ))}
              <g className="ipl__lbls"><text x="548" y="372" textAnchor="end">skóra głowy</text></g>
            </g>
          )}
        </svg>
        <span className="ipl__note sta__note--1">{N[0]}</span>
        <span className="ipl__note sta__note--2">{N[1]}</span>
        <span className="ipl__note sta__note--3">{N[2]}</span>
      </div>
    </div>
  );
}
