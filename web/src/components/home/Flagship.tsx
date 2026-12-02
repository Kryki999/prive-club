"use client";
/* Zabiegi flagowe: jeden panel pod kafelkami oferty, w nim karuzela konkretnych zabiegów.
   Kafle wyżej = działy (cała oferta). Diagnostyka jest w sekcji „Najpierw diagnoza, potem zabieg” (VisitSteps). */
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FLAGSHIP } from "@/data/home";

const Arrow = ({ l }: { l?: boolean }) => <svg aria-hidden="true"><use href={l ? "#i-arrow-l" : "#i-arrow"} /></svg>;

export function Flagship() {
  const track = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  // kropki pod karuzelą: aktywna = karta przy lewej krawędzi (na końcu przewijania — ostatnia)
  useEffect(() => {
    const t = track.current;
    if (!t) return;
    const on = () => {
      const card = t.querySelector<HTMLElement>(".fcard");
      const step = (card?.offsetWidth ?? 300) + parseFloat(getComputedStyle(t).columnGap || "14");
      const end = t.scrollLeft >= t.scrollWidth - t.clientWidth - 4;
      setCur(end ? FLAGSHIP.length : Math.round(t.scrollLeft / step));
    };
    t.addEventListener("scroll", on, { passive: true });
    // przeciąganie myszką (na dotyku przewija przeglądarka); po przeciągnięciu klik w kartę nie otwiera linku
    let x0 = 0, s0 = 0, down = false, moved = false;
    const pd = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true; moved = false; x0 = e.clientX; s0 = t.scrollLeft;
    };
    const pm = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - x0;
      if (!moved && Math.abs(dx) > 6) { moved = true; t.classList.add("is-drag"); t.setPointerCapture(e.pointerId); }
      if (moved) t.scrollLeft = s0 - dx;
    };
    const pu = () => {
      if (!down) return;
      down = false;
      if (moved) {
        t.classList.remove("is-drag");
        const card = t.querySelector<HTMLElement>(".fcard");
        const step = (card?.offsetWidth ?? 300) + parseFloat(getComputedStyle(t).columnGap || "14");
        t.scrollTo({ left: Math.round(t.scrollLeft / step) * step, behavior: "smooth" });
      }
    };
    const clk = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
    t.addEventListener("pointerdown", pd);
    t.addEventListener("pointermove", pm);
    t.addEventListener("pointerup", pu);
    t.addEventListener("pointercancel", pu);
    t.addEventListener("click", clk, true);
    return () => {
      t.removeEventListener("scroll", on);
      t.removeEventListener("pointerdown", pd); t.removeEventListener("pointermove", pm);
      t.removeEventListener("pointerup", pu); t.removeEventListener("pointercancel", pu);
      t.removeEventListener("click", clk, true);
    };
  }, []);
  const to = (k: number) => {
    const t = track.current;
    const card = t?.querySelectorAll<HTMLElement>(".fcard")[k];
    if (t && card) t.scrollTo({ left: card.offsetLeft - t.offsetLeft - parseFloat(getComputedStyle(t).paddingLeft), behavior: "smooth" });
  };
  const go = (d: number) => {
    const t = track.current;
    if (!t) return;
    const card = t.querySelector<HTMLElement>(".fcard");
    t.scrollBy({ left: d * ((card?.offsetWidth ?? 300) + 14) * 2, behavior: "smooth" });
  };
  return (
    <div className="fwrap">
      <section className="panel panel--lilac flag" id="zabiegi" aria-labelledby="flag-t">
        <div className="panel__in flag__in">
        <div className="flag__head">
          <div>
            <h2 className="h2 flag__t" id="flag-t">Najczęściej wybierane <em>zabiegi</em></h2>
          </div>
          <div className="flag__aside">
            <p className="flag__lead">Od nich najczęściej zaczynają nasze klientki. Na konsultacji dobierzemy ten, który będzie dla Ciebie najlepszy.</p>
            <div className="flag__nav">
              <button type="button" className="flag__btn" aria-label="Poprzednie zabiegi" onClick={() => go(-1)}><Arrow l /></button>
              <button type="button" className="flag__btn" aria-label="Następne zabiegi" onClick={() => go(1)}><Arrow /></button>
            </div>
          </div>
        </div>
        <div className="flag__track" ref={track}>
          {FLAGSHIP.map((f) => (
            <a key={f.name} className="fcard" href={f.href} draggable={false}>
              <span className="fcard__img">
                <Image src={f.img} alt="" fill sizes="(max-width: 760px) 72vw, 300px" draggable={false} />
              </span>
              <span className="fcard__body">
                <span className="fcard__name">{f.name}</span>
                <span className="fcard__for">{f.for}</span>
                <span className="fcard__more">Szczegóły zabiegu <Arrow /></span>
              </span>
            </a>
          ))}
          {/* ostatnia karta: dla niezdecydowanych — prowadzi do konfiguratora (mapa ciała niżej) */}
          <a className="fcard fcard--cta" href="#mapa" draggable={false}>
            <span className="fcard__body">
              <span className="fcard__name">Nie wiesz, który zabieg wybrać?</span>
              <span className="fcard__for">Wskaż na sylwetce, co chcesz poprawić, a pokażemy zabiegi, które Ci pomogą.</span>
              <span className="fcard__btn">Dobierz zabieg <Arrow /></span>
            </span>
          </a>
        </div>
        <div className="cdots flag__dots" role="tablist" aria-label="Przewijanie zabiegów">
          {[...FLAGSHIP.map((f) => f.name), "Dobierz zabieg"].map((n, k) => (
            <button key={n} type="button" role="tab" aria-selected={cur === k} aria-label={n} onClick={() => to(k)} />
          ))}
        </div>
        <a className="flag__cta" href="#kontakt">Nie wiesz, który zabieg wybrać? <b>Umów konsultację z diagnozą</b> <Arrow /></a>
        </div>
      </section>
    </div>
  );
}
