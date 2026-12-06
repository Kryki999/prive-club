"use client";
/* Zabiegi działu w poziomej karuzeli z filtrem „co chcesz poprawić” — dla działów z wieloma zabiegami
   (zamiast ściany kart). Pozycje bez goals (np. analiza skóry) widać przy każdym filtrze. */
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Category } from "@/data/kategorie";

const Arrow = () => <svg aria-hidden="true"><use href="#i-arrow" /></svg>;

export function ItemsRail({ items, filters }: { items: Category["items"]; filters: string[] }) {
  const [f, setF] = useState<string | null>(null);
  const [edge, setEdge] = useState({ l: true, r: false });
  const ref = useRef<HTMLDivElement>(null);
  const list = f ? items.filter((i) => !i.goals || i.goals.includes(f)) : items;

  const upd = () => {
    const t = ref.current;
    if (!t) return;
    setEdge({ l: t.scrollLeft < 8, r: t.scrollLeft > t.scrollWidth - t.clientWidth - 8 });
  };
  useEffect(() => {
    const t = ref.current;
    if (!t) return;
    t.scrollTo({ left: 0 });
    upd();
    t.addEventListener("scroll", upd, { passive: true });
    window.addEventListener("resize", upd);

    /* przeciąganie myszką (na dotyku przewija przeglądarka); po przeciągnięciu klik nie otwiera karty */
    let x0 = 0, s0 = 0, down = false, moved = false;
    const pd = (e: PointerEvent) => { if (e.pointerType !== "mouse" || e.button !== 0) return; down = true; moved = false; x0 = e.clientX; s0 = t.scrollLeft; };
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
      const first = t.children[0] as HTMLElement | undefined;
      const st = (first?.offsetWidth ?? 300) + parseFloat(getComputedStyle(t).columnGap || "14");
      const to = Math.round(t.scrollLeft / st) * st;
      t.classList.remove("is-drag");
      t.scrollTo({ left: to, behavior: "smooth" });
    };
    const clk = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
    const nodrag = (e: DragEvent) => e.preventDefault();
    t.addEventListener("pointerdown", pd); t.addEventListener("pointermove", pm);
    t.addEventListener("pointerup", pu); t.addEventListener("pointercancel", pu);
    t.addEventListener("click", clk, true); t.addEventListener("dragstart", nodrag);
    return () => {
      t.removeEventListener("scroll", upd); window.removeEventListener("resize", upd);
      t.removeEventListener("pointerdown", pd); t.removeEventListener("pointermove", pm);
      t.removeEventListener("pointerup", pu); t.removeEventListener("pointercancel", pu);
      t.removeEventListener("click", clk, true); t.removeEventListener("dragstart", nodrag);
    };
  }, [f]);
  const go = (d: number) => {
    const t = ref.current;
    if (t) t.scrollBy({ left: d * t.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="lc-rail">
      <div className="lc-rail__bar">
        <div className="lc-rail__chips" role="group" aria-label="Filtruj zabiegi">
          <button type="button" aria-pressed={f === null} onClick={() => setF(null)}>Wszystkie <span>{items.length}</span></button>
          {filters.map((x) => (
            <button key={x} type="button" aria-pressed={f === x} onClick={() => setF(f === x ? null : x)}>{x}</button>
          ))}
        </div>
        <div className="lc-rail__nav">
          <button type="button" aria-label="Poprzednie" disabled={edge.l} onClick={() => go(-1)}><Arrow /></button>
          <button type="button" aria-label="Następne" disabled={edge.r} onClick={() => go(1)}><Arrow /></button>
        </div>
      </div>
      <div className="lc-rail__track" ref={ref}>
        {list.map((it) => (
          <a key={it.name} className="lc-card" href={it.href}>
            <span className="lc-card__img"><Image src={it.img} alt="" fill sizes="(max-width: 760px) 74vw, 26vw" />{it.from && <span className="lc-card__from">{it.from}</span>}</span>
            <span className="lc-card__body">
              <span className="lc-card__name">{it.name}</span>
              <span className="lc-card__tags">{it.tags.map((t) => <span key={t} className="otile__tag">{t}</span>)}</span>
              <span className="lc-card__go" aria-hidden="true"><Arrow /></span>
            </span>
          </a>
        ))}
        <a className="lc-card lc-card--cta" href="#kontakt">
          <span className="lc-card__body">
            <span className="lc-card__name">Nie wiesz, który zabieg wybrać?</span>
            <span className="lc-card__txt">Na konsultacji ocenimy skórę i dobierzemy zabieg do Twojego problemu.</span>
            <span className="fcard__btn">Umów konsultację <Arrow /></span>
          </span>
        </a>
      </div>
    </div>
  );
}
