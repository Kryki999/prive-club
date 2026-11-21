// @ts-nocheck
/* Panel diagnostyczny wydajności — ładuje się TYLKO z ?perf w adresie (np. https://…vercel.app/?perf).
   1) Licznik klatek: ile klatek „wypadło” podczas przewijania, osobno dla każdej sekcji strony.
   2) Przełączniki, które na żywo wyłączają kolejne grupy efektów — żeby na prawdziwym telefonie sprawdzić,
      który z nich odpowiada za klatkowanie. Wybór zapamiętuje się w przeglądarce (localStorage). */

const TOGGLES: [string, string][] = [
  ["novideo", "Bez wideo"],
  ["nosticky", "Panele bez nachodzenia"],
  ["nosda", "Bez animacji scrolla (zoom hero, kadr, cofanie paneli)"],
  ["nosweep", "Bez zapalania napisu „rozmowy”"],
  ["nomarquee", "Pasek rolek stoi"],
  ["noround", "Bez zaokrągleń (wszystkich)"],
  ["nopanelround", "Panele bez zaokrągleń"],
  ["noshadow", "Bez cieni i filtrów"],
  ["nogradtext", "Bez fade’u w tekście"],
  ["nofixed", "Bez nagłówka, dolnego paska i kafelka promocji"],
  ["noimg", "Bez zdjęć"],
];

const CSS = `
#pdbg{position:fixed;z-index:2147483647;left:6px;top:6px;max-width:min(330px,calc(100vw - 12px));font:600 11px/1.35 ui-monospace,Menlo,monospace;color:#fff;background:rgba(12,6,10,.88);border-radius:10px;padding:8px 10px;pointer-events:none;contain:layout paint}
#pdbg label,#pdbg button,#pdbg [data-tog]{pointer-events:auto}
#pdbg b{color:#ff8fb8}#pdbg .row{display:flex;justify-content:space-between;gap:10px}
#pdbg label{display:flex;gap:6px;align-items:center;padding:3px 0;font-weight:500}
#pdbg button{font:inherit;color:#fff;background:#751f5e;border:0;border-radius:6px;padding:4px 8px;margin:6px 6px 0 0}
#pdbg .secs{margin-top:6px;max-height:34vh;overflow:auto}
#pdbg.min .body{display:none}
html.dbg-novideo video{display:none!important}
html.dbg-nosticky .stack>.panel{position:relative!important;top:auto!important;animation:none!important;transform:none!important}
html.dbg-nosticky .panel__dim{display:none!important}
html.dbg-nosweep .say__text .wd{-webkit-mask-image:none!important;mask-image:none!important}
html.dbg-noround *{border-radius:0!important}
html.dbg-nopanelround .stack>.panel,html.dbg-nopanelround .panel__dim{border-radius:0!important}
html.dbg-noshadow *{box-shadow:none!important;text-shadow:none!important;filter:none!important}
html.dbg-nogradtext em,html.dbg-nogradtext .pl{background:none!important;-webkit-text-fill-color:currentColor!important}
html.dbg-nofixed .nv,html.dbg-nofixed .mobile-cta--fixed,html.dbg-nofixed .fab,html.dbg-nofixed .note{display:none!important}
html.dbg-noimg img{display:none!important}
`;

export function initPerfDebug() {
  if (window.__pdbg) return;
  window.__pdbg = true;
  const html = document.documentElement;
  const st = document.createElement("style"); st.textContent = CSS; document.head.append(st);

  const saved = new Set(JSON.parse(localStorage.getItem("pdbg") || "[]"));
  const realPlay = HTMLMediaElement.prototype.play;
  const apply = () => {
    TOGGLES.forEach(([k]) => html.classList.toggle("dbg-" + k, saved.has(k)));
    // wideo: zatrzymane i zablokowane
    HTMLMediaElement.prototype.play = saved.has("novideo") ? function () { this.pause(); return Promise.resolve(); } : realPlay;
    document.querySelectorAll("video").forEach((v) => { if (saved.has("novideo")) v.pause(); });
    // animacje scrolla: zdjęcie klasy włącza też zapasowy JS? nie — efekty po prostu znikają (czysty test)
    if (saved.has("nosda")) html.classList.remove("sda"); else if (window.__sdaWas) html.classList.add("sda");
    document.querySelectorAll("[data-fly-track]").forEach((t) => t.getAnimations().forEach((a) => (saved.has("nomarquee") ? a.pause() : a.play())));
    localStorage.setItem("pdbg", JSON.stringify([...saved]));
  };
  window.__sdaWas = html.classList.contains("sda");

  // ── panel ──
  const box = document.createElement("div"); box.id = "pdbg"; box.className = "min"; // zwinięty: nie zasłania strony
  box.innerHTML = `<div class="row"><span>FPS <b data-fps>–</b></span><span>wypadło <b data-drop>–</b></span><span data-hz></span><span data-tog style="cursor:pointer;padding:0 4px">☰</span></div>
  <div class="body"><div class="secs" data-secs></div>
  <div>${TOGGLES.map(([k, t]) => `<label><input type="checkbox" data-k="${k}"${saved.has(k) ? " checked" : ""}> ${t}</label>`).join("")}</div>
  <button data-reset>Wyzeruj licznik</button><button data-off>Wszystko włącz</button></div>`;
  document.body.append(box);
  box.querySelector("[data-tog]").onclick = () => box.classList.toggle("min");
  box.addEventListener("change", (e) => { const k = e.target.dataset.k; if (!k) return; e.target.checked ? saved.add(k) : saved.delete(k); apply(); reset(); });
  box.querySelector("[data-off]").onclick = () => { saved.clear(); box.querySelectorAll("input").forEach((i) => (i.checked = false)); apply(); reset(); };
  box.querySelector("[data-reset]").onclick = () => reset();
  apply();

  // ── pomiar ──
  const ivs = [];
  let last = 0, scrollT = 0, frames = 0, drops = 0, per = {}, refresh = 16.7;
  const reset = () => { frames = 0; drops = 0; per = {}; };
  addEventListener("scroll", () => (scrollT = performance.now()), { passive: true });
  addEventListener("touchmove", () => (scrollT = performance.now()), { passive: true });
  // sekcja na środku ekranu — po położeniu (nie po elemencie pod palcem: rozwinięty panel zasłaniałby środek)
  const cands = [...document.querySelectorAll("main > section, main > div > section, [data-panel], footer")];
  const secName = () => {
    const y = innerHeight / 2;
    let best = null, bh = Infinity;
    for (const s of cands) { const r = s.getBoundingClientRect(); if (r.top <= y && r.bottom >= y && r.height < bh) { best = s; bh = r.height; } }
    if (!best) return "?";
    return best.id || (best.className && String(best.className).split(" ")[0]) || best.tagName.toLowerCase();
  };
  let sec = "?", secT = 0;
  const loop = (t) => {
    if (last) {
      const dt = t - last;
      ivs.push(dt); if (ivs.length > 240) ivs.shift();
      if (t - scrollT < 160) {
        if (t - secT > 250) { sec = secName(); secT = t; }
        const p = (per[sec] ||= { f: 0, d: 0, worst: 0 });
        const missed = Math.max(0, Math.round(dt / refresh) - 1);
        frames += 1 + missed; drops += missed; p.f += 1 + missed; p.d += missed; p.worst = Math.max(p.worst, dt);
      }
    }
    last = t; requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  setInterval(() => {
    if (ivs.length > 30) { const s = [...ivs].sort((a, b) => a - b); refresh = Math.max(6, s[Math.floor(s.length * 0.25)]); }
    const recent = ivs.slice(-60), avg = recent.reduce((a, b) => a + b, 0) / Math.max(1, recent.length);
    box.querySelector("[data-fps]").textContent = avg ? Math.round(1000 / avg) : "–";
    box.querySelector("[data-hz]").textContent = Math.round(1000 / refresh) + " Hz";
    box.querySelector("[data-drop]").textContent = frames ? `${drops}/${frames} (${Math.round((drops / frames) * 100)}%)` : "–";
    box.querySelector("[data-secs]").innerHTML = Object.entries(per).sort((a, b) => b[1].d - a[1].d).slice(0, 10)
      .map(([k, v]) => `<div class="row"><span>${k}</span><span>${v.d}/${v.f} · max ${Math.round(v.worst)}ms</span></div>`).join("");
  }, 300);
}
