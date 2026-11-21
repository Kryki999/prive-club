/* Privé — Mapa problemów v2: strefa → problem (wszystkie zabiegi od razu) → karta zabiegu w tym samym panelu/arkuszu.
   Sylwetka: linia (domyślnie) albo zdjęcie modelki/modela z kalibracją punktów. */
(function () {
  const D = window.PRIVE_BODY, F = window.PRIVE_FIG, INFO = window.PRIVE_INFO || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const IMG = (k) => `media/stills/${k}.jpg`;
  const svgI = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ic = {
    arrow: svgI('<path d="M5 12h14M13 6l6 6-6 6"/>'), back: svgI('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
    close: svgI('<path d="M6 6l12 12M18 6L6 18"/>'), chev: svgI('<path d="M9 6l6 6-6 6"/>'), chevL: svgI('<path d="M15 6l-6 6 6 6"/>'),
    plus: svgI('<path d="M12 5v14M5 12h14"/>'), ext: svgI('<path d="M7 17L17 7M9 7h8v8"/>')
  };
  document.body.insertAdjacentHTML("afterbegin", F.defs);
  const pl = (n, a, b, c) => { const d = n % 10, t = n % 100; return n === 1 ? a : d >= 2 && d <= 4 && (t < 12 || t > 14) ? b : c; };
  const zab = (n) => `${n} ${pl(n, "zabieg", "zabiegi", "zabiegów")}`;
  const prb = (n) => `${n} ${pl(n, "problem", "problemy", "problemów")}`;
  const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

  // wspólne dla wszystkich instancji (sekcja na stronie + modal „Konfigurator zabiegów”)
  const PHOTOS = {}, PSPOTS = store.get("prive-bm-spots") || {}, instances = [];
  let MODEL = "photo";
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
          wlosy: [0.5, 0.028], twarz: [0.5, 0.075], szyja: [0.5, 0.158], dekolt: [0.5, 0.215], pachy: [0.37, 0.24], brzuch: [0.5, 0.36], dlonie: [0.705, 0.55], intymne: [0.5, 0.49], nogi: [0.418, 0.62] },
    kb: { wlosy: [0.5, 0.03], posladki: [0.5, 0.468], nogi: [0.41, 0.585] },
    mf: { czolo: [0.5, 0.042], oczy: [0.537, 0.072], policzki: [0.466, 0.095], nos: [0.5, 0.099], owal: [0.533, 0.13],
          wlosy: [0.5, 0.022], twarz: [0.5, 0.075], szyja: [0.5, 0.162], klatka: [0.5, 0.235], pachy: [0.36, 0.255], brzuch: [0.5, 0.4], dlonie: [0.725, 0.56], intymne: [0.5, 0.53], nogi: [0.395, 0.68] },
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
      const baked = p.src === `media/bodymap/${key()}.webp`, hd = baked && S.view === "f";
      fig.innerHTML = `<img class="mp__photo" src="${p.src}" alt="">` + (hd ? `<img class="mp__hi" src="media/bodymap/${S.sex}f-head.webp" alt="" style="left:38%;top:0;width:24%;height:16%">` : "");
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
    // sylwetka jak największa: na telefonie od paska Kobieta/Mężczyzna do przełącznika Przód/Tył
    const figH = mobile ? Math.min(H - 70, H * 0.9) : Math.min(H * 0.94, 980), figW = figH * AR();
    cam.style.width = figW + "px"; cam.style.height = figH + "px";
    const rail = mobile ? Math.min(104, W * 0.26) : 0; // kolumna chipów po lewej
    let s = 1, tx = rail + (W - rail - figW) / 2, ty = mobile ? 58 : (H - figH) / 2;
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
    <div class="mp__scroll" style="padding:0"><div class="mp__zones">${ordered().map((z) => `<button class="mp__zr" data-z="${z.id}"><b>${z.name}</b><span>${prb(z.problems.length)}</span>${ic.chev}</button>`).join("")}</div></div>`;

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
      <div class="mp__mini" aria-hidden="true"><div><b>${z.name}</b><span>${prb(ps.length)}</span></div></div>
      <header class="mp__head">
        <h3 class="mp__title">${z.name}</h3>
        <p class="mp__meta">${prb(ps.length)}${sub ? `<button class="mp__tag" data-clear>${sub}${ic.close}</button>` : z.id === "twarz" ? " · wskaż miejsce na twarzy, by zawęzić" : ""}</p>
      </header>
      <div class="mp__scroll"><div class="acc2">${ps.map((p) => {
        const o = p.key === open;
        return `<div class="acc2__i${o ? " is-open" : ""}" data-key="${p.key}"><button class="acc2__h" aria-expanded="${o}"><b>${p.name}</b><span>${zab(p.t.length)}</span>${ic.plus}</button><div class="acc2__b"><div><div class="acc2__in"><div class="trs">${p.t.map((c) => `<button class="tr${c === "hc" ? " tr--hc" : ""}" data-t="${c}" data-p="${p.key}"><span class="tr__n">${D.T[c][0]}</span>${c === "hc" ? ic.ext : ic.chev}</button>`).join("")}</div></div></div></div></div>`;
      }).join("")}</div></div>
      <footer class="mp__foot"><p>Nie wiesz, co wybrać?</p><a class="btn btn-primary" href="#konsultacja">Umów konsultację<span class="btn__ic">${ic.arrow}</span></a></footer>`;
  }
  function trV() {
    const z = zone(S.zone), p = z.problems.find((x) => x.key === S.trp), c = S.tr, [name, g, img] = D.T[c];
    const helps = [...new Set(D[S.sex].flatMap((zz) => zz.problems.filter((pp) => pp.t.includes(c)).map((pp) => D.P[pp.key])))];
    const hc = c === "hc";
    return `
      <div class="mp__crumb"><button type="button" data-crumb>${ic.back}<span>${p.name}</span></button>
      </div>
      <div class="mp__scroll">
        <figure class="mp__img"><img src="${IMG(img)}" alt=""></figure>
        <h3 class="mp__title mp__title--t">${name}</h3>
        <p class="mp__desc">${INFO[c] || ""}</p>
        <div class="mp__help"><span class="caption">Pomaga przy</span><div>${helps.map((h) => `<span class="t">${h}</span>`).join("")}</div></div>
        <p class="mp__draft">Opis roboczy — do zatwierdzenia przez salon</p>
      </div>
      <footer class="mp__foot mp__foot--two">
        <a class="btn btn-primary" href="#${hc ? "hair-clinic" : "zabieg-" + c}">${hc ? "Hair Clinic Privé" : "Poznaj zabieg"}<span class="btn__ic">${hc ? ic.ext : ic.arrow}</span></a>
        <a class="btn btn-ghost btn--noic" href="#konsultacja">Umów</a>
      </footer>`;
  }

  /* ── akcje ── */
  function select(id, opts = {}) {
    S.tr = null;
    if (!id) { S.zone = S.sub = S.openKey = null; panel("back"); return paint(); }
    if (!zone(id)) return;
    S.openKey = opts.key || null; S.sub = opts.sub || null; S.scroll = null;
    const z = zone(id), need = inView(id) ? S.view : z.view;
    if (need !== S.view) flip(need, () => { S.zone = id; panel(); paint(); });
    else { S.zone = id; panel(); paint(); }
    frame();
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
      if (g === "sex" && v !== S.sex) { const keep = S.zone && (zone(S.zone, v) ? S.zone : SWAP[S.zone]); S.sex = v; S.zone = S.sub = S.tr = null; render(); if (keep) setTimeout(() => select(keep), 60); }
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
  function insets() {
    if (!host) return;
    const nv = document.querySelector("[data-nv]"), cta = document.querySelector(".mobile-cta");
    const top = nv ? Math.max(0, nv.getBoundingClientRect().bottom) + 8 : 0;
    const cr = cta && getComputedStyle(cta).display !== "none" ? cta.getBoundingClientRect() : null;
    const bot = cr && cr.height ? Math.max(0, innerHeight - cr.top) + 8 : 0;
    host.style.setProperty("--mp-top", top + "px"); host.style.setProperty("--mp-bot", bot + "px");
    return top;
  }
  function frame() { // telefon: po wyborze strefy dosuń mapę tak, by mieściła się między menu a dolnym paskiem
    if (!host || $(".mp", root).clientWidth > 760) return;
    const top = insets() || 0, r = root.getBoundingClientRect();
    if (Math.abs(r.top - top) > 4) window.scrollTo({ top: scrollY + r.top - top, behavior: "smooth" });
  }
  addEventListener("resize", insets); insets();
  new ResizeObserver(() => layout()).observe(root);

  render();
  const inst = { root, S, select, openTr, render, paint, layout, key, refresh() { figure(); spots(); paint(); } };
  instances.push(inst);
  return inst;
  } // mount

  /* ═════════ strona testowa: podgląd, model, zdjęcia ═════════ */
  $$(".bm-dev button").forEach((b) => b.addEventListener("click", () => {
    $$(".bm-dev button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    $("#stage").classList.toggle("is-phone", b.dataset.dev === "phone");
  }));
  $$("[data-model]").forEach((b) => b.addEventListener("click", () => {
    $$("[data-model]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    MODEL = b.dataset.model; instances.forEach((i) => { i.S.model = MODEL; i.refresh(); });
  }));

  // zdjęcia: IndexedDB (zostają po odświeżeniu), plus pliki „wpięte” w media/bodymap/
  const idb = (mode, fn) => new Promise((res) => {
    try {
      const rq = indexedDB.open("prive-bm", 1);
      rq.onupgradeneeded = () => rq.result.createObjectStore("img");
      rq.onsuccess = () => { const tx = rq.result.transaction("img", mode); const r = fn(tx.objectStore("img")); tx.oncomplete = () => res(r && r.result); tx.onerror = () => res(null); };
      rq.onerror = () => res(null);
    } catch (e) { res(null); }
  });
  const LBL = { kf: "Kobieta · przód", kb: "Kobieta · tył", mf: "Mężczyzna · przód", mb: "Mężczyzna · tył" };
  function setPhoto(k, src) {
    const im = new Image();
    im.onload = () => { PHOTOS[k] = { src, ar: im.naturalWidth / im.naturalHeight }; slot(k); instances.forEach((i) => { if (i.S.model === "photo" && k === i.key()) i.refresh(); }); };
    im.src = src;
  }
  function slot(k) {
    const el = $(`.slot[data-k="${k}"]`); if (!el) return;
    const p = PHOTOS[k];
    el.classList.toggle("has-img", !!p);
    el.innerHTML = `${p ? `<img src="${p.src}" alt="">` : ""}<span>${LBL[k]}${p ? "" : "<br>+ wgraj"}</span><input type="file" accept="image/*" aria-label="${LBL[k]}">`;
  }
  const hasLab = !!$(".lab");
  Object.keys(LBL).forEach((k) => {
    slot(k);
    if (hasLab) idb("readonly", (s) => s.get(k)).then((blob) => setPhoto(k, blob ? URL.createObjectURL(blob) : `media/bodymap/${k}.webp`));
    else setPhoto(k, `media/bodymap/${k}.webp`);
  });
  document.addEventListener("change", (e) => {
    const sl = e.target.closest(".slot"); if (!sl || !e.target.files[0]) return;
    const f = e.target.files[0], k = sl.dataset.k;
    idb("readwrite", (s) => s.put(f, k));
    setPhoto(k, URL.createObjectURL(f));
    const mb = $('[data-model="photo"]'); if (mb && MODEL !== "photo") mb.click();
  });
  const calBox = $("#cal");
  if (calBox) calBox.addEventListener("change", () => { const i = instances[0]; i.S.cal = calBox.checked; if (i.S.cal && MODEL !== "photo") $('[data-model="photo"]').click(); if (i.S.cal) i.select(null); i.paint(); });
  json();
  $("#calReset") && $("#calReset").addEventListener("click", () => { const i = instances[0]; delete PSPOTS[i.key()]; store.set("prive-bm-spots", PSPOTS); i.refresh(); json(); });
  $$("[data-copy]").forEach((b) => b.addEventListener("click", () => {
    const el = $(b.dataset.copy); const txt = el.value !== undefined ? el.value : el.textContent;
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => { b.textContent = "Skopiowano"; setTimeout(() => (b.textContent = "Kopiuj"), 1400); }).catch(() => {});
  }));

  /* ═════════ start: sekcja na stronie + modal „Konfigurator zabiegów” (montowany przy pierwszym otwarciu) ═════════ */
  const first = $("#mp"); if (first) mount(first);
  const modal = $("[data-mpm]");
  if (modal) {
    let mi = null, lastFocus = null;
    const open = () => {
      lastFocus = document.activeElement;
      modal.hidden = false; document.documentElement.classList.add("mpm-open");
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
  window.__mp = instances[0] ? Object.assign(instances[0], { instances }) : { instances };
})();
