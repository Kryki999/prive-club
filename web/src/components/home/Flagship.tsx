"use client";
/* Zabiegi flagowe: jeden panel pod kafelkami oferty, w nim karuzela konkretnych zabiegów.
   Kafle wyżej = działy (cała oferta). Diagnostyka jest w sekcji „Najpierw diagnoza, potem zabieg” (VisitSteps). */
import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { FLAGSHIP, HAIR_TOP } from "@/data/home";

type Item = { name: string; for: string; img: string; href: string };
type Props = {
  id: string; title: ReactNode; lead: string; items: Item[]; more: string; navLabel: string;
  first?: { name: string; for: string; btn: string; href: string };
  last?: { name: string; for: string; btn: string; href: string };
  cta?: { text: string; b: string; href: string };
  tone?: string;
};

const Arrow = ({ l }: { l?: boolean }) => <svg aria-hidden="true"><use href={l ? "#i-arrow-l" : "#i-arrow"} /></svg>;

/* Najczęściej wybierane zabiegi (kosmetologia) */
export function Flagship() {
  return (
    <FlagCarousel id="zabiegi" title={<>Najczęściej wybierane <em>zabiegi</em></>} items={FLAGSHIP} more="Szczegóły zabiegu" navLabel="zabiegi"
      lead="Od nich najczęściej zaczynają nasze klientki. Na konsultacji dobierzemy ten, który będzie dla Ciebie najlepszy."
      last={{ name: "Nie wiesz, który zabieg wybrać?", for: "Wskaż na sylwetce, co chcesz poprawić, a pokażemy zabiegi, które Ci pomogą.", btn: "Dobierz zabieg", href: "#mapa" }}
      cta={{ text: "Nie wiesz, który zabieg wybrać?", b: "Umów konsultację z diagnozą", href: "#kontakt" }} />
  );
}

/* Fryzjer: jedna karuzela — pierwsza karta to cały dział, dalej 4 usługi, które salon chce pokazywać (ustalone z właścicielką) */
export function HairTop() {
  return (
    <FlagCarousel id="fryzjer" tone="hair" title={<>Salon <em>fryzjerski</em></>} items={HAIR_TOP} more="Szczegóły usługi" navLabel="usługi fryzjerskie"
      lead="Fryzjer i stylizacja, przedłużanie, rekonstrukcja i keratyna. W tym samym miejscu co zabiegi."
      first={{ name: "Cała oferta fryzjerska", for: "Strzyżenie, koloryzacja, pielęgnacja i stylizacja. Dla kobiet i mężczyzn.", btn: "Zobacz ofertę", href: "https://prive-club.pl/fryzjer/" }}
      cta={{ text: "Masz pytanie o włosy?", b: "Zadzwoń do salonu", href: "tel:+48506815708" }} />
  );
}

function FlagCarousel({ id, title, lead, items, more, navLabel, first, last, cta, tone }: Props) {
  const total = items.length + (first ? 1 : 0) + (last ? 1 : 0);
  const names = [...(first ? [first.name] : []), ...items.map((f) => f.name), ...(last ? [last.btn] : [])];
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
      setCur(end ? total - 1 : Math.round(t.scrollLeft / step));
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
  }, [total]);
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
      <section className={`panel panel--lilac flag${tone ? ` flag--${tone}` : ""}`} id={id} aria-labelledby={`${id}-t`}>
        <div className="panel__in flag__in">
        <div className="flag__head">
          <div>
            <h2 className="h2 flag__t" id={`${id}-t`}>{title}</h2>
          </div>
          <div className="flag__aside">
            <p className="flag__lead">{lead}</p>
            <div className="flag__nav">
              <button type="button" className="flag__btn" aria-label={`Poprzednie: ${navLabel}`} onClick={() => go(-1)}><Arrow l /></button>
              <button type="button" className="flag__btn" aria-label={`Następne: ${navLabel}`} onClick={() => go(1)}><Arrow /></button>
            </div>
          </div>
        </div>
        <div className="flag__track" ref={track}>
          {/* pierwsza karta (opcjonalna): wejście do całego działu */}
          {first && (
            <a className="fcard fcard--cta fcard--first" href={first.href} draggable={false}>
              <span className="fcard__body">
                <span className="fcard__name">{first.name}</span>
                <span className="fcard__for">{first.for}</span>
                <span className="fcard__btn">{first.btn} <Arrow /></span>
              </span>
            </a>
          )}
          {items.map((f) => (
            <a key={f.name} className="fcard" href={f.href} draggable={false}>
              <span className="fcard__img">
                <Image src={f.img} alt="" fill sizes="(max-width: 760px) 72vw, 300px" draggable={false} />
              </span>
              <span className="fcard__body">
                <span className="fcard__name">{f.name}</span>
                <span className="fcard__for">{f.for}</span>
                <span className="fcard__more">{more} <Arrow /></span>
              </span>
            </a>
          ))}
          {/* ostatnia karta (opcjonalna): dla niezdecydowanych */}
          {last && (
            <a className="fcard fcard--cta" href={last.href} draggable={false}>
              <span className="fcard__body">
                <span className="fcard__name">{last.name}</span>
                <span className="fcard__for">{last.for}</span>
                <span className="fcard__btn">{last.btn} <Arrow /></span>
              </span>
            </a>
          )}
        </div>
        <div className="cdots flag__dots" role="tablist" aria-label={`Przewijanie: ${navLabel}`}>
          {names.map((n, k) => (
            <button key={n} type="button" role="tab" aria-selected={cur === k} aria-label={n} onClick={() => to(k)} />
          ))}
        </div>
        {cta && <a className="flag__cta" href={cta.href}>{cta.text} <b>{cta.b}</b> <Arrow /></a>}
        </div>
      </section>
    </div>
  );
}
