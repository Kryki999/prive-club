// @ts-nocheck — silnik mapy problemów przeniesiony 1:1 z lookdevu (vanilla DOM, wiele instancji).
// Do refaktoru na komponenty React po zamknięciu UX.
import { BODY } from "@/data/bodymap";
import { FIG } from "@/data/bodymap-figure";
import { INFO } from "@/data/bodymap-info";
import { mapHref } from "@/data/katalog";
import { treatmentPic, picPos } from "@/data/bodymap-pics";
declare global { interface Window { __priveMap?: boolean } }

/* Privé — Mapa problemów v2: strefa → problem (wszystkie zabiegi od razu) → karta zabiegu w tym samym panelu/arkuszu.
 Sylwetka: linia (domyślnie) albo zdjęcie modelki/modela z kalibracją punktów. */
const D = BODY, F = FIG;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const svgI = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ic = {
  arrow: svgI('<path d="M5 12h14M13 6l6 6-6 6"/>'), back: svgI('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  close: svgI('<path d="M6 6l12 12M18 6L6 18"/>'), chev: svgI('<path d="M9 6l6 6-6 6"/>'), chevL: svgI('<path d="M15 6l-6 6 6 6"/>'),
  plus: svgI('<path d="M12 5v14M5 12h14"/>'), ext: svgI('<path d="M7 17L17 7M9 7h8v8"/>')
};
const pl = (n, a, b, c) => { const d = n % 10, t = n % 100; return n === 1 ? a : d >= 2 && d <= 4 && (t < 12 || t > 14) ? b : c; };
const zab = (n) => `${n} ${pl(n, "zabieg", "zabiegi", "zabiegów")}`;
// liczba RÓŻNYCH zabiegów w strefie (pokazujemy ofertę, nie „problemy” — nikt nie lubi mieć problemu)
const nZab = (ps) => zab(new Set(ps.flatMap((p) => p.t)).size);
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

// wspólne dla wszystkich instancji (sekcja na stronie + modal „Konfigurator zabiegów”)
const PHOTOS = {}, PSPOTS = store.get("prive-bm-spots") || {}, instances = [];
const MODEL = "photo";
function json() { const ta = $("#calJson"); if (ta) ta.value = JSON.stringify(PSPOTS, null, 0); }

function mount(root) {
const S = {
  sex: "k", view: "f", zone: null, sub: null, openKey: null, tr: null, trp: null,
  model: MODEL, photos: PHOTOS, pspots: PSPOTS, cal: false
};
const SHEET = 0.70; // wysokość arkusza na telefonie — wspólna dla listy i karty zabiegu
root.style.setProperty("--sheet", SHEET * 100 + "%");
const zone = (id, sex = S.sex) => D[sex].find((z) => z.id === id);
const key = () => S.sex + S.view;
const SWAP = { dekolt: "klatka", klatka: "dekolt" };
// kolejność stref od głowy do stóp (chipy na telefonie i lista na komputerze)
const ORDER = ["wlosy", "twarz", "szyja", "dekolt", "klatka", "pachy", "brzuch", "dlonie", "intymne", "posladki", "nogi"];
const SHORT = { wlosy: "Włosy", twarz: "Twarz", szyja: "Szyja", dekolt: "Dekolt", klatka: "Klatka", pachy: "Pachy", brzuch: "Brzuch", dlonie: "Dłonie", intymne: "Intymne", posladki: "Pośladki", nogi: "Nogi" };
const ordered = () => ORDER.map((id) => zone(id)).filter(Boolean);
const inView = (id) => { const z = zone(id); return z && (z.view === S.view || (S.view === "b" && (id === "wlosy" || id === "nogi"))); };

/* ── geometria: punkty jako ułamki szerokości/wysokości „płótna” sylwetki ── */
const photo = () => (S.model === "photo" ? S.photos[key()] : null);
const AR = () => (S.model === "line" ? 200 / 520 : (photo() && photo().ar) || 2 / 3);
const fromVB = ([x, y]) => S.model === "line" ? [x / 200, y / 520] : [0.5 + ((x - 100) * 0.92) / (520 * AR()), 0.04 + (y / 520) * 0.92];
// punkty skalibrowane na zdjęciach z media/bodymap (ChatGPT, 11.2026); kalibracja w przeglądarce ma pierwszeństwo
const BAKED = {
  kf: { czolo: [0.5, 0.045], oczy: [0.537, 0.077], policzki: [0.461, 0.099], nos: [0.5, 0.103], owal: [0.531, 0.133],
        wlosy: [0.5, 0.022], twarz: [0.5, 0.093], szyja: [0.5, 0.158], dekolt: [0.5, 0.215], pachy: [0.37, 0.24], brzuch: [0.5, 0.36], dlonie: [0.705, 0.55], intymne: [0.5, 0.49], nogi: [0.418, 0.62] },
  kb: { wlosy: [0.5, 0.03], posladki: [0.5, 0.468], nogi: [0.41, 0.585] },
  mf: { czolo: [0.5, 0.042], oczy: [0.537, 0.072], policzki: [0.466, 0.095], nos: [0.5, 0.099], owal: [0.533, 0.13],
        wlosy: [0.5, 0.018], twarz: [0.5, 0.09], szyja: [0.5, 0.162], klatka: [0.5, 0.235], pachy: [0.36, 0.255], brzuch: [0.5, 0.4], dlonie: [0.725, 0.56], intymne: [0.5, 0.53], nogi: [0.395, 0.68] },
  mb: { wlosy: [0.5, 0.025], posladki: [0.5, 0.525], nogi: [0.395, 0.66] },
  kface: { czolo: [0.5, 0.2], oczy: [0.6, 0.42], policzki: [0.36, 0.57], nos: [0.5, 0.52], owal: [0.6, 0.8] },
  mface: { czolo: [0.5, 0.18], oczy: [0.6, 0.44], policzki: [0.36, 0.57], nos: [0.5, 0.53], owal: [0.6, 0.83] }
};
const pick = (k, id) => (S.pspots[k] && S.pspots[k][id]) || (BAKED[k] && BAKED[k][id]);
const pos = (id) => {
  if (S.model === "photo" && photo() && pick(key(), id)) return pick(key(), id);
  return fromVB(F.SPOTS[S.sex][id] || F.FACE_SPOTS[id]);
};

/* ── szkielet komponentu ── */
function render() {
  const zs = D[S.sex];
  root.innerHTML = `
  <div class="mp${S.cal ? " is-cal" : ""}">
    <div class="mp__stage">
      <div class="mp__top"><button class="mp__back" type="button" aria-label="Cała sylwetka">${ic.back}<span class="mp__back-l">Cała sylwetka</span><span class="mp__back-s">Cofnij</span></button>${seg("sex", [["k", "Kobieta"], ["m", "Mężczyzna"]], S.sex)}</div>
      <div class="mp__chips">${ordered().map((z) => `<button class="pill" data-z="${z.id}" aria-pressed="false">${SHORT[z.id]}</button>`).join("")}</div>
      <div class="mp__cam"><div class="fig"></div><div class="mp__spots"></div></div>
      <div class="mp__face"><img alt=""><div class="mp__fspots"></div></div>
      <div class="mp__bottom">${seg("view", [["f", "Przód"], ["b", "Tył"]], S.view, "seg--soft mp__flip")}</div>
    </div>
    <aside class="mp__panel" aria-live="polite">
      <div class="mp__grab"><i></i></div>
      <button class="mp__x" type="button" aria-label="Zamknij">${ic.close}</button>
      <div class="mp__view"></div>
    </aside>
  </div>`;
  figure(); spots(); panel(); paint();
}
const seg = (name, opts, cur, cls = "") => `<div class="seg ${cls}" data-seg="${name}">${opts.map(([v, l]) => `<button type="button" data-val="${v}" aria-pressed="${v === cur}">${l}</button>`).join("")}</div>`;

function figure() {
  const fig = $(".fig", root), p = photo();
  if (S.model === "line") fig.innerHTML = `<svg viewBox="0 0 200 520" aria-hidden="true">${F.svg(S.sex, S.view)}</svg>`;
  else if (p) {
    const baked = p.src === `/media/bodymap/${key()}.webp`, hd = baked && S.view === "f";
    fig.innerHTML = `<img class="mp__photo" src="${p.src}" alt="">` + (hd ? `<img class="mp__hi" src="/media/bodymap/${S.sex}f-head.webp" alt="" style="left:38%;top:0;width:24%;height:16%">` : "");
  }
  else fig.innerHTML = `<div class="mp__ph"><div><b>Brak zdjęcia: ${S.sex === "k" ? "kobieta" : "mężczyzna"}, ${S.view === "f" ? "przód" : "tył"}</b>Wgraj je w sekcji „Test sylwetek” pod komponentem.</div></div>`;
}
const faceImg = () => null; // zbliżenie twarzy = to samo zdjęcie + kafel detalu (bez wklejania innego ujęcia)
const FACE_DEF = { czolo: [0.5, 0.2], oczy: [0.62, 0.34], policzki: [0.35, 0.47], nos: [0.5, 0.45], owal: [0.58, 0.66] };
const fpos = (id) => pick(S.sex + "face", id) || FACE_DEF[id];
function spots() {
  const body = D[S.sex].map((z, i) => { const [x, y] = pos(z.id); return `<div class="spot${x < 0.5 ? " is-left" : ""}" data-z="${z.id}" style="left:${x * 100}%;top:${y * 100}%;--d:${(i * 0.23).toFixed(2)}s"><button class="spot__b" aria-label="${z.name}"><span class="spot__l">${z.name}</span></button></div>`; }).join("");
  const face = D.FACE.filter(([id]) => F.FACE_SPOTS[id]).map(([id, n]) => { const [x, y] = pos(id); return `<div class="spot spot--f is-hide${x < 0.5 ? " is-left" : ""}" data-sub="${id}" style="left:${x * 100}%;top:${y * 100}%"><button class="spot__b" aria-label="${n}"><span class="spot__l">${n}</span></button></div>`; }).join("");
  const fi = faceImg();
  $(".mp__spots", root).innerHTML = body + (fi ? "" : face);
  const fl = $(".mp__face", root);
  fl.classList.toggle("has", !!fi);
  if (fi) { $("img", fl).src = fi.src; }
  $(".mp__fspots", root).innerHTML = fi ? D.FACE.filter(([id]) => F.FACE_SPOTS[id]).map(([id, n]) => { const [x, y] = fpos(id); return `<div class="spot spot--f is-hide${x < 0.5 ? " is-left" : ""}" data-sub="${id}" data-face style="left:${x * 100}%;top:${y * 100}%"><button class="spot__b" aria-label="${n}"><span class="spot__l">${n}</span></button></div>`; }).join("") : "";
}

/* ── stan wizualny ── */
function paint() {
  const r = $(".mp", root);
  r.classList.toggle("is-zoom", !!S.zone);
  r.classList.toggle("is-cal", S.cal);
  $(".mp__stage", root).classList.toggle("is-face", S.zone === "twarz");
  $$(".spot[data-z]", r).forEach((s) => {
    const id = s.dataset.z;
    s.classList.toggle("is-hide", !inView(id) || S.zone === "twarz");
    s.classList.toggle("is-sel", id === S.zone);
    s.classList.toggle("is-dim", !!S.zone && id !== S.zone);
  });
  $$(".spot[data-sub]", r).forEach((s) => { s.classList.toggle("is-hide", S.zone !== "twarz" || S.view !== "f"); s.classList.toggle("is-sel", s.dataset.sub === S.sub); });
  $$(".mp__chips [data-z]", r).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.z === S.zone)));
  $$('[data-seg="view"] button', r).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.val === S.view)));
  layout();
}

function layout() {
  const r = $(".mp", root); if (!r) return;
  const st = $(".mp__stage", r), cam = $(".mp__cam", r);
  const W = st.clientWidth, H = st.clientHeight; if (!W || !H) return;
  const mobile = r.clientWidth <= 760;
  // telefon: sylwetka między paskiem Kobieta/Mężczyzna (z odstępem nad czubkiem głowy) a przełącznikiem Przód/Tył pod stopami,
  // poziomo jak najbliżej środka ekranu — ale tak, żeby nie wchodziła na kolumnę chipów po lewej
  // pozycje liczymy z offsetów (układ bez transformacji): przełączniki i chipy mają animację chowania/pokazywania,
  // a pomiar w trakcie animacji przesuwał sylwetkę, która potem „przeskakiwała” przy następnym przeliczeniu
  const offDoc = (el) => { let x = 0, y = 0; for (let e = el; e; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; } return { x, y }; };
  const so = offDoc(st);
  const rel = (el) => { const o = offDoc(el); return { x: o.x - so.x, y: o.y - so.y }; };
  const segEl = $(".mp__top .seg", r), flipEl = $(".mp__bottom .seg", r), chipsEl = $(".mp__chips", r);
  const segB = mobile && segEl && segEl.offsetParent ? rel(segEl).y + segEl.offsetHeight : 56;
  // komputer też: stopy kończą się nad przełącznikiem Przód/Tył (wcześniej postać była wyśrodkowana i przełącznik leżał na stopach)
  const flipT = flipEl && flipEl.offsetParent ? rel(flipEl).y : H - 62;
  const fTop = mobile ? segB + 22 : 22, fBot = flipT - 14;
  const figH = mobile ? Math.max(300, fBot - fTop) : Math.max(320, Math.min(fBot - fTop, 980)), figW = figH * AR();
  cam.style.width = figW + "px"; cam.style.height = figH + "px";
  const chipsR = mobile && chipsEl && chipsEl.offsetParent ? Math.max(0, ...Array.from(chipsEl.children).map((c) => rel(c).x + c.offsetWidth)) : 0;
  const FIG_L = 0.22; // lewa krawędź widocznej postaci (dłoń) jako ułamek szerokości zdjęcia
  let s = 1, tx = mobile ? Math.max((W - figW) / 2, chipsR + 8 - FIG_L * figW) : (W - figW) / 2, ty = mobile ? fTop : fTop + Math.max(0, fBot - fTop - figH) / 2;
  const bottom = $(".mp__bottom", r);
  if (bottom) { // Przód/Tył wyśrodkowany pod postacią
    if (mobile && flipEl) { const bw = flipEl.offsetWidth; Object.assign(bottom.style, { justifyContent: "flex-start", paddingLeft: Math.max(8, Math.min(W - bw - 8, tx + figW * 0.49 - bw / 2)) + "px" }); }
    else Object.assign(bottom.style, { justifyContent: "", paddingLeft: "" });
  }
  if (S.zone) {
    const [xp, yp] = pos(S.zone), s0 = F.SPOTS[S.sex][S.zone][2];
    const top = mobile ? 14 : 0, bot = mobile ? H * SHEET : 0;
    s = mobile ? Math.max(1.2, s0 * 0.66) : s0;
    if (S.zone === "nogi" && S.view === "b") s = mobile ? 1.1 : 1.5;
    let cy = yp;
    if (S.zone === "twarz" && S.model === "photo" && photo()) { s = (0.8 * (H - top - bot)) / (0.11 * figH); cy = 0.09; }
    const fy = top + Math.max(60, H - top - bot) / 2 + (mobile ? 6 : 0);
    tx = W / 2 - s * xp * figW; ty = fy - s * (typeof cy === "number" ? cy : yp) * figH;
  }
  // will-change tylko na czas ruchu — po zatrzymaniu przeglądarka przerysowuje obraz w pełnej ostrości
  cam.style.willChange = "transform";
  clearTimeout(cam._wc); cam._wc = setTimeout(() => { cam.style.willChange = "auto"; }, 1100);
  cam.style.transform = `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${s})`;
  const fl = $(".mp__face", r), fi = faceImg();
  if (fi) {
    const top = mobile ? 0 : 0, bot = mobile ? H * SHEET : 0, vh = H - top - bot;
    let fh = vh, fw = fh * fi.ar; if (fw > W) { fw = W; fh = fw / fi.ar; }
    Object.assign(fl.style, { width: fw + "px", height: fh + "px", left: (W - fw) / 2 + "px", top: top + (vh - fh) / 2 + "px" });
    fl.classList.toggle("is-on", S.zone === "twarz" && S.view === "f");
  }
  cam.style.setProperty("--inv", (1 / s).toFixed(4));
}

/* ── panel: lista stref → strefa (problemy + wszystkie zabiegi) → karta zabiegu ── */
const scroller = () => { const v = $(".mp__view", root); return v && getComputedStyle(v).overflowY === "auto" ? v : $(".mp__scroll", root); };
function panel(dir) {
  const v = $(".mp__view", root);
  v.className = "mp__view" + (dir === "back" ? " is-back" : "");
  void v.offsetWidth;
  v.innerHTML = !S.zone ? idleV() : S.tr ? trV() : zoneV();
  v.style.animation = "none"; void v.offsetWidth; v.style.animation = "";
  const sc = scroller(); if (sc) sc.scrollTop = !S.tr && S.zone && S.scroll != null ? S.scroll : 0;
  if (!S.tr) S.scroll = null;
  v.classList.remove("is-mini"); mini();
}

const idleV = () => `
  <div class="mp__idle"><h3 class="bm-h">Pokaż, co chcesz <em>poprawić</em></h3><p>Kliknij punkt na sylwetce albo wybierz strefę.</p></div>
  <div class="mp__scroll" style="padding:0"><div class="mp__zones">${ordered().map((z) => `<button class="mp__zr" data-z="${z.id}"><b>${z.name}</b><span>${nZab(z.problems)}</span>${ic.chev}</button>`).join("")}</div></div>`;

function zoneProblems() {
  const z = zone(S.zone);
  if (z.id !== "twarz" || !S.sub) return z.problems;
  const keys = D.FACE.find(([id]) => id === S.sub)[2];
  return z.problems.filter((p) => keys.includes(p.key));
}
function zoneV() {
  const z = zone(S.zone), ps = zoneProblems();
  const open = S.openKey || (ps.length === 1 ? ps[0].key : null);
  const sub = S.sub ? D.FACE.find(([id]) => id === S.sub)[1] : null;
  return `
    <div class="mp__mini" aria-hidden="true"><div><b>${z.name}</b><span>${nZab(ps)}</span></div></div>
    <header class="mp__head">
      <h3 class="mp__title">${z.name}</h3>
      <p class="mp__meta">${nZab(ps)}${sub ? `<button class="mp__tag" data-clear>${sub}${ic.close}</button>` : z.id === "twarz" ? " · wskaż miejsce na twarzy, by zawęzić" : ""}</p>
    </header>
    <div class="mp__scroll"><div class="acc2">${ps.map((p) => {
      const o = p.key === open;
      return `<div class="acc2__i${o ? " is-open" : ""}" data-key="${p.key}"><button class="acc2__h" aria-expanded="${o}"><b>${p.name}</b><span>${zab(p.t.length)}</span>${ic.plus}</button><div class="acc2__b"><div><div class="acc2__in"><div class="trs">${p.t.map((c) => `<button class="tr${c === "hc" ? " tr--hc" : ""}" data-t="${c}" data-p="${p.key}"><span class="tr__n">${D.T[c][0]}</span>${c === "hc" ? ic.ext : ic.chev}</button>`).join("")}</div></div></div></div></div>`;
    }).join("")}</div></div>
    <footer class="mp__foot"><p><b>Plan dopasowany do Ciebie.</b> Specjalistka zbada skórę i dobierze zabiegi.</p><a class="btn btn-primary" href="#konsultacja" data-book="form" data-book-src="Konfigurator: Plan dopasowany do Ciebie" data-book-what="${z.name}: konsultacja i plan zabiegów">Umów konsultację<span class="btn__ic">${ic.arrow}</span></a></footer>`;
}
function trV() {
  const z = zone(S.zone), p = z.problems.find((x) => x.key === S.trp), c = S.tr, [name, g] = D.T[c], pic = treatmentPic(c, S.sex, S.zone, S.trp);
  // „Pomaga przy”: najwyżej 3 problemy (ten wybrany jako pierwszy) — pełna lista jest na podstronie zabiegu
  const helps = [...new Set([D.P[p.key], ...D[S.sex].flatMap((zz) => zz.problems.filter((pp) => pp.t.includes(c)).map((pp) => D.P[pp.key]))])].slice(0, 3);
  const hc = c === "hc";
  return `
    <div class="mp__crumb"><button type="button" data-crumb>${ic.back}<span>${p.name}</span></button>
    </div>
    <div class="mp__scroll">
      <figure class="mp__img"><img src="${pic}" alt="" style="object-position:${picPos(pic)}"></figure>
      <h3 class="mp__title mp__title--t">${name}</h3>
      <p class="mp__desc">${INFO[c] || ""}</p>
      <div class="mp__help"><span class="caption">Pomaga przy</span><div>${helps.map((h) => `<span class="t">${h}</span>`).join("")}</div></div>
    </div>
    <footer class="mp__foot mp__foot--two">
      <a class="btn btn-primary" href="${mapHref(c)}"${hc ? ' target="_blank" rel="noopener"' : ""}>${hc ? "Hair Clinic Privé" : "Poznaj zabieg"}<span class="btn__ic">${hc ? ic.ext : ic.arrow}</span></a>
      <a class="btn btn-ghost btn--noic" href="#konsultacja" data-book="" data-book-src="Konfigurator: karta zabiegu" data-book-what="${name}">Umów się</a>
    </footer>`;
}

/* ── akcje ── */
function select(id, opts = {}) {
  S.tr = null;
  if (!id) { S.zone = S.sub = S.openKey = null; panel("back"); paint(); frame(false); return; }
  if (!zone(id)) return;
  S.openKey = opts.key || null; S.sub = opts.sub || null; S.scroll = null;
  const z = zone(id), need = inView(id) ? S.view : z.view;
  if (need !== S.view) flip(need, () => { S.zone = id; panel(); paint(); });
  else { S.zone = id; panel(); paint(); }
  frame(true);
}
/* Kobieta ↔ mężczyzna: sylwetka podmienia się w miejscu (przenikanie z lekkim rozmyciem), bez przebudowy całego
   komponentu — wcześniej render() stawiał kamerę od nowa w lewym górnym rogu i sylwetka „wjeżdżała” z lewej. */
function swapSex(v, keep) {
  const fig = $(".fig", root), sp = $(".mp__spots", root);
  fig.classList.remove("is-swap"); void fig.offsetWidth; fig.classList.add("is-swap");
  sp?.classList.add("is-swap");
  $$('[data-seg="sex"] button', root).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.val === v)));
  setTimeout(() => {
    S.sex = v; S.zone = S.sub = S.tr = null;
    const chips = $(".mp__chips", root);
    if (chips) chips.innerHTML = ordered().map((z) => `<button class="pill" data-z="${z.id}" aria-pressed="false">${SHORT[z.id]}</button>`).join("");
    figure(); spots(); panel(); paint();
    sp?.classList.remove("is-swap");
    if (keep) setTimeout(() => select(keep), 60);
  }, 280);
  setTimeout(() => fig.classList.remove("is-swap"), 640);
}
function flip(view, then) {
  const fig = $(".fig", root);
  fig.classList.remove("is-flip"); void fig.offsetWidth; fig.classList.add("is-flip");
  setTimeout(() => { S.view = view; figure(); spots(); if (then) then(); else paint(); }, 330);
  setTimeout(() => fig.classList.remove("is-flip"), 720);
}
function openTr(c, p) {
  const sc = scroller(); S.scroll = sc ? sc.scrollTop : null;
  S.tr = c; S.trp = p; S.openKey = p; panel(); paint();
}

root.addEventListener("click", (e) => {
  if (S.dragged) { S.dragged = false; return; }
  const t = e.target;
  const sb = t.closest("[data-seg] button");
  if (sb) {
    const g = sb.parentElement.dataset.seg, v = sb.dataset.val;
    if (g === "sex" && v !== S.sex) { const keep = S.zone && (zone(S.zone, v) ? S.zone : SWAP[S.zone]); swapSex(v, keep); }
    if (g === "view" && v !== S.view) { S.zone = S.sub = S.tr = null; panel("back"); paint(); flip(v); }
    return;
  }
  if (t.closest("[data-crumb]")) { S.tr = null; panel("back"); return paint(); }
  const tr = t.closest("[data-t]"); if (tr) return openTr(tr.dataset.t, tr.dataset.p);
  const h = t.closest(".acc2__h");
  if (h) {
    const it = h.parentElement, open = !it.classList.contains("is-open");
    $$(".acc2__i", it.parentElement).forEach((x) => { x.classList.remove("is-open"); $(".acc2__h", x).setAttribute("aria-expanded", "false"); });
    if (open) { it.classList.add("is-open"); h.setAttribute("aria-expanded", "true"); }
    S.openKey = open ? it.dataset.key : null; return;
  }
  if (t.closest("[data-clear]")) { S.sub = null; S.openKey = null; panel(); return paint(); }
  const sub = t.closest("[data-sub]"); if (sub) { S.sub = S.sub === sub.dataset.sub ? null : sub.dataset.sub; S.tr = null; S.openKey = null; panel(); return paint(); }
  const zb = t.closest("[data-z]"); if (zb) return select(zb.dataset.z === S.zone && !S.tr ? null : zb.dataset.z);
  if (t.closest(".mp__back, .mp__x")) return select(null);
  const a = t.closest('a[href^="#"]');
  if (a) { e.preventDefault(); const k = document.getElementById("kontakt"); if (a.getAttribute("href") === "#konsultacja" && k) k.scrollIntoView({ behavior: "smooth", block: "start" }); }
});
root.addEventListener("keydown", (e) => { if (e.key === "Escape" && (S.zone || S.tr)) { e.preventDefault(); if (S.tr) { S.tr = null; panel("back"); paint(); } else select(null); } });
function mini() {
  const v = $(".mp__view", root), h = $(".mp__head", v);
  if (v && h) v.classList.toggle("is-mini", v.scrollTop > h.offsetTop + h.offsetHeight - 40);
}
root.addEventListener("scroll", (e) => { if (e.target.classList && e.target.classList.contains("mp__view")) mini(); }, true);
let y0 = null;
root.addEventListener("touchstart", (e) => { const v = $(".mp__view", root); if (e.target.closest(".mp__grab") || (e.target.closest(".mp__head, .mp__crumb") && (!v || v.scrollTop <= 0))) y0 = e.touches[0].clientY; }, { passive: true });
root.addEventListener("touchend", (e) => {
  if (y0 == null) return; const dy = e.changedTouches[0].clientY - y0; y0 = null;
  if (dy > 60) { if (S.tr) { S.tr = null; panel("back"); paint(); } else select(null); }
});

/* ── kalibracja: przeciąganie punktów po zdjęciu ── */
root.addEventListener("pointerdown", (e) => {
  if (!S.cal || S.model !== "photo") return;
  const b = e.target.closest(".spot__b"); if (!b) return;
  e.preventDefault();
  const sp = b.parentElement, id = sp.dataset.z || sp.dataset.sub, cam = sp.closest(".mp__face") || $(".mp__cam", root), k = sp.hasAttribute("data-face") ? S.sex + "face" : key();
  b.setPointerCapture(e.pointerId);
  const move = (ev) => {
    const r = cam.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (ev.clientX - r.left) / r.width)), y = Math.min(1, Math.max(0, (ev.clientY - r.top) / r.height));
    sp.style.left = x * 100 + "%"; sp.style.top = y * 100 + "%";
    (S.pspots[k] = S.pspots[k] || {})[id] = [+x.toFixed(4), +y.toFixed(4)];
    S.dragged = true;
  };
  const up = () => { b.removeEventListener("pointermove", move); b.removeEventListener("pointerup", up); store.set("prive-bm-spots", S.pspots); json(); setTimeout(() => (S.dragged = false), 50); };
  b.addEventListener("pointermove", move); b.addEventListener("pointerup", up);
});

const host = root.closest("#mapa"); // sekcja na stronie głównej (w modalu nie dosuwamy strony)
function insets(focus = !!S.zone) {
  if (!host) return;
  // po wyborze strefy (telefon) nagłówek i dolny pasek chowają się — mapa dostaje cały ekran
  const nv = document.querySelector("[data-nv]"), cta = document.querySelector(".mobile-cta");
  const hh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 72;
  const top = focus ? 8 : (nv ? hh + 8 : 0);
  const cr = !focus && cta && getComputedStyle(cta).display !== "none" ? cta.getBoundingClientRect() : null;
  const bot = cr && cr.height ? cr.height + 12 + 8 : 0;
  if (host.style.getPropertyValue("--mp-top") !== top + "px") host.style.setProperty("--mp-top", top + "px");
  if (host.style.getPropertyValue("--mp-bot") !== bot + "px") host.style.setProperty("--mp-bot", bot + "px");
  return top;
}
function frame(focus = !!S.zone) { // telefon: po wyborze strefy dosuń mapę tak, by wypełniła ekran
  if (!host || $(".mp", root).clientWidth > 760) return;
  const top = insets(focus) || 0, r = root.getBoundingClientRect();
  if (Math.abs(r.top - top) > 4) window.scrollTo({ top: scrollY + r.top - top, behavior: "smooth" });
}
// pasek adresu na telefonie wywołuje „resize” przy zmianie kierunku przewijania — marginesy liczymy wtedy tylko, gdy coś się zmieniło
let lastIns = "";
addEventListener("resize", () => { const k = innerWidth + "x" + Math.round(innerHeight / 120) + ":" + !!S.zone; if (k !== lastIns) { lastIns = k; insets(); } }); insets(); // bez argumentu: zdarzenie resize nie może trafić do parametru „focus”
new ResizeObserver(() => layout()).observe(root);

render();
const inst = { root, S, select, openTr, render, paint, layout, key, refresh() { figure(); spots(); paint(); } };
instances.push(inst);
return inst;
} // mount

/* ═════════ zdjęcia modeli (wspólne dla instancji) ═════════ */
const LBL = { kf: 1, kb: 1, mf: 1, mb: 1 };
function setPhoto(k, src) {
  const im = new Image();
  im.decoding = "async";
  const done = () => { PHOTOS[k] = { src, ar: im.naturalWidth / im.naturalHeight }; instances.forEach((i) => { if (i.S.model === "photo" && k === i.key()) i.refresh(); }); };
  im.src = src;
  // dekodowanie poza głównym wątkiem, zanim zdjęcie trafi na stronę — bez szarpnięcia przy pierwszym wyświetleniu
  (im.decode ? im.decode() : new Promise((r) => (im.onload = r))).then(done, () => { im.onload = done; });
}
let photosLoaded = false;
function loadPhotos() { if (photosLoaded) return; photosLoaded = true; Object.keys(LBL).forEach((k) => setPhoto(k, `/media/bodymap/${k}.webp`)); }

/* ═════════ start: sekcja na stronie + modal „Konfigurator zabiegów” (montowany przy pierwszym otwarciu) ═════════ */
export function initBodyMaps(): void {
if (window.__priveMap) return;
window.__priveMap = true;
if (!document.getElementById("fg-fill")) document.body.insertAdjacentHTML("afterbegin", F.defs);
// zdjęcia sylwetek (~300 KB) pobieramy dopiero, gdy mapa jest ok. dwa ekrany od widoku albo przy otwarciu konfiguratora
const first = $("#mp"); if (first) mount(first);
const near = first || $("#mapa");
if (near && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); loadPhotos(); } }, { rootMargin: "200% 0px 200% 0px" });
  io.observe(near);
  // …a najlepiej wcześniej, w wolnej chwili po załadowaniu strony (nie w trakcie szybkiego przewijania)
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 2500));
  const later = () => idle(() => { io.disconnect(); loadPhotos(); }, { timeout: 6000 });
  if (document.readyState === "complete") later(); else addEventListener("load", later, { once: true });
} else loadPhotos();
const modal = $("[data-mpm]");
if (modal) {
  let mi = null, lastFocus = null;
  const open = () => {
    lastFocus = document.activeElement;
    modal.hidden = false; document.documentElement.classList.add("mpm-open");
    loadPhotos();
    if (!mi) mi = mount($("#mp-modal"));
    requestAnimationFrame(() => { modal.classList.add("is-open"); mi.layout(); });
    setTimeout(() => $(".mpm__x", modal).focus(), 300);
  };
  const close = () => {
    modal.classList.remove("is-open"); document.documentElement.classList.remove("mpm-open");
    setTimeout(() => { modal.hidden = true; if (mi) mi.select(null); }, 450);
    if (lastFocus) lastFocus.focus();
  };
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-mpm-open]")) { e.preventDefault(); open(); }
    else if (e.target.closest("[data-mpm-close]")) close();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !e.defaultPrevented && modal.classList.contains("is-open")) close(); });
  // przeciągnięcie paska modala w dół zamyka go
  let y0 = null;
  const bar = $(".mpm__bar", modal), sheet = $(".mpm__sheet", modal);
  bar.addEventListener("touchstart", (e) => { y0 = e.touches[0].clientY; sheet.style.transition = "none"; }, { passive: true });
  bar.addEventListener("touchmove", (e) => { if (y0 == null) return; const dy = Math.max(0, e.touches[0].clientY - y0); sheet.style.transform = `translateY(${dy}px)`; }, { passive: true });
  bar.addEventListener("touchend", (e) => { if (y0 == null) return; const dy = e.changedTouches[0].clientY - y0; y0 = null; sheet.style.transition = ""; sheet.style.transform = ""; if (dy > 90) close(); });
  // konsultacja z modala: zamknij i przewiń do rezerwacji
  modal.addEventListener("click", (e) => {
    if (!e.target.closest('a[href="#konsultacja"]')) return;
    close(); const k = document.getElementById("kontakt");
    if (k) setTimeout(() => k.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  });
}
}
