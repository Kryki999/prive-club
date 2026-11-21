/* Privé — „Problemy i wskazania”: 4 warianty komponentu na wspólnych danych (PRIVE_BODY + PRIVE_FIG). */
(function () {
  const D = window.PRIVE_BODY, F = window.PRIVE_FIG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const IMG = (k) => `media/stills/${k}.jpg`;
  const svgI = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ic = {
    arrow: svgI('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    plus: svgI('<path d="M12 5v14M5 12h14"/>'),
    back: svgI('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
    close: svgI('<path d="M6 6l12 12M18 6L6 18"/>'),
    search: svgI('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'),
    ext: svgI('<path d="M7 17L17 7M9 7h8v8"/>'),
    chev: svgI('<path d="M9 6l6 6-6 6"/>')
  };
  document.body.insertAdjacentHTML("afterbegin", F.defs);

  const pl = (n, one, few, many) => {
    const d = n % 10, t = n % 100;
    return n === 1 ? one : d >= 2 && d <= 4 && (t < 12 || t > 14) ? few : many;
  };
  const zab = (n) => `${n} ${pl(n, "zabieg", "zabiegi", "zabiegów")}`;
  const prb = (n) => `${n} ${pl(n, "problem", "problemy", "problemów")}`;
  const str = (n) => `${n} ${pl(n, "strefa", "strefy", "stref")}`;
  const zone = (sex, id) => D[sex].find((z) => z.id === id);
  const tCount = (z) => new Set(z.problems.flatMap((p) => p.t)).size;
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ł/g, "l");
  const VIEWN = { f: "przód", b: "tył" };

  const trList = (codes, n = 4) =>
    `<div class="trs">${codes.map((c, i) => {
      const [name, g] = D.T[c], hc = c === "hc";
      return `<a class="tr${hc ? " tr--hc" : ""}${i >= n ? " is-x" : ""}" href="#${hc ? "hair-clinic" : "zabieg-" + c}"><span class="tr__n">${name}</span><span class="tr__g">${D.GROUPS[g]}</span>${hc ? ic.ext : ic.arrow}</a>`;
    }).join("")}</div>${codes.length > n ? `<button class="more" data-more data-n="${codes.length}">Pokaż wszystkie (${codes.length}) ${ic.plus}</button>` : ""}`;

  const acc = (problems, open = 0) =>
    `<div class="acc2">${problems.map((p, i) =>
      `<div class="acc2__i${i === open ? " is-open" : ""}" data-key="${p.key}"><button class="acc2__h" aria-expanded="${i === open}"><b>${p.name}</b><span>${zab(p.t.length)}</span>${ic.plus}</button><div class="acc2__b"><div><div class="acc2__in">${trList(p.t)}</div></div></div></div>`
    ).join("")}</div>`;

  const cta = (txt = "Nie wiesz, od czego zacząć? Dobierzemy zabieg na konsultacji.") =>
    `<div class="cta-note"><p>${txt}</p><a class="btn btn-primary" href="#konsultacja">Umów konsultację<span class="btn__ic">${ic.arrow}</span></a></div>`;

  const seg = (name, opts, cur, cls = "") =>
    `<div class="seg ${cls}" data-seg="${name}">${opts.map(([v, l]) => `<button type="button" data-val="${v}" aria-pressed="${v === cur}">${l}</button>`).join("")}</div>`;

  // wspólne: akordeon + „pokaż wszystkie”
  document.addEventListener("click", (e) => {
    const h = e.target.closest(".acc2__h");
    if (h) {
      const it = h.parentElement, open = !it.classList.contains("is-open");
      $$(".acc2__i", it.parentElement).forEach((x) => { x.classList.remove("is-open"); $(".acc2__h", x).setAttribute("aria-expanded", "false"); });
      if (open) { it.classList.add("is-open"); h.setAttribute("aria-expanded", "true"); }
    }
    const m = e.target.closest("[data-more]");
    if (m) {
      const t = m.previousElementSibling, all = t.classList.toggle("is-all");
      m.innerHTML = all ? `Pokaż mniej` : `Pokaż wszystkie (${m.dataset.n}) ${ic.plus}`;
    }
    const a = e.target.closest('a[href^="#"]');
    if (a && a.closest(".bm-stage")) e.preventDefault();
  });

  /* ═════════ A · Mapa z zoomem ═════════ */
  const A = { sex: "k", view: "f", zone: null, sub: null, open: 0 };
  const rootA = $("#vA");
  const SWAP = { dekolt: "klatka", klatka: "dekolt" };
  const inView = (id, view) => { const z = zone(A.sex, id); return z && (z.view === view || (view === "b" && (id === "wlosy" || id === "nogi"))); };

  function buildA() {
    const zs = D[A.sex];
    const probs = new Set(zs.flatMap((z) => z.problems.map((p) => p.key))).size;
    const trs = new Set(zs.flatMap((z) => z.problems.flatMap((p) => p.t))).size;
    const spots = zs.map((z, i) => {
      const [x, y] = F.SPOTS[A.sex][z.id];
      return `<div class="spot${x < 100 ? " is-left" : ""}" data-z="${z.id}" style="left:${(x / 200) * 100}%;top:${(y / 520) * 100}%;--d:${(i * 0.23).toFixed(2)}s"><button class="spot__b" aria-label="${z.name}"><span class="spot__l">${z.name}</span></button></div>`;
    }).join("");
    const fspots = D.FACE.filter(([id]) => F.FACE_SPOTS[id]).map(([id, name]) => {
      const [x, y] = F.FACE_SPOTS[id];
      return `<div class="spot spot--f is-hide${x < 100 ? " is-left" : ""}" data-sub="${id}" style="left:${(x / 200) * 100}%;top:${(y / 520) * 100}%"><button class="spot__b" aria-label="${name}"><span class="spot__l">${name}</span></button></div>`;
    }).join("");
    const pop = [["nogi", "cellulit"], ["wlosy", "wypadanie"], ["twarz", "przebarwienia"], ["pachy", "owlosienie"], ["brzuch", "rozstepy"], ["twarz", "podbrodek"]];
    rootA.innerHTML = `
    <div class="vA">
      <div class="vA__grid">
        <nav class="vA__list" aria-label="Strefy">
          <span class="caption">Strefy · ${A.sex === "k" ? "kobieta" : "mężczyzna"}</span>
          <div class="vA__zones">${zs.map((z) => `<button class="vA__z" data-z="${z.id}" aria-pressed="false">${z.name}<small>${z.problems.length}</small></button>`).join("")}</div>
        </nav>
        <div class="vA__stage">
          <div class="vA__top">${seg("sex", [["k", "Kobieta"], ["m", "Mężczyzna"]], A.sex)}<button class="vA__back" type="button">${ic.back}Cała sylwetka</button></div>
          <div class="vA__mchips">${zs.map((z) => `<button class="pill" data-z="${z.id}" aria-pressed="false">${z.name.split(" ")[0]}</button>`).join("")}</div>
          <div class="vA__cam"><div class="fig"><svg viewBox="0 0 200 520" aria-hidden="true">${F.svg(A.sex, A.view)}</svg></div>${spots}${fspots}</div>
          <p class="vA__hint">Wskaż punkt na sylwetce</p>
          <div class="vA__bottom">${seg("view", [["f", "Przód"], ["b", "Tył"]], A.view, "seg--soft vA__flipw")}</div>
        </div>
        <aside class="vA__panel" aria-live="polite">
          <div class="vA__sheet-h"><i></i></div>
          <button class="vA__close" type="button" aria-label="Zamknij">${ic.close}</button>
          <div class="vA__pane"></div>
        </aside>
      </div>
    </div>`;
    A.idle = `<div class="vA__idle">
        <span class="kicker">Mapa problemów</span>
        <h3 class="bm-h" style="font-size:clamp(40px,3.6cqi,62px)">Pokaż, co chcesz <em>poprawić</em></h3>
        <p class="body">Kliknij punkt na sylwetce albo nazwę strefy. Pokażemy problemy, z którymi pracujemy w tym miejscu, i zabiegi, które je rozwiązują.</p>
        <div class="vA__stats"><div><b>${zs.length}</b>stref</div><div><b>${probs}</b>${pl(probs, "problem", "problemy", "problemów")}</div><div><b>${trs}</b>zabiegów</div></div>
        <div><span class="caption" style="display:block;margin-bottom:10px">Szybki start</span><div class="vA__pop">${pop.filter(([z]) => zone(A.sex, z)).map(([z, k]) => `<button class="pill" data-go="${z}:${k}">${D.P[k]}</button>`).join("")}</div></div>
        <div style="margin-top:auto">${cta()}</div>
      </div>`;
    A.el = {
      root: $(".vA", rootA), stage: $(".vA__stage", rootA), cam: $(".vA__cam", rootA), fig: $(".fig", rootA),
      pane: $(".vA__pane", rootA)
    };
    paintA(true);
    new ResizeObserver(() => layoutA()).observe(A.el.stage);
  }

  function layoutA() {
    const { stage, cam, root } = A.el;
    const W = stage.clientWidth, H = stage.clientHeight;
    if (!W || !H) return;
    const mobile = root.clientWidth <= 760;
    const figH = Math.min(H * (mobile ? 0.76 : 0.86), 900), figW = (figH * 200) / 520, k = figH / 520;
    cam.style.width = figW + "px"; cam.style.height = figH + "px";
    let s = 1, tx = (W - figW) / 2, ty = (H - figH) / 2 + (mobile ? 26 : 4);
    if (A.zone) {
      const [x, y, s0] = F.SPOTS[A.sex][A.zone];
      const top = mobile ? 104 : 0, bot = mobile ? H * 0.6 : 0;
      s = mobile ? Math.max(1.2, s0 * 0.62) : s0;
      if (A.zone === "nogi" && A.view === "b") s = mobile ? 1.1 : 1.5;
      const fx = W / 2 + (mobile ? 0 : 0), fy = top + (H - top - bot) / 2;
      tx = fx - s * x * k; ty = fy - s * y * k;
    }
    cam.style.transform = `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${s})`;
    cam.style.setProperty("--inv", (1 / s).toFixed(4));
  }

  function paintA(first) {
    const r = A.el.root;
    r.classList.toggle("is-zoom", !!A.zone);
    A.el.stage.classList.toggle("is-face", A.zone === "twarz");
    $$(".spot[data-z]", r).forEach((s) => {
      const id = s.dataset.z, vis = inView(id, A.view);
      s.classList.toggle("is-hide", !vis || A.zone === "twarz");
      s.classList.toggle("is-sel", id === A.zone);
      s.classList.toggle("is-dim", !!A.zone && id !== A.zone);
    });
    $$(".spot[data-sub]", r).forEach((s) => {
      s.classList.toggle("is-hide", A.zone !== "twarz");
      s.classList.toggle("is-sel", s.dataset.sub === A.sub);
    });
    $$("[data-z].vA__z, .vA__mchips [data-z]", r).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.z === A.zone)));
    $$('[data-seg="view"] button', r).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.val === A.view)));
    // panel
    if (!A.zone) A.el.pane.innerHTML = A.idle;
    else {
      const z = zone(A.sex, A.zone);
      let ps = z.problems;
      if (z.id === "twarz" && A.sub) {
        const keys = D.FACE.find(([id]) => id === A.sub)[2];
        ps = ps.filter((p) => keys.includes(p.key));
      }
      const open = A.openKey ? Math.max(0, ps.findIndex((p) => p.key === A.openKey)) : 0;
      const subs = z.id === "twarz"
        ? `<div class="vA__subs"><button class="pill" data-sub="" aria-pressed="${!A.sub}">Wszystkie</button>${D.FACE.map(([id, n]) => `<button class="pill" data-sub="${id}" aria-pressed="${A.sub === id}">${n}</button>`).join("")}</div>`
        : "";
      A.el.pane.innerHTML = `
        <div>
          <span class="kicker">Strefa · ${VIEWN[z.view]}</span>
          <h3 class="bm-t" style="font-size:clamp(40px,3.8cqi,64px);margin-top:10px">${z.name}</h3>
          <p class="bm-meta" style="margin:8px 0 0">${prb(ps.length)} · ${zab(new Set(ps.flatMap((p) => p.t)).size)}</p>
        </div>
        ${subs}
        <div class="vA__scroll">${acc(ps, open)}</div>
        ${cta()}`;
    }
    if (!first) layoutA(); else requestAnimationFrame(layoutA);
  }

  function selectA(id, opts = {}) {
    if (!id) { A.zone = null; A.sub = null; A.openKey = null; $(".vA__panel", rootA).classList.remove("is-full"); return paintA(); }
    const z = zone(A.sex, id); if (!z) return;
    A.openKey = opts.key || null; A.sub = opts.sub || null;
    const needView = inView(id, A.view) ? A.view : z.view;
    if (needView !== A.view) flipA(needView, () => { A.zone = id; paintA(); });
    else { A.zone = id; paintA(); }
  }

  function flipA(view, then) {
    const fig = A.el.fig;
    fig.classList.remove("is-flip"); void fig.offsetWidth; fig.classList.add("is-flip");
    setTimeout(() => { A.view = view; $("svg", fig).innerHTML = F.svg(A.sex, A.view); if (then) then(); else paintA(); }, 330);
    setTimeout(() => fig.classList.remove("is-flip"), 720);
  }

  rootA.addEventListener("click", (e) => {
    const t = e.target;
    const sb = t.closest("[data-seg] button");
    if (sb) {
      const g = sb.parentElement.dataset.seg, v = sb.dataset.val;
      if (g === "sex" && v !== A.sex) {
        const keep = A.zone && (zone(v, A.zone) ? A.zone : SWAP[A.zone]);
        A.sex = v; A.zone = null; A.sub = null; buildA();
        if (keep) setTimeout(() => selectA(keep), 60);
      }
      if (g === "view" && v !== A.view) { A.zone = null; A.sub = null; paintA(); flipA(v); }
      return;
    }
    const sub = t.closest("[data-sub]");
    if (sub) { A.sub = sub.dataset.sub || null; A.openKey = null; return paintA(); }
    const go = t.closest("[data-go]");
    if (go) { const [z, k] = go.dataset.go.split(":"); const s = z === "twarz" ? (D.FACE.find(([, , ks]) => ks.includes(k)) || [])[0] : null; return selectA(z, { key: k, sub: s }); }
    const zb = t.closest("[data-z]");
    if (zb) return selectA(zb.dataset.z === A.zone ? null : zb.dataset.z);
    if (t.closest(".vA__back, .vA__close")) return selectA(null);
  });
  rootA.addEventListener("keydown", (e) => { if (e.key === "Escape") selectA(null); });
  // arkusz na telefonie: tap w uchwyt = pełna wysokość, przeciągnięcie w dół = zamknij
  let y0 = null;
  rootA.addEventListener("click", (e) => { if (e.target.closest(".vA__sheet-h")) $(".vA__panel", rootA).classList.toggle("is-full"); });
  rootA.addEventListener("touchstart", (e) => { if (e.target.closest(".vA__sheet-h, .vA__pane > div:first-child")) y0 = e.touches[0].clientY; }, { passive: true });
  rootA.addEventListener("touchend", (e) => {
    if (y0 == null) return; const dy = e.changedTouches[0].clientY - y0, p = $(".vA__panel", rootA); y0 = null;
    if (dy < -40) p.classList.add("is-full");
    else if (dy > 60) { if (p.classList.contains("is-full")) p.classList.remove("is-full"); else selectA(null); }
  });

  /* ═════════ B · Najpierw problem ═════════ */
  const ORDER = ["cellulit", "wypadanie", "przebarwienia", "owlosienie", "rozstepy", "zmarszczki", "blizny", "tradzik", "naczynka", "jedrnosc", "wiotkosc", "tluszcz", "podbrodek", "oczy", "owal", "pory", "objetosc", "blask", "suchosc", "oczyszczanie", "odmladzanie", "obrzeki", "cesarka"];
  const SYN = {
    cellulit: "pomaranczowa skorka cellulitis uda boczki tluszcz", wypadanie: "lysienie przerzedzenie zakola lysina", przebarwienia: "plamy melasma piegi slonce koloryt",
    owlosienie: "depilacja wloski zarost laser broda", rozstepy: "po ciazy", zmarszczki: "kurze lapki lwia zmarszczka mimiczne starzenie czolo",
    blizny: "potradzikowe szramy", tradzik: "pryszcze wypryski rozowaty rumien zaczerwienienie", naczynka: "pajaczki rumien popekane",
    jedrnosc: "ujedrnienie", wiotkosc: "zwiotczenie obwisla", tluszcz: "boczki oponka odchudzanie", podbrodek: "drugi podbrodek",
    oczy: "cienie worki wory pod oczami powieki", owal: "kontur zuchwa chomiki", pory: "zaskorniki", objetosc: "wolumen zapadniete policzki",
    blask: "szara zmeczona cera glow", suchosc: "nawilzenie przesuszona sucha", oczyszczanie: "zaskorniki", odmladzanie: "odmlodzenie anti-aging starzenie",
    obrzeki: "opuchniete ciezkie nogi woda limfa", cesarka: "cesarskie ciecie porod"
  };
  const B = { sex: "k", cat: "all", q: "", key: "cellulit", zone: null };
  const rootB = $("#vB");
  const aggr = (sex) => {
    const m = {};
    D[sex].forEach((z) => z.problems.forEach((p) => { (m[p.key] = m[p.key] || { key: p.key, name: D.P[p.key], zones: [] }).zones.push({ z, p }); }));
    return ORDER.filter((k) => m[k]).map((k) => m[k]);
  };
  const mini = (sex, view, on, sel) => {
    const dots = D[sex].filter((z) => z.view === view || (view === "b" && z.id === "nogi")).map((z) => {
      const [x, y] = F.SPOTS[sex][z.id];
      return `<i class="mini__dot${on.includes(z.id) ? " is-on" : ""}${z.id === sel ? " is-sel" : ""}" style="left:${(x / 200) * 100}%;top:${(y / 520) * 100}%"></i>`;
    }).join("");
    return `<div class="mini" style="height:100%;aspect-ratio:200/520;flex:none"><svg viewBox="0 0 200 520" aria-hidden="true">${F.svg(sex, view)}</svg>${dots}</div>`;
  };

  function buildB() {
    rootB.innerHTML = `
    <div class="vB">
      <div class="vB__head">
        <div><span class="kicker">Problemy i wskazania</span><h3 class="bm-h" style="margin-top:12px">Co chcesz <em>poprawić</em>?</h3></div>
        ${seg("sex", [["k", "Dla kobiet"], ["m", "Dla mężczyzn"]], B.sex, "seg--soft")}
        <label class="vB__search">${ic.search}<input type="search" placeholder="Wpisz po swojemu: „pajączki”, „boczki”, „wory pod oczami”…" aria-label="Szukaj problemu lub zabiegu"></label>
        <div class="vB__filters">${seg("cat", [["all", "Wszystko"], ["twarz", "Twarz i szyja"], ["cialo", "Ciało"], ["wlosy", "Włosy"]], B.cat)}<span class="bm-meta" data-count></span></div>
      </div>
      <div class="vB__grid">
        <div><div class="vB__chips" role="listbox" aria-label="Problemy"></div><p class="vB__empty" hidden>Nie mamy tego w spisie — <a href="#konsultacja" style="color:var(--accent-text);text-decoration:underline">zapytaj nas</a>, często to kwestia nazwy.</p></div>
        <article class="vB__res" aria-live="polite"></article>
      </div>
    </div>`;
    $("input", rootB).addEventListener("input", (e) => { B.q = e.target.value; chipsB(); });
    chipsB(); resB();
  }
  function chipsB() {
    const list = aggr(B.sex), q = norm(B.q.trim());
    let n = 0;
    $(".vB__chips", rootB).innerHTML = list.map((p) => {
      const cats = new Set(p.zones.map(({ z }) => D.cat(z.id)));
      const hay = norm(p.name + " " + (SYN[p.key] || "") + " " + p.zones.map(({ p: pp }) => pp.t.map((c) => D.T[c][0]).join(" ")).join(" "));
      const vis = (B.cat === "all" || cats.has(B.cat)) && (!q || q.split(/\s+/).every((w) => hay.includes(w)));
      if (vis) n++;
      return `<button class="pill" data-key="${p.key}" role="option" aria-pressed="${p.key === B.key}" ${vis ? "" : "hidden"}>${p.name}<small>${p.zones.length > 1 ? str(p.zones.length) : p.zones[0].z.name.split(" ")[0].toLowerCase()}</small></button>`;
    }).join("");
    $(".vB__empty", rootB).hidden = n > 0;
    $("[data-count]", rootB).textContent = `${prb(n)}`;
  }
  function resB() {
    const p = aggr(B.sex).find((x) => x.key === B.key) || aggr(B.sex)[0];
    B.key = p.key;
    const sel = p.zones.find(({ z }) => z.id === B.zone) || p.zones[0];
    B.zone = sel.z.id;
    const groups = {};
    sel.p.t.forEach((c) => (groups[D.T[c][1]] = groups[D.T[c][1]] || []).push(c));
    const on = p.zones.map(({ z }) => z.id);
    $(".vB__res", rootB).innerHTML = `
      <div class="vB__rhead">
        <div><span class="kicker">Problem</span><h3 class="bm-t" style="font-size:clamp(38px,3.6cqi,60px);margin-top:10px">${p.name}</h3><p class="bm-meta" style="margin:8px 0 0">${str(p.zones.length)} · ${zab(sel.p.t.length)} w strefie: ${sel.z.name.toLowerCase()}</p></div>
        <div class="vB__duo">${mini(B.sex, "f", on, B.zone)}${mini(B.sex, "b", on, B.zone)}</div>
      </div>
      ${p.zones.length > 1 ? `<div><span class="caption" style="display:block;margin-bottom:8px">Gdzie?</span><div class="vB__zones">${p.zones.map(({ z }) => `<button class="pill" data-zone="${z.id}" aria-pressed="${z.id === B.zone}">${z.name}</button>`).join("")}</div></div>` : ""}
      <div>${Object.keys(D.GROUPS).filter((g) => groups[g]).map((g) => `<div class="vB__grp"><span class="caption">${D.GROUPS[g]} · ${groups[g].length}</span>${trList(groups[g], 99)}</div>`).join("")}</div>
      ${cta("Nie wiesz, który zabieg wybrać? Dobierzemy go na konsultacji.")}`;
  }
  rootB.addEventListener("click", (e) => {
    const sb = e.target.closest("[data-seg] button");
    if (sb) {
      const g = sb.parentElement.dataset.seg;
      $$("button", sb.parentElement).forEach((b) => b.setAttribute("aria-pressed", String(b === sb)));
      if (g === "sex") { B.sex = sb.dataset.val; B.zone = SWAP[B.zone] || B.zone; chipsB(); resB(); }
      if (g === "cat") { B.cat = sb.dataset.val; chipsB(); }
      return;
    }
    const c = e.target.closest(".vB__chips [data-key]");
    if (c) {
      B.key = c.dataset.key; B.zone = null;
      $$(".vB__chips [data-key]", rootB).forEach((b) => b.setAttribute("aria-pressed", String(b === c)));
      resB();
      const r = $(".vB__res", rootB), rect = r.getBoundingClientRect();
      if (rect.top > innerHeight * 0.7 || rect.top < 0) r.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    const z = e.target.closest("[data-zone]");
    if (z) { B.zone = z.dataset.zone; resB(); }
  });

  /* ═════════ C · Kreator ═════════ */
  const C = { step: 1, sex: null, zone: null, key: null, dir: 1 };
  const rootC = $("#vC");
  const tileSvg = (sex, z) => {
    const [x, y, s] = F.SPOTS[sex][z.id], w = 250 / s;
    return `<svg viewBox="${(x - w / 2).toFixed(1)} ${(y - w / 2).toFixed(1)} ${w.toFixed(1)} ${w.toFixed(1)}" aria-hidden="true">${F.svg(sex, z.view)}</svg><i class="tile2__dot"></i>`;
  };
  function renderC() {
    const steps = [["Dla kogo", C.sex && (C.sex === "k" ? "Kobieta" : "Mężczyzna")], ["Obszar", C.zone && zone(C.sex, C.zone).name], ["Problem", C.key && D.P[C.key]], ["Propozycje", ""]];
    let q = "", body = "";
    if (C.step === 1) {
      q = `<h3 class="bm-h">Dla kogo <em>szukasz</em>?</h3>`;
      body = `<div class="vC__who">
        <button class="who" data-sex="k"><img src="${IMG("kosmetologia")}" alt="" loading="lazy"><span>Kobieta<small>${D.k.length} stref ciała i twarzy</small></span></button>
        <button class="who" data-sex="m"><img src="${IMG("panowie-twarz")}" alt="" loading="lazy"><span>Mężczyzna<small>${D.m.length} stref, także zarost i klatka</small></span></button>
      </div>`;
    } else if (C.step === 2) {
      q = `<h3 class="bm-h">Który <em>obszar</em>?</h3><span class="bm-meta">Wybierz jeden — kolejny dodasz na konsultacji</span>`;
      body = `<div class="vC__tiles">${D[C.sex].map((z) => `<button class="tile2" data-zone="${z.id}"><span class="tile2__fig">${tileSvg(C.sex, z)}</span><b>${z.name}</b><small>${prb(z.problems.length)}</small></button>`).join("")}</div>`;
    } else if (C.step === 3) {
      const z = zone(C.sex, C.zone);
      q = `<div><span class="kicker">${z.name}</span><h3 class="bm-h" style="margin-top:10px">Co chcesz <em>poprawić</em>?</h3></div>`;
      body = `<div class="vC__probs">${z.problems.map((p) => `<button class="prob" data-key="${p.key}"><b>${p.name}</b><small>${zab(p.t.length)}</small>${ic.chev}</button>`).join("")}</div>`;
    } else {
      const z = zone(C.sex, C.zone), p = z.problems.find((x) => x.key === C.key);
      const top = p.t.slice(0, 3), rest = p.t.slice(3);
      q = `<div><span class="kicker">${z.name} · ${p.name}</span><h3 class="bm-h" style="margin-top:10px">Na start <em>proponujemy</em></h3></div>`;
      body = `<div class="vC__res">
        <div class="vC__cards">${top.map((c, i) => { const [n, g, img] = D.T[c]; return `<a class="tcard" href="#zabieg-${c}"><img src="${IMG(img)}" alt="" loading="lazy"><div><i>${i + 1}</i><b>${n}</b><small>${D.GROUPS[g]}</small></div></a>`; }).join("")}</div>
        ${rest.length ? `<div><span class="caption" style="display:block;margin-bottom:10px">Inne możliwości · ${rest.length}</span><div class="vC__rest">${rest.map((c) => `<a class="pill" href="#zabieg-${c}">${D.T[c][0]}</a>`).join("")}</div></div>` : ""}
        <p class="disclaim">Ostateczny plan dobiera specjalistka po rozmowie i ocenie skóry — często łączymy 2–3 metody.</p>
        <div class="cta-row"><a class="btn btn-primary" href="#konsultacja">Umów konsultację<span class="btn__ic">${ic.arrow}</span></a><button class="btn btn-ghost btn--noic" data-restart>Zacznij od nowa</button></div>
      </div>`;
    }
    rootC.innerHTML = `
    <div class="vC">
      <aside class="vC__side">
        <span class="kicker" style="color:var(--on-image-accent)">Kreator zabiegu</span>
        <h3 class="bm-h">Dobierz zabieg w <em>4</em> krokach</h3>
        <p>Dla osób, które nie znają nazw zabiegów. Każda ścieżka kończy się propozycją i zapisem na konsultację.</p>
        <ol class="vC__steps">${steps.map(([l, v], i) => { const n = i + 1, cls = n === C.step ? "is-cur" : n < C.step ? "is-done" : ""; return `<li><button class="vC__st ${cls}" ${n < C.step ? `data-go="${n}"` : "disabled"}><i>${n < C.step ? "✓" : n}</i><b>${l}</b><span>${v || ""}</span></button></li>`; }).join("")}</ol>
        <p class="vC__note">Lookdev: „propozycje na start” = pierwsze 3 zabiegi ze starej listy. Docelowo wskazuje je salon dla każdego problemu.</p>
      </aside>
      <div class="vC__main">
        <div class="vC__mtop"><button class="vC__mback" data-go="${C.step - 1}" ${C.step === 1 ? "hidden" : ""}>${ic.back}Wstecz</button><span class="caption">Krok ${C.step} z 4</span></div>
        <div class="vC__bar"><i style="width:${C.step * 25}%"></i></div>
        <div class="vC__body${C.dir < 0 ? " is-backward" : ""}"><div class="vC__q">${q}</div><div style="margin-top:22px">${body}</div></div>
      </div>
    </div>`;
  }
  const goC = (n) => { C.dir = n < C.step ? -1 : 1; C.step = n; renderC(); };
  rootC.addEventListener("click", (e) => {
    const t = e.target;
    const s = t.closest("[data-sex]"); if (s) { C.sex = s.dataset.sex; C.zone = C.key = null; return goC(2); }
    const z = t.closest("[data-zone]"); if (z) { C.zone = z.dataset.zone; C.key = null; return goC(3); }
    const k = t.closest("[data-key]"); if (k) { C.key = k.dataset.key; return goC(4); }
    const g = t.closest("[data-go]"); if (g && +g.dataset.go >= 1) return goC(+g.dataset.go);
    if (t.closest("[data-restart]")) { C.sex = C.zone = C.key = null; return goC(1); }
  });

  /* ═════════ D · Indeks redakcyjny ═════════ */
  const SHORT = { wlosy: "Włosy", twarz: "Twarz", szyja: "Szyja", dekolt: "Dekolt", klatka: "Klatka", dlonie: "Dłonie", pachy: "Pachy", brzuch: "Brzuch", intymne: "Intymne", posladki: "Pośladki", nogi: "Nogi" };
  const Dd = { sex: "k", zone: "twarz" };
  const rootD = $("#vD");
  function buildD() {
    rootD.innerHTML = `
    <div class="vD">
      <div class="vD__head"><div><span class="kicker">Indeks stref</span><h3 class="bm-h" style="margin-top:12px">Od czego <em>zaczynamy</em>?</h3></div>${seg("sex", [["k", "Ona"], ["m", "On"]], Dd.sex)}</div>
      <div class="vD__grid">
        <nav class="vD__idx" aria-label="Strefy">${D[Dd.sex].map((z) => `<button class="vD__z" data-z="${z.id}" aria-pressed="${z.id === Dd.zone}">${SHORT[z.id]}<sup>${z.problems.length}</sup></button>`).join("")}</nav>
        <div class="vD__photo"><img src="" alt=""><div class="vD__cap"><small></small><b></b></div></div>
        <div class="vD__list" aria-live="polite"></div>
      </div>
    </div>`;
    showD(Dd.zone, true); listD();
  }
  function showD(id) {
    const z = zone(Dd.sex, id), box = $(".vD__photo", rootD), src = IMG(z.still);
    const cur = $("img:not(.is-old)", box);
    if (cur && cur.getAttribute("src") === src) { capD(z); return; }
    const img = new Image(); img.alt = ""; img.src = src; img.classList.add("is-old");
    box.insertBefore(img, $(".vD__cap", box));
    requestAnimationFrame(() => requestAnimationFrame(() => img.classList.remove("is-old")));
    if (cur) { cur.classList.add("is-old"); setTimeout(() => cur.remove(), 700); }
    capD(z);
  }
  const capD = (z) => { $(".vD__cap small", rootD).textContent = `${prb(z.problems.length)} · ${zab(tCount(z))}`; $(".vD__cap b", rootD).textContent = z.name; };
  function listD() {
    const z = zone(Dd.sex, Dd.zone);
    $(".vD__list", rootD).innerHTML = acc(z.problems, 0) + cta();
    $$(".vD__z", rootD).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.z === Dd.zone)));
  }
  rootD.addEventListener("click", (e) => {
    const sb = e.target.closest("[data-seg] button");
    if (sb) { Dd.sex = sb.dataset.val; if (!zone(Dd.sex, Dd.zone)) Dd.zone = SWAP[Dd.zone] || "twarz"; return buildD(); }
    const z = e.target.closest(".vD__z");
    if (z) { Dd.zone = z.dataset.z; showD(Dd.zone); listD(); if (matchMedia("(pointer:coarse)").matches || rootD.clientWidth < 640) z.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" }); }
  });
  rootD.addEventListener("mouseover", (e) => { const z = e.target.closest(".vD__z"); if (z && matchMedia("(hover:hover)").matches) showD(z.dataset.z); });
  rootD.addEventListener("mouseleave", () => showD(Dd.zone), true);
  rootD.addEventListener("mouseout", (e) => { if (e.target.closest(".vD__idx") && !e.relatedTarget?.closest?.(".vD__idx")) showD(Dd.zone); });

  /* ═════════ opisy wariantów + przełączniki strony ═════════ */
  const ABOUT = {
    A: ["Mapa z zoomem", "Sylwetka w linii marki. Klik w punkt — kamera najeżdża na strefę, obok wysuwa się lista problemów i zabiegów. Twarz ma drugi poziom: czoło, oczy, policzki, strefa T, owal.",
      ["Kobieta / mężczyzna, przód / tył (pośladki)", "Lista stref obok — do wyboru bez celowania w punkt", "Telefon: arkusz od dołu, sylwetka zostaje nad nim"],
      ["Najmocniejszy efekt, „pokaż palcem”", "Zoom rozwiązuje 15 problemów twarzy"], ["Ilustracja wymaga dopracowania", "Wolniejszy dla kogoś, kto zna nazwę problemu"]],
    B: ["Najpierw problem", "Odwrócona logika: klientka wybiera problem (albo wpisuje po swojemu), a mała sylwetka pokazuje, gdzie z nim pracujemy. Zabiegi pogrupowane po metodzie.",
      ["Wyszukiwarka rozumie potoczne słowa", "Filtr: twarz / ciało / włosy", "Ten sam problem w kilku strefach — przełącznik „Gdzie?”"],
      ["Najszybsze znalezienie, świetne na telefonie", "Dobre pod SEO (podstrona na problem)"], ["Mniej efektowne", "Potrzebna dobra lista synonimów"]],
    C: ["Kreator 4 kroków", "Prowadzi za rękę: dla kogo → obszar → problem → 3 propozycje na start i zapis na konsultację. Kafelki obszarów to wycinki tej samej sylwetki.",
      ["Pasek postępu i powrót do każdego kroku", "Wynik: 3 karty ze zdjęciami + reszta jako lista", "Łatwo dodać formularz / Booksy na końcu"],
      ["Najlepszy do pozyskania kontaktu", "Zero przytłoczenia — jedna decyzja na ekran"], ["Więcej kliknięć", "Wymaga od salonu wyboru top 3"]],
    D: ["Indeks redakcyjny", "Bez manekina: wielkie nazwy stref jak spis treści magazynu. Najechanie podmienia zdjęcie z salonu, klik otwiera listę problemów.",
      ["Typografia marki (Archivo zwężone)", "Zdjęcie strefy z materiałów salonu", "Telefon: przewijany pasek nazw + zdjęcie + lista"],
      ["Najbardziej „premium” i spójny z resztą strony", "Najprostszy w budowie"], ["Potrzebne zdjęcia każdej strefy", "Mniej intuicyjny niż sylwetka"]]
  };
  function about(v) {
    const [t, d, how, plus, minus] = ABOUT[v];
    $("#about").innerHTML = `
      <div><span class="caption">Wariant ${v}</span><h3>${t}</h3><p>${d}</p></div>
      <div><span class="caption">Jak działa</span><ul>${how.map((x) => `<li>${x}</li>`).join("")}</ul></div>
      <div><span class="caption">Plusy / minusy</span><ul>${plus.map((x) => `<li class="plus"><span style="color:var(--ink-2)">${x}</span></li>`).join("")}${minus.map((x) => `<li class="minus"><span style="color:var(--ink-2)">${x}</span></li>`).join("")}</ul></div>`;
  }
  $$(".bm-tab").forEach((b) => b.addEventListener("click", () => {
    $$(".bm-tab").forEach((x) => x.setAttribute("aria-selected", String(x === b)));
    $$(".bm-v").forEach((s) => s.classList.toggle("is-on", s.dataset.v === b.dataset.v));
    about(b.dataset.v); history.replaceState(null, "", "#" + b.dataset.v + ($("#stage").classList.contains("is-phone") ? "-tel" : ""));
    if (b.dataset.v === "A") layoutA();
  }));
  $$(".bm-dev button").forEach((b) => b.addEventListener("click", () => {
    $$(".bm-dev button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    $("#stage").classList.toggle("is-phone", b.dataset.dev === "phone");
    const v = $(".bm-tab[aria-selected=true]").dataset.v;
    history.replaceState(null, "", "#" + v + (b.dataset.dev === "phone" ? "-tel" : ""));
  }));

  buildA(); buildB(); renderC(); buildD(); about("A");
  // #B, #C-tel … — wejście prosto w wariant (też dla zrzutów)
  const h = location.hash.slice(1).split("-");
  if (/^[A-D]$/.test(h[0])) $(`.bm-tab[data-v="${h[0]}"]`).click();
  if (h[1] === "tel") $('.bm-dev [data-dev="phone"]').click();
  window.__bm = { A, selectA, B, C, goC, Dd };
})();
