"use client";
/* Jeden panel „Umów się” dla całej strony. Otwiera go każdy element z data-book:
     data-book=""      → wybór drogi: konsultacja / Booksy / telefon,
     data-book="form"  → od razu formularz konsultacji.
   data-book-what = czego dotyczy (inaczej nazwa zabiegu z nagłówka podstrony), data-book-src = miejsce na stronie.
   Telefon: arkusz od dołu, komputer: okno na środku. Przy okazji liczy kliknięcia w telefon i Booksy w całej witrynie. */
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { BOOKSY, OFFER, PHONE, PHONE_L, captureSource, countStep, placeOf, salonHours, track, whatOf, type Hours } from "@/lib/lead";
import { ConsultForm } from "./ConsultForm";

type View = { v: "choose" | "form"; what: string; place: string } | null;
const I = ({ id }: { id: string }) => <svg aria-hidden="true"><use href={`#i-${id}`} /></svg>;

export function BookingSheet() {
  const [view, setView] = useState<View>(null);
  const [hours, setHours] = useState<Hours | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    captureSource();
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (!t || !t.closest) return;
      const b = t.closest("[data-book]");
      if (b) {
        e.preventDefault(); e.stopPropagation();
        const place = placeOf(b), what = whatOf(b);
        setHours(salonHours());
        setView({ v: b.getAttribute("data-book") === "form" ? "form" : "choose", what, place });
        // zamknij menu, z którego kliknięto (karta ☰ na telefonie, panel „Oferta” na komputerze)
        (document.querySelector('[data-burger][aria-expanded="true"]') as HTMLElement | null)?.click();
        dispatchEvent(new Event("pv:book"));
        track("book_open");
        countStep("umow-1-otwarcie");
        if (b.getAttribute("data-book") === "form") countStep("umow-2-wybor-formularz");
        return;
      }
      const a = t.closest("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const inPanel = !!t.closest(".bk__opt");
      if (href.startsWith("tel:")) { if (inPanel) countStep("umow-2-wybor-telefon"); track("phone"); }
      else if (href.includes("booksy.com")) { if (inPanel) countStep("umow-2-wybor-booksy"); track("booksy"); }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (!view) return;
    document.documentElement.classList.add("bk-open");
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setView(null); };
    // telefon: tło nie przewija się pod panelem — przesuwanie palcem działa tylko w treści panelu, gdy ta się przewija
    const onMove = (e: TouchEvent) => {
      const box = (e.target as Element | null)?.closest?.(".bk__box") as HTMLElement | null;
      if (!box || box.scrollHeight <= box.clientHeight + 1) e.preventDefault();
    };
    addEventListener("keydown", onKey);
    document.addEventListener("touchmove", onMove, { passive: false });
    return () => {
      document.documentElement.classList.remove("bk-open"); removeEventListener("keydown", onKey);
      document.removeEventListener("touchmove", onMove);
    };
  }, [view]);

  if (!mounted || !view) return null;
  const close = () => setView(null);

  return createPortal(
    <div className="bk" role="dialog" aria-modal="true" aria-label="Umów się">
      <button className="bk__scrim" type="button" aria-label="Zamknij" onClick={close} />
      <div className={`bk__box bk__box--${view.v}`}>
        <div className="bk__top">
          {view.v === "form"
            ? <button className="bk__back" type="button" onClick={() => setView({ ...view, v: "choose" })}><I id="arrow-l" />Inne sposoby</button>
            : <span className="bk__k">Umów się</span>}
          <button className="bk__x" type="button" onClick={close} aria-label="Zamknij"><I id="close" /></button>
        </div>

        {view.v === "choose" ? (
          <div className="bk__choose">
            <h2 className="bk__t">Jak chcesz <em>się umówić?</em></h2>
            <div className="bk__opts">
              <button type="button" className="bk__opt bk__opt--main" onClick={() => { countStep("umow-2-wybor-formularz"); setView({ ...view, v: "form" }); }}>
                <span className="bk__ic"><I id="cal" /></span>
                <span className="bk__ot"><b>{OFFER.title}</b><span>Zostaw numer, oddzwonimy i doradzimy. Bez zobowiązań.</span></span>
                <span className="bk__tag">Najprościej</span>
                <I id="arrow" />
              </button>
              <a className="bk__opt" href={BOOKSY} target="_blank" rel="noopener">
                <span className="bk__ic bk__ic--b">B</span>
                <span className="bk__ot"><b>Zarezerwuj w Booksy</b><span>Wybierz termin i zarezerwuj od razu.</span></span>
                <I id="arrow" />
              </a>
              <a className="bk__opt" href={`tel:${PHONE}`}>
                <span className="bk__ic"><I id="phone" /></span>
                <span className="bk__ot"><b>Zadzwoń: {PHONE_L}</b><span className={hours?.open ? "bk__open" : "bk__closed"}>{hours?.label}</span></span>
                <I id="arrow" />
              </a>
            </div>
            <p className="bk__trust"><b>4,9</b> na Booksy · 2000+ opinii · w Gdańsku od 2012</p>
          </div>
        ) : (
          <ConsultForm what={view.what} place={view.place} onDone={close} />
        )}
      </div>
    </div>,
    document.body,
  );
}
