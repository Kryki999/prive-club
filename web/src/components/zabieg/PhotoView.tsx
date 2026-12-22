"use client";
/* Podgląd zdjęcia na cały ekran: przesuwanie palcem, strzałki, klawiatura; „wstecz” w telefonie zamyka podgląd, a nie stronę.
   Okno „Umów się” otwiera się nad zdjęciem; po jego zamknięciu wracasz do zdjęcia. */
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";

export type Photo = { img: string; title: string; svc: string; href: string; ba?: boolean };
const Ic = ({ id }: { id: string }) => <svg aria-hidden="true"><use href={`#${id}`} /></svg>;

export function PhotoView({ items, at, onClose }: { items: Photo[]; at: number; onClose: () => void }) {
  const track = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [i, setI] = useState(at);
  const p = items[i];
  const go = (k: number) => track.current?.scrollTo({ left: Math.max(0, Math.min(items.length - 1, k)) * track.current.clientWidth, behavior: "smooth" });
  const close = () => { if (history.state?.pv) history.back(); else onClose(); };

  useEffect(() => {
    const t = track.current, back = document.activeElement as HTMLElement | null, html = document.documentElement, prev = html.style.overflow;
    if (t) t.scrollLeft = at * t.clientWidth;
    html.style.overflow = "hidden";
    closeBtn.current?.focus({ preventScroll: true });
    if (!history.state?.pv) history.pushState({ ...history.state, pv: 1 }, "");
    window.addEventListener("popstate", onClose);
    return () => { window.removeEventListener("popstate", onClose); html.style.overflow = prev; back?.focus?.({ preventScroll: true }); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (document.querySelector(".bk")) return; if (e.key === "Escape") close(); if (e.key === "ArrowRight") go(i + 1); if (e.key === "ArrowLeft") go(i - 1); };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  return createPortal(
    <div className="pvw" role="dialog" aria-modal="true" aria-label="Zdjęcia fryzur">
      <div className="pvw__top"><span>{i + 1} / {items.length}</span><button ref={closeBtn} type="button" onClick={close} aria-label="Zamknij"><Ic id="i-close" /></button></div>
      <div className="pvw__track" ref={track} onScroll={(e) => { const t = e.currentTarget; setI(Math.max(0, Math.min(items.length - 1, Math.round(t.scrollLeft / t.clientWidth)))); }}>
        {items.map((x, k) => (
          <div className="pvw__slide" key={x.img} onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
            {Math.abs(k - i) < 3 && <Image src={x.img} alt={`${x.svc}: ${x.title}`} width={720} height={900} />}
          </div>
        ))}
      </div>
      {items.length > 1 && <>
        <button type="button" className="pvw__arr pvw__arr--l" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Poprzednie zdjęcie"><Ic id="i-arrow" /></button>
        <button type="button" className="pvw__arr pvw__arr--r" onClick={() => go(i + 1)} disabled={i === items.length - 1} aria-label="Następne zdjęcie"><Ic id="i-arrow" /></button>
      </>}
      <div className="pvw__bar">
        <p><b>{p.svc}</b><span>{p.title}{p.ba ? " · przed i po" : ""}</span></p>
        <div>
          <a className="pvw__b pvw__b--main" href="#kontakt" data-book="" data-book-src="Zdjęcie fryzury" data-book-what={p.svc}>Chcę taki efekt</a>
          <a className="pvw__b" href={p.href}>O usłudze</a>
        </div>
      </div>
    </div>, document.body);
}
