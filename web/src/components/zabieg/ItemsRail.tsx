"use client";
/* Zabiegi działu w poziomej karuzeli z filtrem „co chcesz poprawić” — dla działów z wieloma zabiegami
   (zamiast ściany kart). Pozycje bez goals (np. analiza skóry) widać przy każdym filtrze. */
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Category } from "@/data/kategorie";
import { attachRail, type Rail } from "@/lib/rail";

const Arrow = () => <svg aria-hidden="true"><use href="#i-arrow" /></svg>;

export function ItemsRail({ items, filters }: { items: Category["items"]; filters: string[] }) {
  const [f, setF] = useState<string | null>(null);
  const [edge, setEdge] = useState({ l: true, r: false });
  const ref = useRef<HTMLDivElement>(null);
  const rail = useRef<Rail | null>(null);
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

    const r = attachRail(t, ".lc-card");
    rail.current = r;
    return () => {
      t.removeEventListener("scroll", upd); window.removeEventListener("resize", upd);
      r.destroy();
      rail.current = null;
    };
  }, [f]);
  const go = (d: number) => rail.current?.go(d);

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
            <span className="lc-card__img"><Image src={it.img} alt={it.name} fill sizes="(max-width: 760px) 74vw, 26vw" />{it.from && <span className="lc-card__from">{it.from}</span>}</span>
            <span className="lc-card__body">
              <span className="lc-card__name">{it.name}</span>
              <span className="lc-card__tags">{it.tags.map((t) => <span key={t} className="otile__tag">{t}</span>)}</span>
              <span className="lc-card__go" aria-hidden="true"><Arrow /></span>
            </span>
          </a>
        ))}
        <a className="lc-card lc-card--cta" href="#kontakt" data-book="form" data-book-src="Karta: Nie wiesz, co wybrać?" data-book-what="Nie wiem jeszcze, chcę porady">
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
