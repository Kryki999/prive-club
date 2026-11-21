// Generator ścieżek SVG sylwetki liniowej (wariant zapasowy, gdy brak zdjęć modeli).
type Pt = [number, number];
type Shape = { head: { rx: number; ry: number; cy: number }; body: Pt[]; arm: Pt[]; hair: Pt[]; front: Pt[][]; back: Pt[][]; navel: number };
/* Privé — sylwetka liniowa (SVG generowane z punktów, gładzone Catmull-Rom).
 viewBox 0 0 200 520, oś symetrii x=100. Bez zdjęć modelek — czysta linia w kolorach marki. */
const C = 100;
const smooth = (pts: Pt[], closed: boolean) => {
  const n = pts.length, P = (i: number): Pt => pts[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  let d = `M${P(0)[0].toFixed(1)},${P(0)[1].toFixed(1)}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2), k = 1 / 6;
    const c1 = [p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k];
    const c2 = [p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d + (closed ? "Z" : "");
};
const R = (pts: Pt[]): Pt[] => pts.map(([x, y]) => [C + x, y]);
const Lf = (pts: Pt[]): Pt[] => pts.map(([x, y]) => [C - x, y]);
const sym = (half: Pt[]) => { const r = R(half), l = Lf(half).reverse().filter(([x], i) => !(Math.abs(x - C) < 0.01 && (i === 0 || i === half.length - 1))); return r.concat(l); };

const SHAPES: Record<"k" | "m", Shape> = {
  k: {
    head: { rx: 19.5, ry: 25, cy: 39 },
    body: [[7.5, 58], [8.5, 79], [17, 87], [33, 92], [41.5, 98.5], [44.5, 108], [37.5, 126], [37.5, 138], [38.5, 151], [35, 166], [30, 182], [27, 198], [29, 214], [35, 230], [41.5, 247], [43.5, 262], [42.5, 280], [39.5, 305], [35.5, 335], [30.5, 360], [27, 378], [28.5, 398], [29.5, 418], [25, 445], [18.5, 470], [19.5, 486], [23, 498], [17, 504], [9, 504], [6.5, 494], [6, 470], [7.5, 440], [8.5, 415], [8, 395], [7, 378], [6, 350], [4, 320], [2, 296], [0, 286]],
    arm: [[34, 97], [45, 103], [49.5, 117], [51.5, 140], [53.5, 165], [55.5, 190], [58.5, 215], [61.5, 240], [63.5, 258], [66.5, 270], [67.5, 284], [65.5, 296], [61.5, 300], [58.5, 294], [57.5, 282], [56.5, 266], [52.5, 240], [48.5, 212], [45.5, 192], [43.5, 168], [41.5, 145], [37.5, 128], [33, 110]],
    hair: [[0, 10], [14, 13], [22, 24], [25, 42], [27, 64], [29, 84], [27, 100], [14, 102], [0, 100]],
    front: [
      [[6, 162], [16, 167], [28, 164], [34, 157]], // biust
      [[-6, 162], [-16, 167], [-28, 164], [-34, 157]]
    ],
    back: [
      [[0, 95], [0, 150], [0, 205], [0, 255]],
      [[2, 283], [14, 291], [30, 289], [40, 279]],
      [[-2, 283], [-14, 291], [-30, 289], [-40, 279]],
      [[12, 118], [22, 130], [26, 146]],
      [[-12, 118], [-22, 130], [-26, 146]]
    ],
    navel: 214
  },
  m: {
    head: { rx: 19, ry: 24.5, cy: 39 },
    body: [[10, 58], [11.5, 80], [24, 89], [42, 95], [51.5, 103], [53.5, 118], [44.5, 136], [44, 152], [41.5, 172], [37.5, 192], [35, 208], [36, 226], [38, 244], [39, 260], [38.5, 280], [37, 305], [34, 335], [31, 360], [28, 380], [30, 400], [31, 420], [26, 448], [20, 472], [21, 487], [25, 499], [19, 505], [10, 505], [8, 495], [7, 472], [8.5, 442], [9.5, 418], [9, 398], [8, 380], [7, 352], [5, 322], [3, 297], [0, 287]],
    arm: [[40, 97], [53, 103], [57.5, 120], [59.5, 145], [60.5, 170], [61.5, 195], [63.5, 220], [65.5, 245], [66.5, 262], [69.5, 274], [70.5, 288], [68.5, 300], [64.5, 304], [61.5, 298], [60.5, 286], [59.5, 270], [56.5, 245], [53.5, 218], [51.5, 196], [49.5, 170], [47.5, 148], [44.5, 132], [40, 112]],
    hair: [[0, 11], [12, 13], [19.5, 22], [21, 34], [20, 30], [0, 22]],
    front: [
      [[4, 146], [18, 152], [32, 149], [40, 140]],
      [[-4, 146], [-18, 152], [-32, 149], [-40, 140]]
    ],
    back: [
      [[0, 95], [0, 150], [0, 205], [0, 258]],
      [[2, 284], [14, 291], [28, 289], [37, 279]],
      [[-2, 284], [-14, 291], [-28, 289], [-37, 279]],
      [[14, 116], [26, 128], [31, 146]],
      [[-14, 116], [-26, 128], [-31, 146]]
    ],
    navel: 220
  }
};

// Hotspoty (współrzędne viewBox) + skala zoomu
const SPOTS: Record<"k" | "m", Record<string, [number, number, number]>> = {
  k: {
    wlosy: [100, 17, 3.2], twarz: [100, 42, 6], szyja: [100, 74, 3.6], dekolt: [100, 118, 2.4], dlonie: [163, 278, 2.2],
    pachy: [61, 124, 2.8], brzuch: [100, 208, 2.2], intymne: [100, 274, 2.6], nogi: [80, 372, 1.5], posladki: [100, 268, 2.2]
  },
  m: {
    wlosy: [100, 17, 3.2], twarz: [100, 42, 6], szyja: [100, 76, 3.6], klatka: [100, 132, 2.2], dlonie: [166, 282, 2.2],
    pachy: [56, 130, 2.8], brzuch: [100, 214, 2.2], intymne: [100, 276, 2.6], nogi: [80, 372, 1.5], posladki: [100, 270, 2.2]
  }
};
// Podstrefy twarzy (ten sam układ współrzędnych)
const FACE_SPOTS: Record<string, [number, number]> = { czolo: [100, 25], oczy: [108.5, 37.5], policzki: [88.5, 48], nos: [100, 49], owal: [104, 61] };

const faceLines = (s: "k" | "m") => {
  const h = SHAPES[s].head, y0 = h.cy;
  const L = [];
  L.push(smooth([[C - 13, y0 - 6], [C - 9, y0 - 8.4], [C - 4, y0 - 7]], false));
  L.push(smooth([[C + 13, y0 - 6], [C + 9, y0 - 8.4], [C + 4, y0 - 7]], false));
  L.push(smooth([[C - 12.5, y0 - 1], [C - 8.5, y0 + 1.2], [C - 4.5, y0 - 0.6]], false));
  L.push(smooth([[C + 12.5, y0 - 1], [C + 8.5, y0 + 1.2], [C + 4.5, y0 - 0.6]], false));
  L.push(smooth([[C + 1.2, y0 - 2], [C + 2.2, y0 + 7], [C + 2.6, y0 + 10.5], [C, y0 + 11.5]], false));
  L.push(smooth([[C - 6, y0 + 16.5], [C - 2, y0 + 15.5], [C, y0 + 16], [C + 2, y0 + 15.5], [C + 6, y0 + 16.5]], false));
  L.push(smooth([[C - 4.5, y0 + 18.2], [C, y0 + 19.6], [C + 4.5, y0 + 18.2]], false));
  return L;
};

function svg(s: "k" | "m", view: "f" | "b") {
  const S = SHAPES[s], h = S.head;
  const body = smooth(sym(S.body), true);
  const armR = smooth(R(S.arm), true), armL = smooth(Lf(S.arm), true);
  const hair = smooth(sym(S.hair), true);
  const det = (view === "b" ? S.back : S.front).map((l) => smooth(R(l), false));
  const navel = view === "f" ? `<path class="fg-det" d="M${C},${S.navel - 2} q-1.2,2 0,4"/>` : "";
  const hairFront = view === "b" ? `<path class="fg-hairb" d="${smooth(sym(S.hair.map(([x, y]) => [x * 0.96, y + 1])), true)}"/>` : "";
  return `
    <g class="fg">
      ${s === "k" ? `<path class="fg-hair" d="${hair}"/>` : ""}
      <path class="fg-part" d="${armL}"/><path class="fg-part" d="${armR}"/>
      <path class="fg-part" d="${body}"/>
      <ellipse class="fg-part" cx="${C}" cy="${h.cy}" rx="${h.rx}" ry="${h.ry}"/>
      ${s === "m" ? `<path class="fg-hairm" d="${hair}"/>` : ""}
      ${hairFront}
      ${det.map((d) => `<path class="fg-det" d="${d}"/>`).join("")}
      ${navel}
      ${view === "f" ? `<g class="fg-face">${faceLines(s).map((d) => `<path d="${d}"/>`).join("")}</g>` : ""}
    </g>`;
}

const defs = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="fg-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdf9fb"/><stop offset="1" stop-color="#efe1ea"/></linearGradient></defs></svg>`;
export const FIG = { svg, defs, SPOTS, FACE_SPOTS, VB: [200, 520] };
