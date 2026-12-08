// @ts-nocheck — zachowania strony przeniesione 1:1 z lookdevu (vanilla DOM). Do stopniowego rozbicia na hooki/komponenty.
import { MEDIA } from "@/data/media";
import { REEL_DESC, REEL_INFO, REEL_OFFER, REEL_PAGE } from "@/data/home";
declare global { interface Window { __priveKit?: boolean } }

/* Privé — zachowania lookdevu. Bez bibliotek, działa z file://.
   W Next.js każdy blok = osobny hook/komponent kliencki.
   v0.2: bloki 0 i 9–17 = flow inspirowany ploy.ai (rolki, sceny scrollowe, akordeon, lightbox, stopka). */

/* Prawdziwe wideo: mapa materiałów jest w media.js (window.PRIVE_MEDIA = { scenes, reels }).
   Wartość = ścieżka albo { loop, full, poster }. Brak wpisu = zostaje placeholder. */

export function initKit(): void {
  if (window.__priveKit) return; // jedna inicjalizacja na załadowanie strony (StrictMode woła efekty dwa razy)
  window.__priveKit = true;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const render = new URLSearchParams(location.search).has("render");
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  if (render) document.documentElement.classList.add("is-render");
  const still = reduce || render;
  // Na telefonie pasek adresu przeglądarki chowa się i wraca przy zmianie kierunku przewijania — to też jest „resize”.
  // Przeliczanie układu (przyklejenie paneli, pomiary) przy każdym takim drgnięciu dawało szarpnięcie, więc
  // na ekranach dotykowych reagujemy tylko na zmianę szerokości (obrót) albo dużą zmianę wysokości.
  const touchUI = matchMedia("(pointer: coarse)").matches;
  let rzW = innerWidth, rzH = innerHeight;
  const rzFns = [];
  addEventListener("resize", () => {
    const w = innerWidth, h = innerHeight;
    if (touchUI && w === rzW && Math.abs(h - rzH) < 160) return;
    rzW = w; rzH = h; rzFns.forEach((f) => f());
  });
  const onLayoutResize = (f) => rzFns.push(f);

  /* 0. Podmiana placeholderów na prawdziwe wideo (przed autoplayem z bloku 4)
     Wydajność (pomiar na telefonie: wyłączenie wideo zmniejszało gubione klatki o połowę): film w tle to zwykle
     sam PLAKAT (zwykły obrazek). Element <video> dostaje plik i dekoder tylko wtedy, gdy ma akurat grać (blok 4),
     a po zatrzymaniu oddaje plik z powrotem — dekoder i pamięć karty graficznej są wolne, a obok nie stoi kilkanaście
     „uśpionych” warstw wideo przesuwanych przy każdym ruchu strony. */
  const mountVideo = (host, entry, opts = {}) => {
    if (!host || !entry) return null;
    const e = typeof entry === "string" ? { loop: entry } : entry;
    const small = matchMedia("(max-width: 900px)").matches;
    const src = opts.sound ? (e.full || e.loop) : (small && e.loopM) || e.loop;
    if (!src) return null;
    const v = document.createElement("video");
    v.muted = !opts.sound; v.loop = !opts.sound; v.playsInline = true;
    v.addEventListener("error", () => v.remove());
    const ph = host.querySelector(".ph");
    if (opts.sound) {
      v.className = "media"; v.preload = "auto"; v.autoplay = true; if (e.poster) v.poster = e.poster;
      ph ? ph.after(v) : host.prepend(v);
      v.src = src;
      return v;
    }
    const poster = (small && e.posterM) || e.poster;
    v.className = "media media--vid"; v.preload = "none"; v.setAttribute("data-autoplay", ""); v.dataset.src = src;
    let at = ph;
    if (poster) {
      const img = document.createElement("img");
      img.className = "media media--poster"; img.alt = ""; img.decoding = "async";
      img.loading = host.getBoundingClientRect().top < innerHeight * 1.2 ? "eager" : "lazy";
      img.src = poster;
      ph ? ph.after(img) : host.prepend(img); at = img;
    }
    at ? at.after(v) : host.prepend(v);
    return v;
  };
  const SC = MEDIA.scenes || {}, RL = MEDIA.reels || {};
  $$("[data-media]").forEach((el) => mountVideo(el, SC[el.dataset.media]));
  // Rolki (pasek, panele) grają same, gdy są widoczne. Karty (filary, kategorie, realizacje) pokazują wybrany kadr,
  // a pętla rusza dopiero po najechaniu myszką — zasada „jeden ruchomy element na ekran”. Na dotyku zostaje samo zdjęcie.
  $$("a.reel[data-title]").forEach((r) => mountVideo(r, RL[r.dataset.title]));
  const mountHover = (host, entry, opts = {}) => {
    if (!host || !entry) return;
    const e = typeof entry === "string" ? { loop: entry } : entry;
    const still = e.still || e.poster;
    if (still) {
      const img = document.createElement("img");
      img.className = "media media--still"; img.src = still; img.alt = ""; img.loading = "lazy"; img.decoding = "async";
      const ph = host.querySelector(".ph"); ph ? ph.after(img) : host.prepend(img);
    }
    if (!fine || reduce || !e.loop || opts.still) return;
    const v = document.createElement("video");
    v.className = "media media--hover"; v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none";
    v.addEventListener("error", () => v.remove());
    (host.querySelector(".media--still") || host.querySelector(".ph") || host.firstChild).after(v);
    let src = false;
    host.addEventListener("mouseenter", () => {
      if (!src) { v.src = e.loop; src = true; }
      v.play().then(() => host.classList.add("is-hover-play")).catch(() => {});
    });
    host.addEventListener("mouseleave", () => { host.classList.remove("is-hover-play"); v.pause(); try { v.currentTime = 0; } catch (_) {} });
  };
  $$("a.vid[data-title], a.wcard[data-title]").forEach((r) => mountHover(r, RL[r.dataset.title]));
  // karty zabiegów w panelach (01 Włosy, 02 Twarz, 03 Ciało, Dla panów): same zdjęcia — wideo ma tylko czwarta karta (rolka)
  $$("a.vcard[data-title]").forEach((r) => mountHover(r, RL[r.dataset.title], { still: true }));

  /* 0b. Pasek latających rolek: klonujemy zestaw, aż pokryje szerokość ekranu + zapas */
  const fly = $("[data-fly]");
  const flyTrack = fly && $("[data-fly-track]", fly);
  const flySet = flyTrack ? [...flyTrack.children] : [];
  if (flyTrack && !still) {
    const setW0 = flyTrack.scrollWidth;
    let guard = 0;
    while (flyTrack.scrollWidth < setW0 + Math.max(innerWidth, 1600) * 1.2 && guard < 6) {
      flySet.forEach((el) => {
        const c = el.cloneNode(true);
        c.setAttribute("aria-hidden", "true");
        c.querySelectorAll("a").forEach((a) => (a.tabIndex = -1));
        flyTrack.appendChild(c);
      });
      guard++;
    }
  }

  /* 1. Kropka-kursor: rośnie nad elementami [data-cursor] (karty wideo, linki). Delegacja = działa też na klonach. */
  if (fine && !render) {
    const dot = document.createElement("div");
    dot.className = "cursor-dot";
    document.body.appendChild(dot);
    let x = 0, y = 0, cx = 0, cy = 0;
    addEventListener("mousemove", (e) => { x = e.clientX; y = e.clientY; dot.classList.add("is-on"); });
    document.addEventListener("mouseleave", () => dot.classList.remove("is-on"));
    // pętla działa tylko, gdy kropka goni kursor — w spoczynku nie zajmuje klatek
    let run = false;
    const loop = () => {
      cx += (x - cx) * 0.22; cy += (y - cy) * 0.22; dot.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      if (Math.abs(x - cx) + Math.abs(y - cy) > 0.3) requestAnimationFrame(loop); else run = false;
    };
    addEventListener("mousemove", () => { if (!run) { run = true; requestAnimationFrame(loop); } }, { passive: true });
    const big = "a, button, .reel, .film, .work, .vid, .tcard, .acc__i, [data-cursor]";
    document.addEventListener("mouseover", (e) => dot.classList.toggle("is-big", !!e.target.closest(big)));
  }

  /* 2. Okrągłe „ZOBACZ” podąża za kursorem w karcie oferty */
  $$(".svc__media").forEach((m) => {
    const c = m.querySelector(".svc__cursor");
    if (!c) return;
    m.addEventListener("mousemove", (e) => {
      const r = m.getBoundingClientRect();
      c.style.left = e.clientX - r.left + "px";
      c.style.top = e.clientY - r.top + "px";
    });
  });

  /* 3. Pasek rolek (v0.1, CSS marquee): duplikujemy ścieżkę, żeby marquee było bez szwu */
  $$(".reel-rail__track").forEach((t) => {
    if (t.dataset.cloned) return;
    [...t.children].forEach((ch) => { const c = ch.cloneNode(true); c.setAttribute("aria-hidden", "true"); c.tabIndex = -1; t.appendChild(c); });
    t.dataset.cloned = "1";
  });

  /* 4. Prawdziwe wideo: gra tylko kilka najlepiej widocznych (telefon: 1, desktop: 2), sceny (hero, „rozmowa”) mają
        pierwszeństwo przed rolkami; przy reduced-motion same plakaty. Grający film dostaje plik, zatrzymany go oddaje. */
  let repickAuto = () => {}; // odtwarzacz rolek (blok 12) zatrzymuje pętle pod spodem i wznawia je po zamknięciu
  const vids = $$("video[data-autoplay]");
  if (!reduce && vids.length) {
    const ratios = new Map(), hostOf = new Map();
    let keep = new Set();
    const scene = (v) => !!v.closest("[data-media]");
    const on = (v) => {
      clearTimeout(v._off);
      if (!v.getAttribute("src")) { v.preload = "auto"; v.src = v.dataset.src; }
      if (!v._onPlaying) { v._onPlaying = () => v.classList.add("is-on"); v.addEventListener("playing", v._onPlaying); }
      if (v.paused) v.play().catch(() => {});
    };
    const off = (v) => {
      if (!v.getAttribute("src")) return;
      if (!v.paused) v.pause();
      v.classList.remove("is-on");
      clearTimeout(v._off);
      v._off = setTimeout(() => { if (!keep.has(v)) { v.removeAttribute("src"); v.load(); } }, 600); // po wygaszeniu
    };
    const pick = () => {
      const max = matchMedia("(max-width: 900px)").matches ? 2 : 3; // v0.3: na komputerze grają 3 widoczne rolki, na telefonie 2
      if (document.documentElement.classList.contains("rp-open")) { keep = new Set(); vids.forEach(off); return; }
      // panele oferty leżą jeden na drugim: przyklejony panel przykryty następnym dalej „przecina” ekran w 100%,
      // więc bez tego jego rolka zabierała miejsce rolkom z paneli 3 i 4. Przykryta rolka nie gra.
      const covered = (v) => {
        const pn = v.closest(".stack > .panel");
        if (!pn) return false;
        const hr = v.parentElement.getBoundingClientRect();
        for (let nx = pn.nextElementSibling; nx; nx = nx.nextElementSibling) if (nx.getBoundingClientRect().top < hr.bottom - hr.height * 0.4) return true;
        return false;
      };
      keep = new Set([...ratios].filter(([v, r]) => r >= 0.35 && !covered(v)).sort((a, b) => (scene(b[0]) - scene(a[0])) || b[1] - a[1]).slice(0, max).map(([v]) => v));
      vids.forEach((v) => (keep.has(v) ? on(v) : off(v)));
    };
    // obserwujemy kartę/kadr (rodzica), bo samo <video> bez pliku jest ukryte
    const io = new IntersectionObserver((es) => { es.forEach((e) => ratios.set(hostOf.get(e.target), e.isIntersecting ? e.intersectionRatio : 0)); pick(); }, { threshold: [0, 0.35, 0.6, 0.85, 1] });
    vids.forEach((v) => { v.muted = true; v.playsInline = true; v.loop = true; const h = v.parentElement; hostOf.set(h, v); io.observe(h); });
    repickAuto = pick;
  }

  /* 4b. Spis działów oferty (01 Włosy · 02 Twarz · 03 Ciało · 04 Dla panów): podświetla panel, w którym jesteś.
         Panele się nakładają, więc aktywny = ostatni, który przecina środek ekranu. */
  const oidx = $("[data-oidx]");
  if (oidx) {
    const links = $$("[data-oidx-link]", oidx);
    const secs = links.map((l) => document.getElementById(l.dataset.oidxLink)).filter(Boolean);
    const hit = new Set();
    const mark = () => {
      const last = secs.filter((s) => hit.has(s)).pop();
      links.forEach((l) => {
        const on = !!last && l.dataset.oidxLink === last.id;
        if (on !== l.classList.contains("is-on")) {
          l.classList.toggle("is-on", on);
        }
      });
    };
    const io = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? hit.add(e.target) : hit.delete(e.target))); mark(); }, { rootMargin: "-45% 0px -54% 0px" });
    secs.forEach((s) => io.observe(s));
    // szyna widoczna tylko, gdy panele zajmują środek ekranu
    const stackEl = secs[0]?.parentElement;
    if (stackEl) new IntersectionObserver(([e]) => document.documentElement.classList.toggle("in-offer", e.isIntersecting), { rootMargin: "-50% 0px -50% 0px" }).observe(stackEl);
    // Klik: panele są przyklejone, więc przeglądarka nie wie, gdzie „naprawdę” leży panel — liczymy jego miejsce
    // w normalnym układzie (początek stosu + wysokości poprzednich paneli + odstępy) i tam przewijamy.
    // (to samo dla skrótów pod zdaniem „Zadbamy o Twoje włosy, twarz i ciało”)
    $$("[data-oidx-link]").forEach((l) => l.addEventListener("click", (e) => {
      const stack = secs[0]?.parentElement;
      const j = secs.findIndex((s) => s.id === l.dataset.oidxLink);
      if (!stack || j < 0) return;
      e.preventDefault();
      const gap = parseFloat(getComputedStyle(stack).rowGap) || 0;
      let top = stack.getBoundingClientRect().top + scrollY;
      for (let k = 0; k < j; k++) top += secs[k].offsetHeight + gap;
      const fr = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--frame")) || 12;
      // w dół nawigacja się chowa → panel ląduje dokładnie tam, gdzie się przykleja; w górę nawigacja wraca → zostawiamy jej miejsce
      const off = top - scrollY > 0 ? fr : headerH() + 12;
      scrollTo({ top: Math.max(0, top - off), behavior: still ? "auto" : "smooth" });
      history.replaceState(null, "", "#" + secs[j].id);
    }));
  }

  /* 5. Przed / po */
  $$(".ba").forEach((ba) => {
    const r = ba.querySelector('input[type="range"]');
    if (!r) return;
    const set = () => ba.style.setProperty("--pos", r.value + "%");
    r.addEventListener("input", set); set();
  });

  /* 6. Chipy filtra i sloty — wybór jednego */
  $$("[data-group]").forEach((g) => {
    g.addEventListener("click", (e) => {
      const b = e.target.closest(".chip, .slot");
      if (!b || b.disabled) return;
      g.querySelectorAll(".chip, .slot").forEach((x) => x.classList.toggle("is-active", x === b));
    });
  });

  /* 7. Wejście sekcji */
  const rv = $$(".reveal");
  if (still) rv.forEach((el) => el.classList.add("is-in"));
  else {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: 0.12 });
    rv.forEach((el) => io.observe(el));
  }

  /* 8. ?render=1 zatrzymuje animacje do zrzutów (klasa ustawiona na górze) */

  /* ═════ v0.2 — FLOW ═════ */

  /* 9. Nawigacja: pigułka dostaje tło po zjechaniu; burger otwiera arkusz */
  const nv = $("[data-nv]");
  const sheet = $("[data-sheet]");
  // telefon: pigułka [☰ logo] rozwija się w kartę menu (jak w ploy), ☰ zamienia się w ×
  const burger = $("[data-burger]");
  const setMenu = (open) => {
    if (!sheet || !burger) return;
    sheet.classList.toggle("is-open", open); nv?.classList.toggle("is-menu", open);
    burger.setAttribute("aria-expanded", String(open)); burger.setAttribute("aria-label", open ? "Zamknij menu" : "Menu");
    burger.innerHTML = `<svg><use href="#i-${open ? "close" : "menu"}"/></svg>`;
  };
  burger?.addEventListener("click", (e) => { e.stopPropagation(); setMenu(!sheet.classList.contains("is-open")); });
  sheet?.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("click", (e) => { if (sheet?.classList.contains("is-open") && !e.target.closest("[data-sheet], [data-nv]")) setMenu(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  /* 10. Hero: wjazd nagłówka po wczytaniu fontów; pauza tła; zamknięcie ogłoszenia */
  const hero = $("[data-hero]");
  const loaded = () => document.body.classList.add("is-loaded");
  if (still) loaded(); else (document.fonts?.ready || Promise.resolve()).then(() => requestAnimationFrame(() => requestAnimationFrame(loaded)));
  $("[data-note-x]")?.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); $("[data-note]").hidden = true; });
  // desktop: kafelek promocji „płynie” w lewym dolnym rogu ekranu, dopóki nie zjedziemy poniżej rolek; wraca po przewinięciu w górę
  const note = $("[data-note]"), railSec = $("#rolki");

  /* 11. Pasek rolek (jak MOTH): prosty rząd, STAŁA prędkość w tle (scroll jej nie zmienia); hover zatrzymuje, żeby kliknąć; można przeciągać */
  let flyDragged = false;
  if (fly && !still) {
    const items = [...flyTrack.children];
    let setW = 0, x = 0, visible = true, drag = null;
    const measure = () => {
      const gap = parseFloat(getComputedStyle(flyTrack).columnGap) || 0;
      setW = flySet.reduce((s, el) => s + el.offsetWidth + gap, 0);
    };
    fly.addEventListener("pointerdown", (e) => { drag = { last: e.clientX, t: performance.now(), vel: 0, moved: 0, id: e.pointerId }; flyDragged = false; });
    fly.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const now = performance.now(), dx = e.clientX - drag.last;
      drag.last = e.clientX; drag.moved += Math.abs(dx);
      drag.vel = dx / Math.max(1, now - drag.t) * 1000; drag.t = now;
      if (drag.moved > 6 && !drag.cap) { drag.cap = true; flyDragged = true; fly.setPointerCapture(drag.id); fly.classList.add("is-drag"); }
      if (drag.cap) x += dx;
    });
    const end = () => { drag = null; fly.classList.remove("is-drag"); };
    fly.addEventListener("pointerup", end); fly.addEventListener("pointercancel", end);
    // Ruch paska robi animacja przeglądarki (Web Animations) — kompozytor karty graficznej przesuwa pasek płynnie
    // także przy 120 Hz i gdy główny wątek jest zajęty. JS wtrąca się tylko przy hoverze (płynne hamowanie) i przeciąganiu.
    const base = () => (innerWidth < 900 ? 34 : 50); // px/s — stała prędkość (v0.3: +20%, salon prosił o szybsze rolki)
    let anim = null, rate = 1, ramp = 0;
    let builtW = 0, builtB = 0;
    const build = () => {
      measure(); if (!setW) return;
      if (anim && setW === builtW && base() === builtB) return; // np. pasek adresu na telefonie — nic się nie zmieniło
      builtW = setW; builtB = base();
      const t = anim ? (anim.currentTime || 0) / (anim.effect.getTiming().duration || 1) : 0;
      anim?.cancel();
      const duration = (setW / base()) * 1000;
      anim = flyTrack.animate([{ transform: "translate3d(0,0,0)" }, { transform: `translate3d(${-setW}px,0,0)` }], { duration, iterations: Infinity });
      anim.currentTime = (t % 1) * duration; anim.playbackRate = rate;
      if (!visible) anim.pause();
    };
    const rampTo = (target) => {
      cancelAnimationFrame(ramp);
      const step = () => { rate = lerp(rate, target, 0.12); if (Math.abs(rate - target) < 0.01) rate = target; anim?.updatePlaybackRate(rate); if (rate !== target) ramp = requestAnimationFrame(step); };
      ramp = requestAnimationFrame(step);
    };
    fly.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") rampTo(0); });
    fly.addEventListener("pointerleave", () => { if (!drag) rampTo(1); });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (!anim) return; if (visible && !drag?.cap) anim.play(); else anim.pause(); }).observe(fly);
    // przeciąganie: pauza animacji i przesuwanie jej czasu za palcem/myszką
    fly.addEventListener("pointermove", () => {
      if (!drag?.cap || !anim) return;
      if (anim.playState !== "paused") anim.pause();
      const d = anim.effect.getTiming().duration;
      const pos = -(((anim.currentTime || 0) / d) % 1) * setW + x; x = 0;
      const wrapped = ((-pos % setW) + setW) % setW;
      anim.currentTime = (wrapped / setW) * d;
    });
    const resume = () => { if (anim && visible && anim.playState === "paused") anim.play(); };
    fly.addEventListener("pointerup", resume); fly.addEventListener("pointercancel", resume);
    onLayoutResize(build);
    build();
  }

  /* 12. Odtwarzacz rolek — jeden modal dla całej strony.
     Lista = rolki z sekcji, w którą kliknięto: pasek pod hero (start od klikniętej, strzałki zapętlone), „Zabiegi w kadrze”.
     Rolka z panelu, „O mnie” i film o salonie (▶ w hero) = pojedyncze: bez list, strzałek i odcinków.
     Po końcu rolki rusza następna; po ostatniej odtwarzacz staje z przyciskiem „Obejrzyj od początku”
     (strzałką „dalej” z ostatniej można przejść do pierwszej). Komputer: Esc, ← →, spacja, M. Telefon: Wstecz zamyka. */
  const rp = $("[data-rp]");
  if (rp) {
    const v = $("[data-rp-video]", rp), box = $("[data-rp-box]", rp), player = $("[data-rp-player]", rp);
    const segs = $("[data-rp-segs]", rp), bar = $("[data-rp-bar]", rp), endEl = $("[data-rp-end]", rp), listEl = $("[data-rp-list]", rp);
    const mobile = () => matchMedia("(max-width: 900px)").matches;
    const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    const each = (sel, fn) => $$(sel, rp).forEach(fn);
    let list = [], i = 0, lastFocus = null, pushed = false, raf = 0, muted = false, pending = null;

    const item = (el) => {
      const film = el.matches("[data-film-open]");
      const title = film ? "Poznaj nasz salon" : el.dataset.title;
      const cat = film ? "Salon" : el.dataset.cat || "";
      const m = film ? SC.film : RL[title];
      const e = typeof m === "string" ? { loop: m } : m || {};
      const info = REEL_INFO[title] || {};
      return { title, cat, src: e.full || e.loop || "", poster: e.poster || e.still || info.poster || "", desc: info.desc || REEL_DESC, offer: el.hasAttribute("data-here") ? null : REEL_PAGE[title] || REEL_OFFER[cat] || null };
    };
    const syncMute = () => each("[data-rp-mute]", (b) => {
      b.setAttribute("aria-label", muted ? "Włącz dźwięk" : "Wycisz");
      $("use", b).setAttribute("href", muted ? "#i-mute" : "#i-vol");
    });
    const syncPause = () => {
      rp.classList.toggle("is-paused", v.paused && !v.ended);
      each("[data-rp-pause]", (b) => { b.setAttribute("aria-label", v.paused ? "Odtwórz" : "Pauza"); $("use", b).setAttribute("href", v.paused ? "#i-play" : "#i-pause"); });
    };
    // przeglądarka może nie pozwolić na dźwięk bez gestu (np. automatyczne przejście na iPhonie) — wtedy gramy wyciszone
    // Szybkie przełączanie przerywa poprzednie play() (AbortError) — to nie blokada dźwięku, więc go ignorujemy.
    // Wyciszamy tylko przy NotAllowedError i tylko dla rolki, która nadal jest na ekranie.
    let playTok = 0;
    const play = () => {
      const tok = ++playTok;
      v.play().catch((err) => {
        if (tok !== playTok || err?.name !== "NotAllowedError" || v.muted) return;
        muted = v.muted = true; syncMute(); v.play().catch(() => {});
      });
    };
    const paint = () => {
      const p = v.duration ? Math.min(1, v.currentTime / v.duration) : 0;
      const seg = segs.children[i];
      if (seg) seg.firstChild.style.width = p * 100 + "%";
      bar.style.width = p * 100 + "%";
      raf = requestAnimationFrame(paint);
    };
    const peek = (k) => each(`[data-rp-peek="${k}"]`, (b) => {
      if (list.length < 2) return;
      const it = list[(i + k + list.length) % list.length];
      const img = $("img", b);
      it.poster ? (img.src = it.poster) : img.removeAttribute("src");
      $("span", b).textContent = it.title;
      b.setAttribute("aria-label", `${k < 0 ? "Poprzednia" : "Następna"}: ${it.title}`);
    });
    const show = () => {
      const it = list[i], n = list.length;
      const pos = n > 1 ? `${i + 1} z ${n}` : ""; // bez podziału na kategorie — tylko miejsce w liście
      each("[data-rp-title]", (el) => (el.textContent = it.title));
      each("[data-rp-pos]", (el) => (el.textContent = pos));
      $("[data-rp-desc]", rp).textContent = it.desc;
      const off = it.offer && it.offer.href !== location.pathname ? it.offer : null; // link do strony, na której już jesteś, nie ma sensu
      each("[data-rp-offer]", (a) => { a.hidden = !off; if (off) a.setAttribute("href", off.href); });
      each("[data-rp-offer-l]", (el) => (el.textContent = off ? off.label : ""));
      const bg = $("[data-rp-bg]", rp);
      it.poster ? (bg.src = it.poster) : bg.removeAttribute("src");
      segs.innerHTML = list.map((_, k) => `<i><b style="width:${k < i ? 100 : 0}%"></b></i>`).join("");
      bar.style.width = "0%";
      [...listEl.children].forEach((li, k) => li.classList.toggle("is-on", k === i));
      const li = listEl.children[i]; // przewijamy tylko listę, nie stronę pod spodem
      if (li && (li.offsetTop < listEl.scrollTop || li.offsetTop + li.offsetHeight > listEl.scrollTop + listEl.clientHeight)) listEl.scrollTop = li.offsetTop - 8;
      peek(-1); peek(1);
      endEl.hidden = true;
      rp.classList.toggle("is-empty", !it.src);
      if (it.poster) v.poster = it.poster; else v.removeAttribute("poster");
      if (it.src) { v.src = it.src; v.muted = muted; play(); }
      else { v.removeAttribute("src"); v.load(); endEl.hidden = false; }
    };
    const go = (d) => { if (list.length < 2) return; i = (i + d + list.length) % list.length; show(); };
    const goTo = (k) => { i = k; show(); };
    v.addEventListener("play", syncPause);
    v.addEventListener("pause", syncPause);
    v.addEventListener("ended", () => {
      if (list.length > 1 && i < list.length - 1) return go(1);
      $("[data-rp-replay-l]", rp).textContent = list.length > 1 ? "Obejrzyj od początku" : "Obejrzyj ponownie";
      endEl.hidden = false;
    });

    const open = (el, set) => {
      list = set.map(item);
      i = Math.max(0, set.indexOf(el));
      rp.classList.toggle("is-single", list.length < 2);
      listEl.innerHTML = list.length > 1 ? list.map((it, k) => `<li><button type="button" data-rp-go="${k}">${it.poster ? `<img src="${esc(it.poster)}" alt="" loading="lazy">` : "<img alt=\"\">"}<span><b>${esc(it.title)}</b></span><em>Teraz</em></button></li>`).join("") : "";
      lastFocus = document.activeElement;
      rp.hidden = false;
      document.documentElement.classList.add("rp-open");
      document.body.style.overflow = "hidden";
      history.pushState({ rp: 1 }, ""); pushed = true;
      repickAuto();
      show(); syncMute();
      cancelAnimationFrame(raf); raf = requestAnimationFrame(paint);
      $$("[data-rp-close]", rp).find((b) => b.offsetParent)?.focus({ preventScroll: true });
    };
    const teardown = () => {
      rp.hidden = true;
      cancelAnimationFrame(raf);
      v.pause(); v.removeAttribute("src"); v.load();
      box.style.transform = box.style.opacity = "";
      document.documentElement.classList.remove("rp-open");
      document.body.style.overflow = "";
      repickAuto();
      lastFocus?.focus?.({ preventScroll: true });
      // po „Wstecz” przeglądarka przywraca pozycję strony — przewijamy do celu chwilę później, żeby jej nie nadpisała
      if (pending) { const to = pending; pending = null; if (to.startsWith("#")) setTimeout(() => $(to)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }), 80); else location.href = to; }
    };
    // zamknięcie cofa wpis historii dodany przy otwarciu — dzięki temu „Wstecz” na telefonie zamyka odtwarzacz, a nie stronę
    const close = () => { if (rp.hidden) return; if (pushed) { pushed = false; history.back(); setTimeout(() => { if (!rp.hidden) teardown(); }, 400); } else teardown(); };
    addEventListener("popstate", () => { if (!rp.hidden) { pushed = false; teardown(); } });

    document.addEventListener("click", (e) => {
      const f = e.target.closest("[data-film-open]");
      if (f) { e.preventDefault(); open(f, [f]); return; }
      const r = e.target.closest("a.reel[data-reel]");
      if (r) {
        e.preventDefault();
        if (r.closest("[data-fly]")) {
          if (flyDragged) return;
          const base = flySet.map((el) => el.querySelector(".reel")).filter(Boolean);
          open(base.find((b) => b.dataset.title === r.dataset.title) || base[0], base);
        } else open(r, [r]);
        return;
      }
      const c = e.target.closest("a.vid[data-vid]");
      if (c) { e.preventDefault(); open(c, $$("a.vid[data-vid]")); }
    });

    let suppress = false;
    rp.addEventListener("click", (e) => {
      const t = e.target;
      if (t.closest("[data-rp-close]")) return close();
      if (t.closest("[data-rp-mute]")) { muted = !muted; v.muted = muted; syncMute(); return; }
      if (t.closest("[data-rp-pause]")) { v.paused ? play() : v.pause(); return; }
      if (t.closest("[data-rp-replay]")) { if (list.length > 1) goTo(0); else { endEl.hidden = true; v.currentTime = 0; play(); } return; }
      const g = t.closest("[data-rp-go]");
      if (g) return goTo(+g.dataset.rpGo);
      const s = t.closest("[data-rp-peek], [data-rp-step]");
      if (s) return go(+(s.dataset.rpPeek || s.dataset.rpStep));
      const tap = t.closest("[data-rp-tap]");
      if (tap) {
        if (suppress) { suppress = false; return; }
        if (list.length < 2) { v.paused ? play() : v.pause(); } else go(+tap.dataset.rpTap);
        return;
      }
      const a = t.closest("a[data-rp-link]");
      if (a) { e.preventDefault(); pending = a.getAttribute("href"); close(); return; }
      if (t === v && !rp.classList.contains("is-empty")) { v.paused ? play() : v.pause(); return; }
      if (t.closest("[data-rp-stage]") === t) close(); // klik w ciemne tło obok wideo
    });

    // telefon: przytrzymanie = pauza, przeciągnięcie w dół = zamknięcie
    let sy = 0, dy = 0, drag = false, held = false, holdT = 0;
    player.addEventListener("pointerdown", (e) => {
      if (!mobile() || e.target.closest("a, button:not([data-rp-tap])")) return;
      sy = e.clientY; dy = 0; drag = false; held = false;
      clearTimeout(holdT); holdT = setTimeout(() => { held = true; v.pause(); }, 260);
    });
    player.addEventListener("pointermove", (e) => {
      if (!sy) return;
      dy = e.clientY - sy;
      if (Math.abs(dy) > 10) { clearTimeout(holdT); drag = true; }
      if (drag && dy > 0) { box.style.transform = `translateY(${dy}px)`; box.style.opacity = String(1 - Math.min(0.5, dy / 700)); }
    });
    const up = () => {
      if (!sy) return;
      clearTimeout(holdT); sy = 0;
      if (drag) { suppress = true; setTimeout(() => (suppress = false), 350); if (dy > 110) return close(); box.style.transform = box.style.opacity = ""; }
      if (held) { held = false; suppress = true; setTimeout(() => (suppress = false), 350); play(); }
    };
    player.addEventListener("pointerup", up);
    player.addEventListener("pointercancel", up);

    addEventListener("keydown", (e) => {
      if (rp.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "m" || e.key === "M") { muted = !muted; v.muted = muted; syncMute(); }
      else if (e.key === " " && !e.target.closest?.("button, a")) { e.preventDefault(); v.paused ? play() : v.pause(); }
    });
  }

  // karty „Zabiegi w kadrze”: napis „Odtwórz” podąża za kursorem
  $$(".vid").forEach((c) => c.addEventListener("mousemove", (e) => {
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px");
  }));

  /* 13. Zdanie odsłaniane scrollem: dzielimy na słowa (<em> zostaje jednym słowem) */
  const sayText = $("[data-say-text]");
  const sayWords = [];
  if (sayText) {
    const walk = (node) => [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(part); return; }
          const s = document.createElement("span"); s.className = "wd"; s.textContent = part; frag.append(s); sayWords.push(s);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) { n.classList.add("wd"); sayWords.push(n); }
    });
    walk(sayText);
  }
  // Płynne „zapalanie” jak w ploy.ai: miękka krawędź przesuwa się po tekście linia po linii, przez środek liter (nie słowo po słowie).
  // Każde słowo ma maskę z gradientem; --e = pozycja krawędzi w pikselach względem lewego brzegu słowa.
  let sayPath = [], sayLen = 1, sayLast = -1, saySoft = 60;
  const sayMeasure = () => {
    if (!sayWords.length) return;
    const lines = [];
    sayWords.forEach((w) => { // offset* = układ bez transformacji (scena skaluje się przy wjeździe)
      const r = { top: w.offsetTop, left: w.offsetLeft, right: w.offsetLeft + w.offsetWidth, height: w.offsetHeight };
      let ln = lines.find((l) => Math.abs(l.top - r.top) < r.height * 0.5);
      if (!ln) { ln = { top: r.top, left: r.left, right: r.right, words: [] }; lines.push(ln); }
      ln.left = Math.min(ln.left, r.left); ln.right = Math.max(ln.right, r.right); ln.words.push({ w, left: r.left });
    });
    lines.sort((a, b) => a.top - b.top);
    let acc = 0; sayPath = [];
    lines.forEach((ln) => { ln.words.forEach(({ w, left }) => sayPath.push({ w, at: acc + (left - ln.left), width: w.offsetWidth, e: null })); acc += ln.right - ln.left; });
    sayLen = Math.max(1, acc); sayLast = -1; saySoft = parseFloat(getComputedStyle(sayText).fontSize) * 0.9 || 60;
  };
  const sweep = (p) => {
    if (!sayPath.length) return;
    const soft = saySoft; // szerokość miękkiej krawędzi (liczona przy pomiarze)
    const x = -soft + p * (sayLen + 2 * soft);
    if (Math.abs(x - sayLast) < 0.5) return; sayLast = x;
    // słowa w pełni zapalone / w pełni ciemne nie zmieniają się — aktualizujemy tylko te pod krawędzią
    sayPath.forEach((it) => {
      const e = Math.max(-soft - 1, Math.min(it.width + soft + 1, x - it.at)).toFixed(0);
      if (it.e !== e) { it.e = e; it.w.style.setProperty("--e", e + "px"); }
    });
  };
  if (sayText) {
    sayText.style.setProperty("--soft", "0.45em");
    sayMeasure(); onLayoutResize(sayMeasure); document.fonts?.ready.then(sayMeasure);
    if (still) sweep(1);
  }

  /* 14. Stopka: litery „PRIVÉ” wskakują sprężyście, gdy stopka wjedzie */
  const ftBig = $("[data-ft-big]");
  if (ftBig) {
    const em = ftBig.querySelector("em");
    const txt = ftBig.firstChild.textContent.trim();
    ftBig.innerHTML = "";
    [...txt].forEach((c, k) => { const s = document.createElement("span"); s.className = "ch"; s.textContent = c; s.setAttribute("aria-hidden", "true"); s.style.setProperty("--d", k * 0.06 + "s"); s.style.setProperty("--r", (k % 2 ? 8 : -8) + "deg"); ftBig.append(s); });
    const sp = document.createElement("span"); sp.className = "ch ch--sp"; ftBig.append(sp);
    if (em) { em.classList.add("ch"); em.setAttribute("aria-hidden", "true"); em.style.setProperty("--d", txt.length * 0.06 + 0.1 + "s"); em.style.setProperty("--r", "6deg"); ftBig.append(em); }
    const ft = $("[data-ft]");
    if (still) ft.classList.add("is-in");
    else new IntersectionObserver(([e], o) => { if (e.isIntersecting) { ft.classList.add("is-in"); o.disconnect(); } }, { threshold: 0.2 }).observe(ft);
  }

  /* 14b. Logo „PRIVÉ / beauty & hair”: litery wskakują sprężyście, gdy logo wjedzie na ekran (data-pv-enter);
          na myszce podskakuje litera pod kursorem (CSS :hover), na telefonie dotknięcie puszcza falę przez całe logo */
  $$("[data-pv]").forEach((pv) => {
    const ls = $$(".pl:not(.pl--sp)", pv);
    if (pv.hasAttribute("data-pv-enter")) {
      if (still) pv.classList.add("is-in");
      else new IntersectionObserver(([e], o) => { if (e.isIntersecting) { pv.classList.add("is-in"); o.disconnect(); } }, { threshold: 0.4 }).observe(pv);
    }
    const wave = () => ls.forEach((l, i) => {
      l.classList.remove("is-wob"); void l.offsetWidth;
      l.style.setProperty("--wd", i * 0.045 + "s"); l.classList.add("is-wob");
    });
    ls.forEach((l) => l.addEventListener("animationend", () => l.classList.remove("is-wob")));
    pv.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse" && !still) wave(); });
    // Myszka: nad każdą literą leży nieruchomy, niewidoczny prostokąt — najechanie puszcza jeden pełny podskok litery.
    // (Wcześniej :hover był na samej literze: podskakująca litera uciekała spod kursora, hover gasł i animacja
    //  w kółko startowała od nowa; do tego trafić dało się tylko w cienkie kreski.)
    if (pv instanceof SVGSVGElement && !still) {
      const NS = "http://www.w3.org/2000/svg", hit = document.createElementNS(NS, "g");
      hit.setAttribute("class", "pv__hit"); hit.setAttribute("aria-hidden", "true");
      ls.forEach((l) => {
        const b = l.getBBox(), pad = Math.min(b.width, b.height) * 0.12 + 1;
        const r = document.createElementNS(NS, "rect");
        r.setAttribute("x", String(b.x - pad)); r.setAttribute("y", String(b.y - pad));
        r.setAttribute("width", String(b.width + 2 * pad)); r.setAttribute("height", String(b.height + 2 * pad));
        r.addEventListener("pointerenter", (e) => {
          if (e.pointerType !== "mouse" || l.classList.contains("is-wob")) return;
          l.style.setProperty("--wd", "0s"); l.classList.add("is-wob");
        });
        hit.append(r);
      });
      pv.append(hit);
    }
  });

  /* 15. Karuzela efektów: strzałki przewijają o jedną kartę */
  const car = $("[data-car]");
  if (car) {
    const prev = $("[data-car-prev]"), next = $("[data-car-next]");
    const by = () => (car.firstElementChild?.offsetWidth || 300) + 16;
    prev?.addEventListener("click", () => car.scrollBy({ left: -by() }));
    next?.addEventListener("click", () => car.scrollBy({ left: by() }));
    const upd = () => { if (prev) prev.disabled = car.scrollLeft < 8; if (next) next.disabled = car.scrollLeft > car.scrollWidth - car.clientWidth - 8; };
    car.addEventListener("scroll", upd, { passive: true }); upd();
  }

  /* 16. Akordeon akademii: na desktopie otwiera się karta, która minęła 55% ekranu; klik działa zawsze */
  // Akordeony: data-acc="click" (FAQ) — otwiera się tylko kliknięciem w dowolne miejsce karty, ponowne kliknięcie zamyka;
  // bez otwierania przy przewijaniu (wcześniej scroll i klik walczyły ze sobą). Pozostałe akordeony: jak dotąd.
  const accItems = $$('[data-acc]:not([data-acc="click"]) [data-acc-i]');
  let accManual = 0;
  const setAcc = (k) => accItems.forEach((it, j) => it.classList.toggle("is-open", j === k));
  accItems.forEach((it, k) => it.querySelector(".acc__h").addEventListener("click", () => { setAcc(k); accManual = performance.now(); }));
  $$('[data-acc="click"]').forEach((acc) => {
    const items = $$("[data-acc-i]", acc);
    items.forEach((it) => {
      const h = it.querySelector(".acc__h");
      h?.setAttribute("role", "button"); h?.setAttribute("tabindex", "0"); h?.setAttribute("aria-expanded", String(it.classList.contains("is-open")));
      const toggle = () => {
        const open = !it.classList.contains("is-open");
        items.forEach((o) => { o.classList.toggle("is-open", o === it && open); o.querySelector(".acc__h")?.setAttribute("aria-expanded", String(o === it && open)); });
      };
      it.addEventListener("click", (e) => { if (e.target.closest("a, button")) return; toggle(); });
      h?.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
    });
  });

  /* 16b. Opinie: karty same przewijają się w oknie co 2 s (górna gaśnie i rozmywa się, od dołu wjeżdża następna).
         Działa w tle, tylko gdy sekcja jest widoczna; hover zatrzymuje. Pętla bez szwu dzięki klonom. */
  const ops = $("[data-ops]")?.closest(".ops");
  if (ops) {
    const win = $("[data-ops-win]", ops), feed = $("[data-ops-feed]", ops);
    const orig = [...feed.children];
    // Dłuższa opinia nie może skończyć się „…”: karty mają stałą wysokość, więc tekst sam zmniejsza krój, aż zmieści się w całości
    const fitOps = () => {
      const min = innerWidth <= 900 ? 14.5 : 16;
      feed.querySelectorAll(".op__txt").forEach((t) => {
        t.style.fontSize = "";
        const box = t.parentElement;
        let fs = parseFloat(getComputedStyle(t).fontSize);
        while (t.scrollHeight > box.clientHeight + 1 && fs > min) { fs -= 0.5; t.style.fontSize = fs + "px"; }
      });
    };
    fitOps();
    document.fonts?.ready.then(fitOps);
    onLayoutResize(fitOps);
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { ops.classList.add("is-in"); o.disconnect(); } }, { threshold: 0.3 }).observe(ops);
    if (!still && orig.length > 3) {
      orig.forEach((c) => { const k = c.cloneNode(true); k.setAttribute("aria-hidden", "true"); feed.appendChild(k); });
      const cards = [...feed.children];
      let i = 0, vis = false, hov = false;
      const paint = () => {
        const sY = cards[i].offsetTop, W = win.clientHeight;
        feed.style.transform = `translate3d(0,${-sY}px,0)`;
        cards.forEach((c) => {
          const t = c.offsetTop - sY;
          c.classList.toggle("is-out", t < -4);
          c.classList.toggle("is-below", t + c.offsetHeight > W + 4);
        });
      };
      const step = () => {
        if (!vis || hov || document.hidden) return;
        i++;
        paint();
        if (i === orig.length) setTimeout(() => { feed.classList.add("is-jump"); i = 0; paint(); feed.offsetHeight; feed.classList.remove("is-jump"); }, 720);
      };
      paint(); onLayoutResize(paint);
      // co 2 s (wcześniej 2,8 s, potem 1,6 s): dynamicznie, ale da się przeczytać; pierwsza zmiana od razu po wjechaniu sekcji
      let timer = 0;
      const run = () => { clearInterval(timer); timer = setInterval(step, 2000); };
      new IntersectionObserver(([e]) => { const was = vis; vis = e.isIntersecting; if (vis && !was) { setTimeout(step, 450); run(); } }, { threshold: 0.25 }).observe(win);
      win.addEventListener("mouseenter", () => (hov = true)); win.addEventListener("mouseleave", () => { hov = false; run(); });
      run();
    }
  }

  /* 16c. Trzy światy: gdy sekcja wejdzie w kadr, słowa wjeżdżają z boków, a karty wlatują pod kątem (CSS, raz) */
  const worlds = $("[data-worlds]")?.closest(".worlds");
  if (worlds) {
    if (still) worlds.classList.add("is-in");
    else new IntersectionObserver(([e], o) => { if (e.isIntersecting) { worlds.classList.add("is-in"); o.disconnect(); } }, { threshold: 0.3 }).observe(worlds);
  }

  /* 16b. Kropki pod karuzelami — gdy rząd kart zamienia się w poziomą karuzelę (telefon/tablet):
         pokazują liczbę kart i aktualną, klik przewija do karty. Na szerokim ekranie same się chowają. */
  $$(".wcards, .panel__grid, .bas, .vids, .eks__cards").forEach((row) => {
    const items = Array.from(row.children);
    if (items.length < 2) return;
    const dots = document.createElement("div");
    dots.className = "cdots"; dots.setAttribute("role", "tablist"); dots.setAttribute("aria-label", "Przewijanie kart");
    dots.innerHTML = items.map((_, i) => `<button type="button" role="tab" aria-label="Karta ${i + 1} z ${items.length}"></button>`).join("");
    const slot = row.nextElementSibling?.hasAttribute("data-dots-slot") ? row.nextElementSibling : null;
    if (slot) slot.prepend(dots); else row.after(dots);
    const btns = Array.from(dots.children);
    const at = (it) => row.scrollLeft + it.getBoundingClientRect().left - row.getBoundingClientRect().left;
    const cur = () => {
      const x = row.scrollLeft + row.clientWidth / 2;
      let best = 0, bd = Infinity;
      items.forEach((it, i) => { const d = Math.abs(at(it) + it.offsetWidth / 2 - x); if (d < bd) { bd = d; best = i; } });
      if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 4) best = items.length - 1;
      if (row.scrollLeft <= 4) best = 0;
      btns.forEach((b, i) => { b.setAttribute("aria-selected", String(i === best)); });
    };
    const sync = () => { const ox = getComputedStyle(row).overflowX; dots.hidden = (ox !== "auto" && ox !== "scroll") || row.scrollWidth <= row.clientWidth + 4; cur(); };
    btns.forEach((b, i) => b.addEventListener("click", () => {
      const pad = parseFloat(getComputedStyle(row).paddingLeft) || 0;
      row.scrollTo({ left: at(items[i]) - pad, behavior: "smooth" });
    }));
    let raf = 0;
    row.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(cur); }, { passive: true });
    new ResizeObserver(sync).observe(row);
    sync();
  });

  /* 17. Efekty zależne od scrolla — bez przypinania strony; jedna pętla rAF */
  const say = $("[data-say]"), sayFilm = $("[data-say-film]"), saySub = $("[data-say-sub]");
  const panels = $$("[data-panel]");
  panels.forEach((pn) => { if (!pn.querySelector(":scope > .panel__dim")) { const d = document.createElement("span"); d.className = "panel__dim"; d.setAttribute("aria-hidden", "true"); pn.append(d); pn._dim = d; } });
  const desk = matchMedia("(min-width: 901px)");
  const prog = (el) => { const r = el.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)); };
  const headerH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 80;

  // Efekty powiązane ze scrollem (zoom hero, kadr „rozmowy”, cofanie paneli) robią animacje CSS sterowane scrollem —
  // liczy je kompozytor, więc idą równo z przewijaniem (też 120 Hz). JS zostaje tylko jako zapas dla starszych przeglądarek.
  const sda = !still && typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()") && CSS.supports("timeline-scope: --a");
  document.documentElement.classList.toggle("sda", sda);
  const mapSec = $("#mapa");
  const heroMedia = $("[data-hero-media]");
  const finSec = $("#kontakt");
  const sayBrand = $(".say__brand");
  // Wydajność: wartości z CSS czytamy raz (i przy zmianie rozmiaru), a w pętli scrolla najpierw WSZYSTKIE odczyty
  // położenia, potem zapisy — i tylko tych wartości, które się zmieniły. Zapisujemy transform/opacity bezpośrednio
  // na małych elementach (nie zmienne CSS na dużych sekcjach, które przeliczałyby style całego poddrzewa).
  let HH = headerH();
  onLayoutResize(() => { HH = headerH(); });
  const memo = new WeakMap();
  const put = (el, prop, val) => { if (!el) return; let m = memo.get(el); if (!m) memo.set(el, (m = {})); if (m[prop] !== val) { m[prop] = val; el.style[prop] = val; } };
  const sayInset = () => (desk.matches ? { side: innerWidth * 0.09, top: HH + 8, bot: innerHeight * 0.06 } : { side: parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--frame")) || 8, top: HH + 8, bot: innerHeight * 0.04 });
  let SI = sayInset();
  // początkowy (najmniejszy) kadr sceny „rozmowy” jako zmienne CSS dla animacji sterowanej scrollem
  const sayVars = () => {
    if (!sayFilm) return;
    const sx = 1 - (2 * SI.side) / innerWidth, sy = 1 - (SI.top + SI.bot) / innerHeight;
    sayFilm.style.setProperty("--say-s", Math.min(sx, sy).toFixed(4));
    sayFilm.style.setProperty("--say-ty", ((SI.top - SI.bot) / 2).toFixed(1) + "px");
  };
  sayVars();
  onLayoutResize(() => { SI = sayInset(); sayVars(); });
  let lastY = scrollY;
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = innerHeight, vw = innerWidth, y = scrollY;

    // ── 1. odczyty ──
    const mapR = mapSec && !desk.matches ? mapSec.getBoundingClientRect() : null;
    const mapZoom = mapR ? !!mapSec.querySelector(".mp.is-zoom") : false;
    const railBottom = note && railSec && desk.matches ? railSec.getBoundingClientRect().bottom : Infinity;
    const finTop = !desk.matches && finSec ? finSec.getBoundingClientRect().top : Infinity;
    const heroH = hero ? hero.offsetHeight || vh : vh;
    const sayR = say && !still ? say.getBoundingClientRect() : null;
    const sayOn = sayR && sayR.top < vh && sayR.bottom > 0;
    const textR = sayOn && sayText ? sayText.getBoundingClientRect() : null;
    const panelTops = !still && !sda ? panels.map((pn) => pn.getBoundingClientRect().top) : [];
    const accTops = accItems.length && desk.matches && performance.now() - accManual > 1500 ? accItems.map((it) => it.getBoundingClientRect().top) : null;

    // ── 2. zapisy ──
    nv?.classList.toggle("is-scrolled", y > 12);
    // Nagłówek: chowa się przy przewijaniu w dół, wraca przy lekkim ruchu w górę
    const dy = y - lastY;
    // W stosie paneli oferty (html.in-offer) nagłówek zostaje schowany w obie strony: pokazywanie go przy każdym drgnięciu
    // palca w górę przesuwało przyklejony panel i dolny pasek — to dawało szarpanie. Na telefonie zostaje dolny pasek,
    // na komputerze boczna szyna 01–04. Po wyjściu z paneli nagłówek wraca jak wszędzie.
    const inOffer = document.documentElement.classList.contains("in-offer");
    // Komputer: nagłówek zawsze widoczny (telefon i „Umów wizytę” pod ręką), chowa się tylko na telefonie.
    if (desk.matches || y < 80 || sheet?.classList.contains("is-open")) nv?.classList.remove("is-hidden");
    else if (inOffer) nv?.classList.add("is-hidden");
    else if (dy > 6) nv?.classList.add("is-hidden");
    else if (dy < -6) nv?.classList.remove("is-hidden");
    if (Math.abs(dy) > 6 || y < 80) lastY = y;
    // Telefon — tylko jeden pasek naraz: przy przewijaniu w dół widać dolny pasek (telefon + konfigurator),
    // przy ruchu w górę wraca nagłówek, a dolny pasek się chowa. Na starcie (hero ma własne przyciski) i przy
    // sekcji kontaktu ze stopką (formularz i telefon są na ekranie) dolnego paska nie ma wcale.
    if (!desk.matches) document.documentElement.classList.toggle("cta-on", y > heroH * 0.75 && !!nv?.classList.contains("is-hidden") && finTop > vh * 0.9);
    // Mapa na stronie (telefon): po wybraniu strefy chowamy nagłówek i dolny pasek, żeby nie zasłaniały karty
    if (mapSec) document.documentElement.classList.toggle("mp-focus", !!mapR && mapZoom && mapR.top < vh * 0.5 && mapR.bottom > vh * 0.5);
    if (note) note.classList.toggle("is-away", railBottom < vh * 0.55);
    if (still) return;

    // Hero: lekki zoom tła (tylko gdy hero jest na ekranie)
    if (!sda && heroMedia && y < heroH + 40) put(heroMedia, "transform", `scale(${(1 + clamp(y / heroH) * 0.12).toFixed(4)})`);

    // Zdanie: kadr wideo rośnie do pełnego ekranu (transform zamiast clip-path — liczy to karta graficzna),
    // a napis zapala się miękką krawędzią
    if (sayOn) {
      const k = 1 - ease(clamp((vh - sayR.top) / (vh * 0.95)));
      if (sayFilm && !sda) {
        const sx = 1 - (2 * SI.side * k) / vw, sy = 1 - ((SI.top + SI.bot) * k) / vh;
        const s = Math.min(sx, sy), ty = ((SI.top - SI.bot) * k) / 2;
        put(sayFilm, "transform", `translate3d(0,${ty.toFixed(1)}px,0) scale(${s.toFixed(4)})`);
        put(sayFilm, "borderRadius", k > 0.02 ? "" : "0px");
      }
      if (!sda) put(sayBrand, "opacity", (1 - k).toFixed(3));
      // bez przypinania: start, gdy górna krawędź napisu wjedzie na 90% wysokości ekranu, koniec, gdy dojedzie
      // prawie do góry ekranu (ostatnie słowo jest wtedy jeszcze widoczne) — długi zakres = spokojne zapalanie
      const a = vh * 0.9, b = vh * 0.04;
      const p = clamp((a - textR.top) / (a - b));
      sweep(p);
      put(saySub, "opacity", (0.12 + 0.88 * clamp(p * 1.8 - 0.8)).toFixed(3));
      put(saySub, "transform", `translateY(${((1 - clamp(p * 1.8 - 0.8)) * 10).toFixed(1)}px)`);
    }

    // Panele: następny najeżdża na poprzedni, a poprzedni lekko się cofa (skala + przyciemnienie nakładką)
    if (!sda) panels.forEach((pn, j) => {
      const nx = panels[j + 1];
      const st = nx ? (nx._st ?? HH) : 0;
      const q = nx ? clamp(1 - (panelTops[j + 1] - st) / (vh - st)) : 0;
      const qs = q.toFixed(3);
      if (pn._q === qs) return; pn._q = qs;
      if (pn._dim) pn._dim.style.opacity = (q * 0.1).toFixed(3); // bez skalowania panelu — patrz komentarz w CSS
    });

    // Akordeon: aktywna karta wg pozycji (chyba że ktoś niedawno kliknął)
    if (accTops) {
      let k = 0;
      accTops.forEach((t, j) => { if (t < vh * 0.55) k = j; });
      setAcc(k);
    }
  };
  // Stos paneli: panel przykleja się dopiero, gdy CAŁY jest na ekranie (wysoki panel — gdy jego dół dojedzie do dołu ekranu).
  // Dzięki temu następny panel nigdy nie zakrywa kart, których jeszcze nie było widać.
  const placePanels = () => {
    const hh = headerH(), fr = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--frame")) || 12;
    // telefon: dolny pasek (telefon + konfigurator) zasłania dół ekranu — panel przykleja się nad nim, żeby kropki pod kartami były widoczne
    const cta = document.querySelector(".mobile-cta--fixed");
    const ctaOn = cta && getComputedStyle(cta).display !== "none" && cta.offsetHeight;
    // komputer: pod przyklejonym panelem zostaje wolny pas (~10% ekranu) — po zatrzymaniu panelu następny najpierw
    // wjeżdża w ten pas, a dopiero potem nachodzi na obecny, więc łatwo „wcelować” i zobaczyć panel w całości
    const reserve = innerWidth > 900 ? Math.round(Math.min(110, Math.max(56, innerHeight * 0.1))) : 0;
    const bot = (ctaOn ? cta.offsetHeight + (parseFloat(getComputedStyle(cta).bottom) || 12) + 8 : fr) + reserve;
    document.documentElement.style.setProperty("--pn-bot", bot + "px");
    // ...i o tyle samo większy odstęp między panelami: bez niego następny panel od razu siedziałby w tym pasie
    document.documentElement.style.setProperty("--pn-res", reserve + "px");
    // Panel ma się zatrzymać CAŁY (z tytułem). Jeśli jest wyższy niż ekran: ciaśniejsze odstępy (data-fit),
    // a jeśli to nie wystarczy — niższe karty (--card-h; na telefonie też węższe, żeby zostały pionowe).
    // Gdy karty wyszłyby za małe (bardzo niskie ekrany), zostaje stare zachowanie: panel staje, gdy jego dół dojedzie do dołu ekranu.
    // Góra: panel staje tuż pod krawędzią ekranu (--frame), a nie pod nawigacją — przy przewijaniu w dół nawigacja
    // i tak się chowa, więc zostawiony na nią pas był pustą przestrzenią. Przy przewijaniu w górę nawigacja nachodzi na panel.
    // W panelach nagłówek jest zawsze schowany (patrz update), więc panel może zająć cały ekran między górną krawędzią a dolnym paskiem.
    const top = fr;
    const avail = innerHeight - top - bot;
    // karty mają już tylko tytuł i strzałkę, więc mogą być niższe; telefon: pasek adresu i systemowy zabierają ~130px
    const minCard = innerWidth <= 900 ? 180 : 300;
    panels.forEach((pn) => {
      const inner = pn.querySelector(".panel__in"), card = pn.querySelector(".panel__grid > *");
      pn.removeAttribute("data-fit"); pn.style.removeProperty("--card-h");
      if (!inner || !card || inner.offsetHeight <= avail) return;
      pn.setAttribute("data-fit", "");
      const over = inner.offsetHeight - avail;
      if (over <= 0) return;
      const ch = Math.floor(card.offsetHeight - over);
      if (ch >= minCard) { pn.style.setProperty("--card-h", ch + "px"); pn.setAttribute("data-fit", "h"); }
      else pn.removeAttribute("data-fit");
    });
    panels.forEach((pn) => {
      pn._q = null;
      const st = Math.min(top, innerHeight - pn.offsetHeight - bot);
      if (pn._st !== st) { pn._st = st; pn.style.setProperty("--st", st + "px"); }
    });
    // animacje sterowane scrollem: panel j cofa się na osi czasu panelu j+1 (od wjazdu do momentu przyklejenia)
    panels.forEach((pn, j) => {
      const nx = panels[j + 1];
      if (!pn._vt) { pn._vt = true; pn.style.setProperty("view-timeline", `--pn${j} block`); }
      if (nx) {
        const rng = Math.max(1, innerHeight - nx._st) + "px";
        if (pn._rng !== rng) { pn._rng = rng; pn.style.setProperty("--tl", `--pn${j + 1}`); pn.style.setProperty("--rng", rng); pn.dataset.recede = ""; }
      }
    });
  };
  if (!render) { placePanels(); onLayoutResize(placePanels); document.fonts?.ready.then(placePanels); }

  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  // wybór/zamknięcie strefy w mapie nie zawsze przewija stronę — sprawdzamy stan po kliknięciu
  mapSec?.addEventListener("click", () => { setTimeout(onScroll, 60); setTimeout(onScroll, 700); });
  update();
}
