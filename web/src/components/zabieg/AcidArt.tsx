/* „Jak to działa” dla peelingów chemicznych: przekrój skóry, pętla 8 s (czysty SVG + CSS), podpisy jak w NeedleArt.
   bio  — BioRePeel: dwufazowy preparat, kwas złuszcza od góry, biostymulatory schodzą głębiej, bez widocznego łuszczenia;
   prx  — PRX-T33: preparat wmasowany w skórę, przenika do skóry właściwej bez naruszania powierzchni, nowy kolagen;
   pq   — PQAge: delikatne złuszczenie + biostymulacja, koloryt się wyrównuje;
   jess — Jessner: warstwy roztworu, „szron” na naskórku, łuszczenie w kolejnych dniach, odsłania się nowa skóra. */
export type AcidVariant = "bio" | "prx" | "pq" | "jess" | "mango" | "mlift" | "pump" | "azel" | "hibi" | "retin" | "pca" | "feru";
/* warianty DermaQuest / PCA / Ferulic: kolor preparatu, głębokość cząsteczek, łuszczenie, nowe włókna, czerwone (zapalne) plamki */

const NOTES: Record<AcidVariant, [string, string, string]> = {
  bio: ["Dwufazowy preparat na skórze", "Kwas złuszcza, aktywne składniki schodzą głębiej", "Gładka, rozświetlona skóra bez łuszczenia"],
  prx: ["Preparat wmasowany w skórę", "Przenika do skóry właściwej, naskórek zostaje", "Skóra napięta, nowy kolagen"],
  pq: ["Delikatne złuszczenie naskórka", "Biostymulacja głębszych warstw", "Wyrównany koloryt i jędrność"],
  jess: ["Kolejne warstwy roztworu", "Naskórek się złuszcza", "Odsłania się nowa, gładka skóra"],
  mango: ["Kwasy owocowe i mango na skórze", "Delikatnie złuszczają naskórek", "Rozświetlona, wyrównana cera"],
  mlift: ["Mango i witamina C", "Pobudzają skórę do budowy kolagenu", "Skóra jędrna i promienna"],
  pump: ["Enzymy z dyni", "Rozpuszczają martwy naskórek", "Odżywiona, gładka skóra"],
  azel: ["Kwas azelainowy na skórze", "Wycisza zapalenie i bakterie", "Spokojniejsza, czystsza cera"],
  hibi: ["Duże cząsteczki kwasu migdałowego", "Wnikają powoli i łagodnie", "Gładsza skóra bez podrażnień"],
  retin: ["Retinol i komórki macierzyste", "Przyspieszają odnowę skóry", "Złuszczenie i jędrniejsza skóra"],
  pca: ["Warstwy dobrane do skóry", "Kwasy pracują na Twój problem", "Czystsza, wyrównana skóra"],
  feru: ["Kwas ferulowy na skórze", "Neutralizuje wolne rodniki", "Rozświetlona, chroniona skóra"],
};
const GEL: Record<AcidVariant, string> = { bio: "#f2a7b7", prx: "#e9e2f5", pq: "#f6d48a", jess: "#f3c09a", mango: "#f7b552", mlift: "#f4c26b", pump: "#ee9a4a", azel: "#7d8f99", hibi: "#e889a7", retin: "#f1dd8a", pca: "#f6b49a", feru: "#e7a24f" };
const DROP: Partial<Record<AcidVariant, string>> = { prx: "#a98bd0", pq: "#e0a93a", mango: "#e8962c", mlift: "#e8962c", pump: "#d9782d", azel: "#5f7b8a", hibi: "#d9608a", retin: "#d3b23a", feru: "#d38a2c" };
const FLAKE: AcidVariant[] = ["jess", "retin"];
const NO_FIBERS: AcidVariant[] = ["jess", "pump", "azel", "feru"];
/* głębokość cząsteczek (px w dół od powierzchni) */
const DEPTH: Record<AcidVariant, [number, number]> = { bio: [28, 70], prx: [70, 120], pq: [22, 64], jess: [18, 26], mango: [14, 26], mlift: [26, 74], pump: [8, 16], azel: [18, 40], hibi: [10, 22], retin: [30, 80], pca: [20, 48], feru: [14, 30] };
const DROPS = Array.from({ length: 12 }, (_, k) => 70 + k * 38);
const SPOTS = [[120, 120], [205, 124], [300, 118], [390, 123], [470, 119]];
const FIBERS = [178, 204, 230, 256];
const FLAKES = Array.from({ length: 9 }, (_, k) => 30 + k * 58);

export function AcidArt({ variant = "bio" }: { variant?: AcidVariant }) {
  const N = NOTES[variant];
  const [d1, d2] = DEPTH[variant];
  const jess = FLAKE.includes(variant);
  const azel = variant === "azel";
  return (
    <div className={`ipl ac ac--${variant}`} aria-hidden="true">
      <div className="ipl__stage">
        <svg className="ipl__svg" viewBox="0 0 560 380">
          <defs>
            <linearGradient id="acDerm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2cfbf" /><stop offset="1" stopColor="#eab9a6" /></linearGradient>
            <linearGradient id="acFat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7e8cc" /><stop offset="1" stopColor="#f0d9b0" /></linearGradient>
            <clipPath id="acSkin"><rect x="0" y="96" width="560" height="284" /></clipPath>
          </defs>
          <g clipPath="url(#acSkin)">
            <rect x="0" y="110" width="560" height="270" fill="url(#acFat)" />
            {[60, 170, 280, 390, 500].map((x) => <ellipse key={x} cx={x} cy="330" rx="52" ry="48" fill="#fbf0da" stroke="#ebcf9f" strokeWidth="1.5" />)}
            <rect x="0" y="110" width="560" height="160" fill="url(#acDerm)" />
            {FIBERS.map((y) => <path key={y} className="ac__fib" d={`M-10 ${y} C 60 ${y - 8}, 120 ${y + 8}, 190 ${y} S 330 ${y - 8}, 400 ${y} S 520 ${y + 8}, 570 ${y}`} />)}
            {!NO_FIBERS.includes(variant) && FIBERS.map((y) => <path key={`n${y}`} className="nda__new" d={`M-10 ${y + 10} C 70 ${y + 4}, 140 ${y + 16}, 220 ${y + 10} S 380 ${y + 4}, 460 ${y + 10} S 540 ${y + 16}, 570 ${y + 10}`} />)}

            {/* naskórek: nowa warstwa pod spodem, stara na wierzchu (przy Jessnerze się złuszcza) */}
            <rect x="0" y="110" width="560" height="20" fill="#f7e0d4" />
            <g className="ac__old">
              <rect x="0" y="110" width="560" height="20" fill="#f1d3c3" />
              {SPOTS.map(([x, y]) => <ellipse key={x} className="ac__spot" cx={x} cy={y} rx={azel ? 11 : 16} ry={azel ? 7 : 5} fill={azel ? "#d8606f" : "#c9926f"} />)}
              {variant === "jess" && <rect className="ac__frost" x="0" y="110" width="560" height="20" fill="#fbf7f3" />}
            </g>
            {jess && FLAKES.map((x, k) => (
              <path key={x} className="ac__flake" d={`M${x} 110 l 46 -2 l -4 14 l -40 4 z`} fill="#f3dccf" stroke="#e2bfae" strokeWidth="1" style={{ animationDelay: `${(k % 3) * 0.12}s` }} />
            ))}
            <rect x="0" y="110" width="560" height="3" fill="#e5b39d" />

            {/* preparat na powierzchni */}
            <rect className="ac__gel" x="0" y="100" width="560" height="10" rx="5" fill={GEL[variant]} />
            {variant === "jess" && <rect className="ac__gel ac__gel--2" x="0" y="92" width="560" height="8" rx="4" fill={GEL[variant]} opacity=".75" />}

            {/* cząsteczki schodzą w głąb skóry */}
            {DROPS.map((x, k) => (
              <circle key={x} className={`ac__drop${variant === "hibi" ? " ac__drop--slow" : ""}`} cx={x} cy="106" r={variant === "hibi" ? 6.5 : k % 3 ? 3.5 : 4.5} fill={DROP[variant] ?? "#e07893"}
                style={{ ["--d" as string]: `${k % 2 ? d2 : d1}px`, animationDelay: `${(k % 4) * 0.18}s` }} />
            ))}
          </g>

          {/* aplikator: pędzelek (peelingi) albo dłonie wmasowujące preparat (PRX-T33) */}
          {variant === "prx" ? (
            <g className="ac__hand">
              <ellipse cx="0" cy="0" rx="46" ry="16" fill="#f3f4f6" stroke="#cfd5da" strokeWidth="1.5" transform="translate(160 86)" />
              <path d="M130 80 q 30 -12 60 0" fill="none" stroke="#cfd5da" strokeWidth="1.5" />
            </g>
          ) : (
            <g className="ac__brush">
              <path d="M150 20 L 120 84" stroke="#b9a1c9" strokeWidth="6" strokeLinecap="round" />
              <path d="M112 80 q 8 -8 18 0 l -6 18 q -6 4 -10 0 z" fill={GEL[variant]} stroke="#d58a9b" strokeWidth="1" />
            </g>
          )}

          <g className="ipl__lbls">
            <text x="548" y="126" textAnchor="end">naskórek</text>
            <text x="548" y="262" textAnchor="end">skóra właściwa</text>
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
