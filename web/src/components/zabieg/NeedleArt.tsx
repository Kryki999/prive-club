/* „Jak to działa” dla zabiegów igłowych w kosmetologii estetycznej: przekrój skóry twarzy.
   Pętla 8 s (czysty SVG + CSS), te same podpisy w scenie co IplArt/BodyArt.
   meso — igła zostawia rząd mikrodepozytów preparatu w skórze właściwej, kwas hialuronowy wiąże wodę;
   eyes — cienka skóra pod okiem przepuszcza cień naczyń, preparat ją nawilża i pogrubia, cień blednie;
   pen  — Dermapen stempluje mikrokanaliki, serum wnika w głąb, skóra buduje nowy kolagen;
   prp  — złote depozyty osocza/fibryny, czynniki wzrostu iskrzą, skóra buduje nowy kolagen;
   stim — fioletowy stymulator rozpływa się szeroko w skórze, pobudza nowe włókna;
   coll — kolagen wzmacnia rusztowanie skóry (siatka włókien);
   rf   — mikroigły z ciepłem RF na końcach, skóra się napina;
   scar — igły pracują tylko w bliźnie, sztywne pasma zastępuje nowy kolagen;
   lipo — preparat w tkance tłuszczowej, komórki tłuszczowe maleją;
   co2  — CO₂ pod skórą: pęcherzyki gazu, naczynia się rozszerzają. */
export type NeedleVariant = "meso" | "eyes" | "pen" | "prp" | "stim" | "coll" | "rf" | "scar" | "lipo" | "co2";

const NOTES: Record<NeedleVariant, [string, string, string]> = {
  meso: ["Mikrodawki preparatu w skórze", "Kwas hialuronowy wiąże wodę", "Skóra nawilżona i odżywiona"],
  eyes: ["Cienka skóra przepuszcza cień", "Preparat nawilża i pogrubia skórę", "Cienie jaśniejsze, zmarszczki płytsze"],
  pen: ["Igły tworzą mikrokanaliki", "Serum wnika w głąb skóry", "Skóra buduje nowy kolagen"],
  prp: ["Osocze trafia w skórę", "Płytki uwalniają czynniki wzrostu", "Skóra się regeneruje"],
  stim: ["Preparat rozchodzi się w skórze", "Pobudza komórki do pracy", "Skóra gęstnieje i napina się"],
  coll: ["Kolagen trafia w skórę", "Wzmacnia jej rusztowanie", "Zmarszczki stają się płytsze"],
  rf: ["Mikroigły wchodzą w skórę", "Ciepło RF na końcach igieł", "Skóra się napina i gęstnieje"],
  scar: ["Igły pracują tylko w bliźnie", "Sztywne pasma się rozluźniają", "Bliznę wypełnia nowy kolagen"],
  lipo: ["Preparat trafia w tłuszcz", "Rozpuszcza komórki tłuszczowe", "Organizm usuwa tłuszcz"],
  co2: ["CO₂ trafia pod skórę", "Naczynia się rozszerzają", "Skóra lepiej ukrwiona i dotleniona"],
};
const PEN: NeedleVariant[] = ["pen", "rf", "scar"];
const SCAR_X: [number, number] = [220, 350];
const DEPOT_FILL: Partial<Record<NeedleVariant, string>> = { prp: "url(#ndaDepotG)", stim: "url(#ndaDepotL)", coll: "url(#ndaDepotC)" };
const LATTICE = Array.from({ length: 11 }, (_, k) => -40 + k * 60);
const DEPOTS = [180, 230, 280, 330, 380];
const CHANNELS = Array.from({ length: 14 }, (_, k) => 150 + k * 20);
const FIBERS = [158, 186, 214, 242];

export function NeedleArt({ variant = "meso" }: { variant?: NeedleVariant }) {
  const N = NOTES[variant];
  const eyes = variant === "eyes";
  const pen = PEN.includes(variant);
  const dermBottom = eyes ? 196 : 270;
  const depotY = eyes ? 158 : variant === "lipo" ? 326 : 178;
  const top = variant === "lipo" ? 4 : depotY - 168;
  const channels = variant === "scar" ? CHANNELS.filter((x) => x >= SCAR_X[0] && x <= SCAR_X[1]) : CHANNELS;
  return (
    <div className={`ipl nda nda--${variant}`} aria-hidden="true">
      <div className="ipl__stage">
        <svg className="ipl__svg" viewBox="0 0 560 380">
          <defs>
            <linearGradient id="ndaDerm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2cfbf" /><stop offset="1" stopColor="#eab9a6" /></linearGradient>
            <linearGradient id="ndaFat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7e8cc" /><stop offset="1" stopColor="#f0d9b0" /></linearGradient>
            <linearGradient id="ndaMetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c9d6dd" /><stop offset=".5" stopColor="#f1f5f7" /><stop offset="1" stopColor="#b9c8d0" /></linearGradient>
            <radialGradient id="ndaDepot"><stop offset="0" stopColor="#f2fbff" /><stop offset=".55" stopColor="#9fd3ee" stopOpacity=".95" /><stop offset="1" stopColor="#9fd3ee" stopOpacity="0" /></radialGradient>
            <radialGradient id="ndaDepotG"><stop offset="0" stopColor="#fff6d8" /><stop offset=".55" stopColor="#f3c766" stopOpacity=".95" /><stop offset="1" stopColor="#f3c766" stopOpacity="0" /></radialGradient>
            <radialGradient id="ndaDepotL"><stop offset="0" stopColor="#f6f0fb" /><stop offset=".55" stopColor="#c6a9e0" stopOpacity=".9" /><stop offset="1" stopColor="#c6a9e0" stopOpacity="0" /></radialGradient>
            <radialGradient id="ndaDepotC"><stop offset="0" stopColor="#fffaf2" /><stop offset=".55" stopColor="#f1dcc0" stopOpacity=".95" /><stop offset="1" stopColor="#f1dcc0" stopOpacity="0" /></radialGradient>
            <radialGradient id="ndaHeat"><stop offset="0" stopColor="#fff1c9" /><stop offset=".45" stopColor="#ff9a4d" stopOpacity=".85" /><stop offset="1" stopColor="#ff7a3d" stopOpacity="0" /></radialGradient>
            <radialGradient id="ndaShade" cx=".5" cy="0" r="1"><stop offset="0" stopColor="#6f4a63" stopOpacity=".55" /><stop offset="1" stopColor="#6f4a63" stopOpacity="0" /></radialGradient>
            <clipPath id="ndaSkin"><rect x="0" y="110" width="560" height="270" /></clipPath>
          </defs>

          <g clipPath="url(#ndaSkin)">
            <rect x="0" y="110" width="560" height="270" fill="url(#ndaFat)" />
            {!eyes && [60, 170, 280, 390, 500].map((x) => <ellipse key={x} className={variant === "lipo" && x > 100 && x < 460 ? "nda__fat" : undefined} cx={x} cy="330" rx="52" ry="48" fill="#fbf0da" stroke="#ebcf9f" strokeWidth="1.5" />)}
            {eyes && (
              <>
                {/* mięsień okrężny oka i naczynie, które prześwituje przez cienką skórę */}
                <rect x="0" y="196" width="560" height="46" fill="#d9a9b9" />
                {[0, 1, 2, 3, 4, 5, 6].map((k) => <path key={k} d={`M${k * 84 - 10} 206 q 42 10 84 0`} fill="none" stroke="#c98ea4" strokeWidth="2" />)}
                <path d="M-10 262 C 120 250, 220 274, 330 260 S 500 252, 570 266" fill="none" stroke="#7f8fc6" strokeWidth="12" strokeLinecap="round" opacity=".75" />
              </>
            )}
            <g className="nda__derm">
              <rect x="0" y="110" width="560" height={dermBottom - 110} fill="url(#ndaDerm)" />
              {variant === "scar" && (
                <g>
                  {/* blizna: jaśniejsze pole ze sztywnymi, równoległymi pasmami kolagenu */}
                  <rect x={SCAR_X[0] - 14} y="112" width={SCAR_X[1] - SCAR_X[0] + 28} height="150" fill="#f6e3da" />
                  {[140, 156, 172, 188, 204, 220, 236].map((y) => <path key={y} className="nda__stiff" d={`M${SCAR_X[0] - 10} ${y} H ${SCAR_X[1] + 10}`} />)}
                </g>
              )}
              {variant === "co2" && [196, 236].map((y, k) => (
                <path key={y} className="nda__ves" d={`M-10 ${y} C 100 ${y - 14}, 200 ${y + 12}, 300 ${y} S 480 ${y - 12}, 570 ${y + 4}`} style={{ animationDelay: `${k * 0.1}s` }} />
              ))}
              {/* włókna kolagenu w skórze właściwej */}
              {(eyes ? [150, 176] : FIBERS).map((y, k) => (
                <path key={y} className="nda__fib" d={`M-10 ${y} C 60 ${y - 8}, 120 ${y + 8}, 190 ${y} S 330 ${y - 8}, 400 ${y} S 520 ${y + 8}, 570 ${y}`} style={{ animationDelay: `${k * 0.08}s` }} />
              ))}
              {variant === "coll" && LATTICE.map((x) => (
                <g key={`l${x}`} className="nda__lat">
                  <path d={`M${x} 140 L ${x + 60} 250`} />
                  <path d={`M${x + 60} 140 L ${x} 250`} />
                </g>
              ))}
              {variant !== "meso" && variant !== "lipo" && (eyes ? [150, 176] : FIBERS).map((y) => (
                <path key={`n${y}`} className="nda__new" style={variant === "scar" ? { clipPath: `inset(0 ${560 - SCAR_X[1] - 14}px 0 ${SCAR_X[0] - 4}px)` } : undefined} d={`M-10 ${y + 10} C 70 ${y + 4}, 140 ${y + 16}, 220 ${y + 10} S 380 ${y + 4}, 460 ${y + 10} S 540 ${y + 16}, 570 ${y + 10}`} />
              ))}
              {(variant === "meso" || eyes) && <rect className="nda__water" x="0" y="128" width="560" height={dermBottom - 128} fill="#fff4ef" />}
            </g>
            {/* naskórek */}
            <rect x="0" y="110" width="560" height="18" fill="#f6dccf" />
            <rect x="0" y="110" width="560" height="3" fill="#e5b39d" />
            {eyes && <rect className="nda__shade" x="0" y="110" width="560" height="86" fill="url(#ndaShade)" />}

            {/* mezoterapia: rząd mikrodepozytów preparatu */}
            {!pen && variant !== "co2" && DEPOTS.map((x, k) => (
              <ellipse key={x} className="nda__dep" cx={x} cy={depotY} rx={variant === "stim" ? 26 : 19} ry={variant === "stim" ? 9 : 11} fill={DEPOT_FILL[variant] ?? "url(#ndaDepot)"} style={{ animation: `ndaDep${k} 8s ease-out infinite` }} />
            ))}
            {/* osocze: czynniki wzrostu iskrzą nad depozytami */}
            {variant === "prp" && DEPOTS.map((x, k) => (
              <g key={`s${x}`} className="nda__spk" style={{ animationDelay: `${k * 0.12}s` }}>
                {[[-16, -14], [14, -20], [2, 12]].map(([dx, dy]) => (
                  <path key={dx} d={`M${x + dx} ${depotY + dy - 5} l1.6 3.4 3.4 1.6 -3.4 1.6 -1.6 3.4 -1.6 -3.4 -3.4 -1.6 3.4 -1.6 z`} fill="#e8a93a" />
                ))}
              </g>
            ))}

            {/* Dermapen: mikrokanaliki i serum wnikające w głąb */}
            {/* CO₂: pęcherzyki gazu rozchodzą się pod skórą */}
            {variant === "co2" && [190, 230, 270, 310, 350, 250, 300].map((x, k) => (
              <circle key={k} className="nda__bub" cx={x} cy={k > 4 ? 212 : 186} r={k % 2 ? 7 : 10} style={{ animationDelay: `${0.9 + k * 0.12}s` }} />
            ))}
            {pen && (
              <>
                {variant === "pen" && <rect className="nda__serum" x="0" y="104" width="560" height="9" rx="4" fill="#f3c766" />}
                {channels.map((x, k) => {
                  const i = Math.floor((variant === "scar" ? k + 3 : k) / 2);
                  return (
                    <g key={x}>
                      <path className="nda__ch" d={`M${x} 112 V 196`} style={{ animation: `ndaCh${Math.min(i, 5)} 8s linear infinite` }} />
                      {variant === "pen" && <circle className="nda__drop" cx={x} cy="118" r="4" fill="#f0bd4f" />}
                      {variant === "rf" && <ellipse className="nda__heat" cx={x} cy="198" rx="11" ry="15" fill="url(#ndaHeat)" style={{ animation: `ndaCh${Math.min(i, 5)} 8s linear infinite` }} />}
                    </g>
                  );
                })}
              </>
            )}
          </g>

          {!pen && (
            <g className="nda__syr">
              {/* przy lipolizie igła jest dłuższa i sięga tkanki tłuszczowej, korpus strzykawki zostaje nad skórą */}
              <path d={`M280 ${depotY} L 280 ${top + 76}`} stroke="#9aa9b2" strokeWidth="2.4" strokeLinecap="round" />
              <rect x="268" y={top} width="24" height="78" rx="5" fill="url(#ndaMetal)" stroke="#a9b8c1" strokeWidth="1.2" />
              <rect x="271" y={top + 48} width="18" height="26" rx="3" fill="#cfe8f4" opacity=".9" />
              <rect x="262" y={top + 72} width="36" height="7" rx="3" fill="#7fbf9a" />
            </g>
          )}
          {pen && (
            <g className="nda__pen">
              <rect x="252" y="-40" width="56" height="112" rx="20" fill="url(#ndaMetal)" stroke="#a9b8c1" strokeWidth="1.2" />
              <rect x="258" y="70" width="44" height="22" rx="6" fill={variant === "rf" ? "#9fd0f0" : "#bfe1f2"} stroke="#7fb8c9" strokeWidth="1.2" />
              {[262, 270, 278, 286, 294].map((x) => <path key={x} d={`M${x} 92 v 14`} stroke="#8a98a1" strokeWidth="1.6" />)}
            </g>
          )}

          <g className="ipl__lbls">
            <text x="548" y="124" textAnchor="end">naskórek</text>
            <text x="548" y={eyes ? 190 : 262} textAnchor="end">skóra właściwa</text>
            <text x="548" y="372" textAnchor="end">{eyes ? "naczynia pod skórą" : "tkanka podskórna"}</text>
          </g>
        </svg>
        <span className="ipl__note nda__note--1">{N[0]}</span>
        <span className="ipl__note nda__note--2">{N[1]}</span>
        <span className="ipl__note nda__note--3">{N[2]}</span>
      </div>
    </div>
  );
}
