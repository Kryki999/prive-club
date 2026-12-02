"use client";
/* Poziomy rząd kart: na dotyku przewija przeglądarka, myszką można przeciągać (po przeciągnięciu klik nie otwiera linku).
   auto  = samoczynny krok co N ms (pauza: kursor nad rzędem, dotyk, rząd poza ekranem, karta przeglądarki w tle).
   flow  = ciągły, płynny ruch (px/s) jak pasek rolek — bez przeskoków; pauza jak przy auto. Wymaga loop.
   loop  = niekończąca się karuzela: karty są w 3 kopiach, rząd startuje od środkowej i po każdym ruchu
           po cichu wraca do niej o pełną kopię — po ostatniej karcie płynnie wjeżdża pierwsza (bez cofania). */
import { Children, Fragment, cloneElement, isValidElement, useEffect, useRef, type ReactNode } from "react";

export function DragRow({ className, children, label, auto, loop, flow }: { className: string; children: ReactNode; label?: string; auto?: number; loop?: boolean; flow?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const items = Children.toArray(children);
  useEffect(() => {
    const t = ref.current;
    if (!t) return;
    const n = items.length;
    const stepW = () => {
      const box = (t.querySelector(".drow__track") as HTMLElement | null) ?? t;
      const card = box.firstElementChild as HTMLElement | null;
      return (card?.offsetWidth ?? 300) + parseFloat(getComputedStyle(box).columnGap || "12");
    };
    // pętla: trzymaj pozycję w środkowej kopii
    const setW = () => stepW() * n;
    const norm = () => {
      if (!loop) return;
      const w = setW();
      if (t.scrollLeft < w * 0.5) t.scrollLeft += w;
      else if (t.scrollLeft >= w * 1.5) t.scrollLeft -= w;
    };
    if (loop && !flow) { t.style.scrollSnapType = "none"; t.scrollLeft = setW(); t.style.scrollSnapType = ""; }
    let endT = 0;
    const onScroll = () => { window.clearTimeout(endT); endT = window.setTimeout(norm, 140); };
    t.addEventListener("scroll", onScroll, { passive: true });

    // przeciąganie myszką
    let x0 = 0, s0 = 0, down = false, moved = false;
    const pd = (e: PointerEvent) => { if (flow || e.pointerType !== "mouse" || e.button !== 0) return; down = true; moved = false; x0 = e.clientX; s0 = t.scrollLeft; };
    const pm = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - x0;
      if (!moved && Math.abs(dx) > 6) { moved = true; t.classList.add("is-drag"); t.setPointerCapture(e.pointerId); }
      if (moved) t.scrollLeft = s0 - dx;
    };
    const pu = () => {
      if (!down) return;
      down = false;
      if (!moved) return;
      t.classList.remove("is-drag");
      const st = stepW();
      t.scrollTo({ left: Math.round(t.scrollLeft / st) * st, behavior: "smooth" });
    };
    const clk = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };

    // samoczynne przewijanie
    let timer = 0, vis = false, hold = false;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = () => {
      if (!vis || hold || down || document.hidden) return;
      const end = t.scrollLeft >= t.scrollWidth - t.clientWidth - 4;
      t.scrollTo({ left: !loop && end ? 0 : t.scrollLeft + stepW(), behavior: "smooth" });
    };
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; }, { threshold: 0.35 });
    if (auto && !reduce) { io.observe(t); timer = window.setInterval(tick, auto); }
    // ciągły ruch: animacja przesunięcia całej ścieżki (karta graficzna, płynnie także na telefonie),
    // jedna kopia kart = jeden obieg; pauza przy kursorze / dotyku / poza ekranem
    const raf = 0;
    let anim: Animation | null = null;
    const track = t.querySelector<HTMLElement>(".drow__track");
    const build = () => {
      if (!track) return;
      const w = setW(); if (!w) return;
      const pr = anim ? (anim.currentTime as number || 0) / ((anim.effect?.getTiming().duration as number) || 1) : 0;
      anim?.cancel();
      const dur = (w / flow!) * 1000;
      anim = track.animate([{ transform: "translate3d(0,0,0)" }, { transform: `translate3d(${-w}px,0,0)` }], { duration: dur, iterations: Infinity });
      anim.currentTime = (pr % 1) * dur;
      sync();
    };
    const sync = () => { if (!anim) return; if (vis && !hold && !document.hidden) anim.play(); else anim.pause(); };
    let ioFlow: IntersectionObserver | null = null;
    if (flow && loop && !reduce) {
      t.classList.add("is-flow");
      ioFlow = new IntersectionObserver(([e]) => { vis = e.isIntersecting; sync(); }, { threshold: 0.1 });
      ioFlow.observe(t);
      build();
      window.addEventListener("resize", build);
      document.addEventListener("visibilitychange", sync);
    }
    const enter = (e: PointerEvent) => { if (e.pointerType === "mouse") { hold = true; sync(); } };
    const leave = () => { hold = false; sync(); };
    const touch = () => { hold = true; sync(); window.setTimeout(() => { hold = false; sync(); }, 2500); };

    t.addEventListener("pointerenter", enter); t.addEventListener("pointerleave", leave); t.addEventListener("touchstart", touch, { passive: true });
    t.addEventListener("pointerdown", pd); t.addEventListener("pointermove", pm);
    t.addEventListener("pointerup", pu); t.addEventListener("pointercancel", pu); t.addEventListener("click", clk, true);
    return () => {
      window.clearInterval(timer); window.clearTimeout(endT); cancelAnimationFrame(raf); io.disconnect(); ioFlow?.disconnect(); anim?.cancel();
      window.removeEventListener("resize", build); document.removeEventListener("visibilitychange", sync);
      t.removeEventListener("scroll", onScroll);
      t.removeEventListener("pointerenter", enter); t.removeEventListener("pointerleave", leave); t.removeEventListener("touchstart", touch);
      t.removeEventListener("pointerdown", pd); t.removeEventListener("pointermove", pm);
      t.removeEventListener("pointerup", pu); t.removeEventListener("pointercancel", pu); t.removeEventListener("click", clk, true);
    };
  }, [auto, loop, flow, items.length]);
  const copies = loop ? [0, 1, 2] : [0];
  const cards = copies.map((c) => (
        <Fragment key={c}>
          {items.map((it, i) =>
            c === 1 || !loop || !isValidElement(it)
              ? <Fragment key={`${c}-${i}`}>{it}</Fragment>
              : cloneElement(it as React.ReactElement<Record<string, unknown>>, { key: `${c}-${i}`, "aria-hidden": true }))}
        </Fragment>
  ));
  return (
    <div className={`drow ${className}${flow ? " drow--flow" : ""}`} ref={ref} aria-label={label}>
      {flow ? <div className="drow__track">{cards}</div> : cards}
    </div>
  );
}
