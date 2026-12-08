/* Płynna karuzela na desktopie (mysz, gładzik). Na dotyku przewija przeglądarka z natywnym przyciąganiem (CSS scroll-snap).
   Wcześniej: przeciąganie ustawiało scrollLeft, a po puszczeniu włączało się przyciąganie CSS i jednocześnie
   scrollTo({ behavior: "smooth" }) — dwa ruchy walczyły ze sobą, karty „przeskakiwały”. Teraz:
   - na urządzeniach z kursorem przyciąganie CSS jest wyłączone (.is-rail), ruch liczymy sami w requestAnimationFrame;
   - przeciąganie ma bezwładność: po puszczeniu rząd jedzie dalej zgodnie z prędkością ręki i zatrzymuje się na najbliższej karcie;
   - strzałki przesuwają o tyle kart, ile mieści się na ekranie, tym samym łagodnym ruchem;
   - po przewinięciu gładzikiem rząd delikatnie dociąga do najbliższej karty. */

export type Rail = { go: (dir: number) => void; to: (k: number) => void; destroy: () => void };

const ease = (t: number) => 1 - Math.pow(1 - t, 3);

export function attachRail(track: HTMLElement, itemSelector = ":scope > *"): Rail {
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (fine) track.classList.add("is-rail");

  const items = () => Array.from(track.querySelectorAll<HTMLElement>(itemSelector)).filter((el) => el.offsetParent !== null);
  const pad = () => parseFloat(getComputedStyle(track).scrollPaddingLeft) || parseFloat(getComputedStyle(track).paddingLeft) || 0;
  const max = () => track.scrollWidth - track.clientWidth;
  /* pozycje, na których może się zatrzymać rząd: lewa krawędź każdej karty (z odstępem) + sam koniec */
  const stops = () => {
    const base = track.getBoundingClientRect().left - track.scrollLeft + pad();
    const m = max();
    const s = items().map((el) => Math.min(m, Math.max(0, Math.round(el.getBoundingClientRect().left - base))));
    s.push(m);
    return Array.from(new Set(s)).sort((a, b) => a - b);
  };
  const nearest = (x: number) => stops().reduce((best, s) => (Math.abs(s - x) < Math.abs(best - x) ? s : best), 0);

  let raf = 0;
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  const animate = (target: number, ms?: number) => {
    stop();
    const from = track.scrollLeft;
    const to = Math.min(max(), Math.max(0, target));
    const dist = Math.abs(to - from);
    if (dist < 1) return;
    if (reduce) { track.scrollLeft = to; return; }
    const dur = ms ?? Math.min(720, 280 + dist * 0.45);
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      track.scrollLeft = from + (to - from) * ease(p);
      if (p < 1) raf = requestAnimationFrame(step);
      else raf = 0;
    };
    raf = requestAnimationFrame(step);
  };

  /* przeciąganie myszką z bezwładnością */
  let down = false, moved = false, x0 = 0, s0 = 0;
  let samples: { x: number; t: number }[] = [];
  const pd = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    stop();
    down = true; moved = false; x0 = e.clientX; s0 = track.scrollLeft; samples = [{ x: e.clientX, t: e.timeStamp }];
  };
  const pm = (e: PointerEvent) => {
    if (!down) return;
    const dx = e.clientX - x0;
    if (!moved && Math.abs(dx) > 5) { moved = true; track.classList.add("is-drag"); track.setPointerCapture(e.pointerId); }
    if (!moved) return;
    track.scrollLeft = s0 - dx;
    samples.push({ x: e.clientX, t: e.timeStamp });
    if (samples.length > 6) samples.shift();
  };
  const pu = (e: PointerEvent) => {
    if (!down) return;
    down = false;
    if (!moved) return;
    track.classList.remove("is-drag");
    const a = samples[0], b = samples[samples.length - 1];
    const dt = Math.max(1, b.t - a.t);
    const v = e.timeStamp - b.t > 90 ? 0 : (b.x - a.x) / dt; // px/ms; ręka zatrzymana przed puszczeniem = bez rzutu
    const projected = track.scrollLeft - v * 260;
    animate(nearest(projected));
  };
  const clk = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
  const nodrag = (e: DragEvent) => e.preventDefault();

  /* gładzik / kółko: po zakończeniu przewijania dociągnij do najbliższej karty */
  let wheelT = 0;
  const wheel = (e: WheelEvent) => {
    if (Math.abs(e.deltaX) < Math.abs(e.deltaY) && !e.shiftKey) return;
    stop();
    window.clearTimeout(wheelT);
    wheelT = window.setTimeout(() => { if (!down) animate(nearest(track.scrollLeft), 360); }, 160);
  };

  if (fine) {
    track.addEventListener("pointerdown", pd);
    track.addEventListener("pointermove", pm);
    track.addEventListener("pointerup", pu);
    track.addEventListener("pointercancel", pu);
    track.addEventListener("click", clk, true);
    track.addEventListener("dragstart", nodrag);
    track.addEventListener("wheel", wheel, { passive: true });
  }

  const go = (dir: number) => {
    const s = stops();
    const cur = track.scrollLeft;
    const first = items()[0];
    const gap = parseFloat(getComputedStyle(track).columnGap) || 14;
    const per = first ? Math.max(1, Math.floor((track.clientWidth + gap) / (first.offsetWidth + gap))) : 1;
    const idx = s.reduce((bi, v, i) => (Math.abs(v - cur) < Math.abs(s[bi] - cur) ? i : bi), 0);
    const next = Math.min(s.length - 1, Math.max(0, idx + dir * per));
    if (fine) animate(s[next]);
    else track.scrollTo({ left: s[next], behavior: "smooth" });
  };
  const to = (k: number) => {
    const s = stops();
    const v = s[Math.min(k, s.length - 1)] ?? 0;
    if (fine) animate(v);
    else track.scrollTo({ left: v, behavior: "smooth" });
  };

  return {
    go, to,
    destroy: () => {
      stop(); window.clearTimeout(wheelT);
      track.classList.remove("is-rail", "is-drag");
      track.removeEventListener("pointerdown", pd); track.removeEventListener("pointermove", pm);
      track.removeEventListener("pointerup", pu); track.removeEventListener("pointercancel", pu);
      track.removeEventListener("click", clk, true); track.removeEventListener("dragstart", nodrag);
      track.removeEventListener("wheel", wheel);
    },
  };
}
