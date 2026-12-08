/* „Jak to działa” dla kosmetologii pielęgnacyjnej i zabiegów na skórę głowy: przekrój skóry, pętla 8 s (czysty SVG + CSS),
   te same podpisy co AcidArt/NeedleArt. Każdy wariant pokazuje narzędzie i to, co dzieje się w skórze:
   oxy   — strumień soli i tlenu, martwy naskórek znika, pory czyste;          kaw — łopatka ultradźwiękowa, fale i pęcherzyki;
   manual— palce, zaskórniki wychodzą z porów;                                 mikro — głowica diamentowa, ścieranie naskórka;
   kobido/massage — dłonie, krążenie przyspiesza, mięśnie się rozluźniają;      led — lampa, światło wnika na różną głębokość;
   geneo / trio — bąbelki tlenu na skórze, składniki wnikają;                  nmf — kropelki wody wnikają w naskórek;
   ross  — naczynka bledną, skóra się uspokaja;                                storz — fale akustyczne, nowy kolagen;
   lpg   — rolki unoszą fałd skóry;                                            neo — energia ogrzewa skórę właściwą, nowe włókna;
   scan  — analiza zdjęć skóry;  cyj — składniki przy cebulkach, włosy grubieją;  smp — punkty pigmentu między włosami. */
export type CareVariant = "oxy" | "kaw" | "manual" | "mikro" | "kobido" | "massage" | "led" | "geneo" | "trio" | "nmf" | "ross" | "storz" | "lpg" | "neo" | "scan" | "cyj" | "smp";

const NOTES: Record<CareVariant, [string, string, string]> = {
  oxy: ["Sól fizjologiczna i tlen pod ciśnieniem", "Martwy naskórek i brud z porów znikają", "Skóra czysta, dotleniona i świeża"],
  kaw: ["Ultradźwięki na zwilżonej skórze", "Mikropęcherzyki wypychają sebum z porów", "Gładka, oczyszczona skóra"],
  manual: ["Skóra zmiękczona przed oczyszczaniem", "Zaskórniki usunięte z porów", "Czyste pory, spokojna skóra"],
  mikro: ["Głowica diamentowa na skórze", "Ściera martwy naskórek", "Gładsza skóra, pobudzona do odnowy"],
  kobido: ["Szybkie, precyzyjne ruchy dłoni", "Krążenie przyspiesza, mięśnie się rozluźniają", "Skóra napięta i rozświetlona"],
  massage: ["Rytmiczny masaż dłońmi", "Lepsze krążenie i odpływ limfy", "Skóra wypoczęta, mniej obrzęków"],
  led: ["Światło o dobranej barwie", "Każdy kolor wnika na inną głębokość", "Skóra spokojniejsza i zregenerowana"],
  geneo: ["Głowica złuszcza naskórek", "Bąbelki tlenu dotleniają skórę", "Składniki wnikają głębiej"],
  trio: ["Delikatne złuszczenie", "Tlen i antyoksydanty na skórze", "Odżywiona, promienna cera"],
  nmf: ["Preparaty Dottore na skórze", "Woda zostaje w naskórku", "Nawilżona, gładka skóra"],
  ross: ["Kojące preparaty Dottore", "Zaczerwienienie się wycisza", "Spokojna skóra, mniej rumienia"],
  storz: ["Głowica z falą akustyczną", "Fala dociera w głąb skóry", "Nowy kolagen, jędrniejsza skóra"],
  lpg: ["Rolki ujmują fałd skóry", "Mechaniczny masaż pobudza skórę", "Więcej kolagenu, lepszy owal"],
  neo: ["Głowica przesuwa się po skórze", "Energia ogrzewa skórę właściwą", "Nowe włókna kolagenu"],
  scan: ["Zdjęcia skóry w różnym świetle", "Program zaznacza problemy skóry", "Plan pielęgnacji dobrany do Ciebie"],
  cyj: ["Składniki podane w skórę głowy", "Docierają do cebulek włosów", "Włosy rosną mocniejsze"],
  smp: ["Drobne punkty pigmentu", "Tuż pod powierzchnią skóry", "Fryzura wygląda na gęstszą"],
};

const FIBERS = [178, 204, 230, 256];
const PORES = [96, 236, 376, 506];
const DROPS = Array.from({ length: 12 }, (_, k) => 60 + k * 40);
const BUBBLES = Array.from({ length: 14 }, (_, k) => 40 + k * 36);
const SPOTS = [[120, 120], [205, 124], [300, 118], [390, 123], [470, 119]];
const VESSELS = [150, 290, 430];
const HAIRS = [70, 170, 270, 370, 470];

function Skin({ v }: { v: CareVariant }) {
  const scalp = v === "cyj" || v === "smp";
  return (
    <>
      <rect x="0" y="110" width="560" height="270" fill="url(#caFat)" />
      {[60, 170, 280, 390, 500].map((x) => <ellipse key={x} cx={x} cy="330" rx="52" ry="48" fill="#fbf0da" stroke="#ebcf9f" strokeWidth="1.5" />)}
      <rect x="0" y="110" width="560" height="160" fill="url(#caDerm)" />
      {!scalp && FIBERS.map((y) => <path key={y} className="ac__fib" d={`M-10 ${y} C 60 ${y - 8}, 120 ${y + 8}, 190 ${y} S 330 ${y - 8}, 400 ${y} S 520 ${y + 8}, 570 ${y}`} />)}
      <rect x="0" y="110" width="560" height="20" fill="#f7e0d4" />
    </>
  );
}

export function CareArt({ variant = "oxy" }: { variant?: CareVariant }) {
  const v = variant;
  const N = NOTES[v];
  const newFib = ["mikro", "kobido", "storz", "lpg", "neo", "led", "geneo"].includes(v);
  const oldLayer = ["oxy", "mikro", "geneo", "trio", "kaw"].includes(v);
  const pores = ["oxy", "kaw", "manual"].includes(v);
  const flow = ["kobido", "massage", "ross", "lpg"].includes(v);
  return (
    <div className={`ipl ac ca ca--${v}`} aria-hidden="true">
      <div className="ipl__stage">
        <svg className="ipl__svg" viewBox="0 0 560 380">
          <defs>
            <linearGradient id="caDerm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2cfbf" /><stop offset="1" stopColor="#eab9a6" /></linearGradient>
            <linearGradient id="caFat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7e8cc" /><stop offset="1" stopColor="#f0d9b0" /></linearGradient>
            <radialGradient id="caHeat"><stop offset="0" stopColor="#ff9a6b" stopOpacity=".75" /><stop offset="1" stopColor="#ff9a6b" stopOpacity="0" /></radialGradient>
            <linearGradient id="caBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="currentColor" stopOpacity=".55" /><stop offset="1" stopColor="currentColor" stopOpacity="0" /></linearGradient>
            <clipPath id="caSkin"><rect x="0" y="96" width="560" height="284" /></clipPath>
          </defs>

          <g className={v === "lpg" ? "ca__fold" : undefined}>
          <g clipPath="url(#caSkin)">
            <Skin v={v} />

            {newFib && FIBERS.map((y) => <path key={`n${y}`} className="nda__new" d={`M-10 ${y + 10} C 70 ${y + 4}, 140 ${y + 16}, 220 ${y + 10} S 380 ${y + 4}, 460 ${y + 10} S 540 ${y + 16}, 570 ${y + 10}`} />)}

            {/* naczynka: krążenie (kropelki płyną) albo rumień, który blednie */}
            {flow && (
              <g>
                <path className="ca__vessel" d="M-10 196 C 80 182, 160 214, 280 198 S 470 182, 570 200" />
                {Array.from({ length: 8 }, (_, k) => <circle key={k} className="ca__cell" r="4"><animateMotion dur="8s" repeatCount="indefinite" begin={`${-k}s`} path="M-10 196 C 80 182, 160 214, 280 198 S 470 182, 570 200" /></circle>)}
              </g>
            )}
            {v === "ross" && VESSELS.map((x) => <ellipse key={x} className="ca__red" cx={x} cy="138" rx="58" ry="16" fill="#e0606e" />)}

            {/* pory z zaskórnikami / sebum */}
            {pores && PORES.map((x) => (
              <g key={x}>
                <path d={`M${x - 10} 110 C ${x - 6} 140, ${x - 3} 160, ${x} 170 C ${x + 3} 160, ${x + 6} 140, ${x + 10} 110`} fill="#efc7b6" stroke="#d9a48e" strokeWidth="1.5" />
                <ellipse className="ca__plug" cx={x} cy="124" rx="6" ry="11" fill={v === "manual" ? "#6b5446" : "#e9d38b"} />
              </g>
            ))}

            {/* martwy naskórek: znika pod głowicą */}
            {oldLayer && (
              <g className="ca__old">
                <rect x="0" y="108" width="560" height="6" fill="#e9cdbf" />
                {SPOTS.map(([x, y]) => <ellipse key={x} cx={x} cy={y - 8} rx="14" ry="3" fill="#d8b4a2" />)}
              </g>
            )}

            {/* włosy i cebulki (skóra głowy) */}
            {(v === "cyj" || v === "smp") && HAIRS.map((x, k) => (
              <g key={x}>
                <path d={`M${x} 250 C ${x - 4} 200, ${x + 4} 150, ${x} 110`} fill="none" stroke="#e2b4a0" strokeWidth="16" strokeLinecap="round" />
                <ellipse cx={x} cy="254" rx="11" ry="14" fill="#c98f74" />
                <path className={v === "cyj" ? "ca__hair" : undefined} d={`M${x} 250 C ${x - 4} 180, ${x + 6} 110, ${x + (k % 2 ? 26 : -22)} 30`} fill="none" stroke="#3d2b22" strokeWidth={v === "cyj" ? 3 : 4} strokeLinecap="round" />
              </g>
            ))}
            {v === "smp" && Array.from({ length: 22 }, (_, k) => 24 + k * 24).filter((x) => !HAIRS.some((h) => Math.abs(h - x) < 12)).map((x, k) => (
              <circle key={x} className="ca__pig" cx={x} cy={122 + (k % 3) * 3} r="3.2" fill="#3b302b" style={{ animationDelay: `${(x / 560) * 2.4}s` }} />
            ))}

            {/* składniki / woda / tlen wnikają w skórę */}
            {["nmf", "geneo", "trio", "cyj", "oxy"].includes(v) && DROPS.map((x, k) => (
              <circle key={x} className="ac__drop" cx={v === "cyj" ? HAIRS[k % 5] + (k % 2 ? 16 : -16) : x} cy="106" r={k % 3 ? 3.5 : 4.5}
                fill={v === "nmf" || v === "oxy" ? "#8cc7e8" : v === "cyj" ? "#7fc4b8" : "#f0b35a"}
                style={{ ["--d" as string]: `${v === "cyj" ? 136 : v === "nmf" ? (k % 2 ? 14 : 22) : k % 2 ? 46 : 26}px`, animationDelay: `${(k % 4) * 0.18}s` }} />
            ))}
            {["geneo", "trio", "oxy", "kaw"].includes(v) && BUBBLES.map((x, k) => (
              <circle key={x} className="ca__bub" cx={x} cy={v === "kaw" ? 118 : 104} r={k % 3 ? 4 : 6} fill="none" stroke={v === "kaw" ? "#9fd0ea" : "#bfe3f3"} strokeWidth="2"
                style={{ animationDelay: `${(k % 5) * 0.22}s` }} />
            ))}

            {/* fale (kawitacja, Storz), ciepło (NeoLift), światło (LED) */}
            {(v === "kaw" || v === "storz") && [0, 1, 2].map((k) => (
              <path key={k} className="ca__wave" d="M200 112 q 80 60 160 0" fill="none" stroke="#7fb8d9" strokeWidth="3" style={{ animationDelay: `${k * 0.6}s`, ["--wd" as string]: v === "storz" ? "130px" : "24px" }} />
            ))}
            {v === "neo" && [140, 280, 420].map((x, k) => <ellipse key={x} className="ca__heat" cx={x} cy="200" rx="80" ry="40" fill="url(#caHeat)" style={{ animationDelay: `${k * 0.5}s` }} />)}
            {v === "led" && ["#e2475a", "#4f8de0", "#5fbf7f"].map((c, k) => (
              <g key={c} className={`ca__beam ca__beam--${k}`} style={{ color: c }}>
                {[60, 160, 260, 360, 460].map((x) => <rect key={x} x={x} y="110" width="40" height={[150, 40, 70][k]} fill="url(#caBeam)" />)}
              </g>
            ))}
            {v === "scan" && SPOTS.map(([x, y], k) => (
              <g key={x} className="ca__mark" style={{ animationDelay: `${0.6 + k * 0.35}s` }}>
                <ellipse cx={x} cy={y} rx="16" ry="5" fill="#c9926f" opacity=".7" />
                <rect x={x - 22} y={y - 14} width="44" height="26" rx="6" fill="none" stroke="#e48aa0" strokeWidth="2" />
              </g>
            ))}
            <rect x="0" y="110" width="560" height="3" fill="#e5b39d" />
          </g>
          </g>

          {/* narzędzia */}
          {v === "oxy" && (
            <g className="ca__tool">
              <path d="M150 10 L 132 78" stroke="#b9c3cc" strokeWidth="12" strokeLinecap="round" />
              <path d="M128 82 l -10 18 M134 84 l 0 18 M140 82 l 10 18" stroke="#8cc7e8" strokeWidth="2.5" strokeLinecap="round" className="ca__mist" />
            </g>
          )}
          {v === "kaw" && <g className="ca__tool"><path d="M170 10 L 140 80" stroke="#b9c3cc" strokeWidth="10" strokeLinecap="round" /><path d="M110 98 L 176 86" stroke="#9aa6b1" strokeWidth="6" strokeLinecap="round" /></g>}
          {(v === "mikro" || v === "geneo" || v === "storz" || v === "neo") && (
            <g className="ca__tool">
              <path d="M150 0 L 150 70" stroke={v === "storz" ? "#4a5560" : "#c9ced4"} strokeWidth="18" strokeLinecap="round" />
              <rect x="128" y="70" width="44" height="26" rx="10" fill={v === "geneo" ? "#f2b4c4" : v === "neo" ? "#d9c3ef" : "#dfe3e7"} stroke="#aab3bb" strokeWidth="1.5" />
              {v === "mikro" && [136, 144, 152, 160].map((x) => <circle key={x} cx={x} cy="96" r="2" fill="#8c96a0" />)}
            </g>
          )}
          {v === "lpg" && (
            <g className="ca__tool">
              <rect x="110" y="20" width="80" height="52" rx="14" fill="#e7ebef" stroke="#aab3bb" strokeWidth="1.5" />
              <circle className="ca__roll" cx="128" cy="86" r="14" fill="#cfd6dc" stroke="#9aa6b1" strokeWidth="2" strokeDasharray="6 5" />
              <circle className="ca__roll" cx="172" cy="86" r="14" fill="#cfd6dc" stroke="#9aa6b1" strokeWidth="2" strokeDasharray="6 5" />
            </g>
          )}
          {(v === "manual" || v === "kobido" || v === "massage" || v === "nmf" || v === "ross" || v === "trio") && (
            <g className={v === "manual" ? "ca__press" : "ac__hand"}>
              <ellipse cx="0" cy="0" rx="46" ry="16" fill="#f3f4f6" stroke="#cfd5da" strokeWidth="1.5" transform="translate(160 86)" />
              <path d="M130 80 q 30 -12 60 0" fill="none" stroke="#cfd5da" strokeWidth="1.5" />
            </g>
          )}
          {v === "led" && (
            <g>
              <path d="M20 40 Q 280 -10 540 40 L 540 64 Q 280 18 20 64 Z" fill="#eef1f4" stroke="#c7ced5" strokeWidth="1.5" />
              {["#e2475a", "#4f8de0", "#5fbf7f"].map((c, k) => <path key={c} className={`ca__lamp ca__beam--${k}`} d="M40 60 Q 280 18 520 60" stroke={c} strokeWidth="6" fill="none" strokeLinecap="round" />)}
            </g>
          )}
          {v === "scan" && <rect className="ca__scan" x="0" y="96" width="6" height="60" rx="3" fill="#e48aa0" />}
          {v === "cyj" && (
            <g className="ca__tool">
              <path d="M150 0 L 150 60" stroke="#c9ced4" strokeWidth="14" strokeLinecap="round" />
              <path d="M150 60 L 150 112" stroke="#8c96a0" strokeWidth="2" />
            </g>
          )}
          {v === "smp" && (
            <g className="ca__tool">
              <path d="M150 0 L 150 70" stroke="#4a3f3a" strokeWidth="12" strokeLinecap="round" />
              <path d="M150 70 L 150 116" stroke="#8c96a0" strokeWidth="2" />
            </g>
          )}

          <g className="ipl__lbls">
            <text x="548" y="126" textAnchor="end">{v === "cyj" || v === "smp" ? "skóra głowy" : "naskórek"}</text>
            <text x="548" y="262" textAnchor="end">{v === "cyj" ? "cebulki włosów" : "skóra właściwa"}</text>
            <text x="548" y="372" textAnchor="end">tkanka podskórna</text>
          </g>
        </svg>
        <span className="ipl__note nda__note--1">{N[0]}</span>
        <span className="ipl__note nda__note--2">{N[1]}</span>
        <span className="ipl__note nda__note--3">{N[2]}</span>
      </div>
    </div>
  );
}
