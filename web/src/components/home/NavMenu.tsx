"use client";
/* Nawigacja po ofercie:
   OfferMenu  — komputer: przycisk „Oferta” rozwija panel z wyszukiwarką, działami (po 4–5 najczęściej wybieranych
                zabiegów + „Wszystkie”) i kartą konfiguratora;
   SheetMenu  — telefon: zawartość karty menu (☰): wyszukiwarka, działy do rozwinięcia, strony, szybki zapis.
   Dane (lekkie: same nazwy i adresy) przychodzą z Nav.tsx, które czyta je z src/data/nav.ts. */
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { NavDept, NavItem } from "@/data/nav";
import { BOOKSY, PHONE, PHONE_L, salonHours } from "@/lib/lead";

const Arrow = () => <svg aria-hidden="true"><use href="#i-arrow" /></svg>;
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ł/g, "l");
const POPULAR = ["Naczynka", "Przebarwienia", "Cellulit", "Wypadanie włosów", "Keratyna", "Peeling", "Depilacja"];

function useSearch(list: NavItem[], q: string) {
  return useMemo(() => {
    /* odmiana: „naczynka” ma trafić w „naczynek”, „włosy” w „włosów” — porównujemy rdzeń słowa */
    const t = norm(q).trim().split(/\s+/).filter(Boolean).map((w) => (w.length > 5 ? w.slice(0, w.length - 2) : w.length > 3 ? w.slice(0, w.length - 1) : w));
    if (!t.length) return [];
    const scored = list.map((it) => {
      const n = norm(it.name), all = `${n} ${norm(it.tags)} ${norm(it.dept)}`;
      if (!t.every((w) => all.includes(w))) return null;
      const score = (t.every((w) => n.includes(w)) ? 10 : 0) + (n.startsWith(t[0]) ? 5 : 0) + (it.dept === "Dział" ? 2 : 0);
      return { it, score };
    }).filter(Boolean) as { it: NavItem; score: number }[];
    return scored.sort((a, b) => b.score - a.score).slice(0, 8).map((x) => x.it);
  }, [list, q]);
}

function SearchBox({ list, autoFocus, onPick }: { list: NavItem[]; autoFocus?: boolean; onPick?: () => void }) {
  const [q, setQ] = useState("");
  const res = useSearch(list, q);
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { if (autoFocus) ref.current?.focus(); }, [autoFocus]);
  return (
    <div className="nsr">
      <label className="nsr__box">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
        <input ref={ref} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Szukaj zabiegu, np. naczynka" aria-label="Szukaj zabiegu"
          onKeyDown={(e) => { if (e.key === "Enter" && res[0]) { location.href = res[0].href; onPick?.(); } }} />
        {q && <button type="button" className="nsr__x" onClick={() => setQ("")} aria-label="Wyczyść"><svg><use href="#i-close" /></svg></button>}
      </label>
      {q ? (
        res.length ? (
          <ul className="nsr__res">{res.map((r) => <li key={r.href}><a href={r.href} onClick={onPick}><b>{r.name}</b><span>{r.dept === "Dział" ? "Cały dział" : r.dept}</span><Arrow /></a></li>)}</ul>
        ) : (
          <p className="nsr__none">Nic nie znaleźliśmy. <a href="#kontakt" data-book="form" data-book-what={q}>Zapytaj nas o „{q}”</a></p>
        )
      ) : (
        <div className="nsr__pop"><span>Często szukane:</span>{POPULAR.map((p) => <button key={p} type="button" onClick={() => setQ(p)}>{p}</button>)}</div>
      )}
    </div>
  );
}

export function OfferMenu({ depts, search }: { depts: NavDept[]; search: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    if (!open) return;
    const out = (e: MouseEvent) => { const t = e.target as Node; if (t.isConnected && !wrap.current?.contains(t) && !panel.current?.contains(t)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const shut = () => setOpen(false);
    document.addEventListener("click", out); addEventListener("keydown", esc); addEventListener("pv:book", shut);
    document.documentElement.classList.add("nmg-open");
    return () => { document.removeEventListener("click", out); removeEventListener("keydown", esc); removeEventListener("pv:book", shut); document.documentElement.classList.remove("nmg-open"); };
  }, [open]);
  return (
    <div className="nmg" ref={wrap}>
      <button type="button" className={`nmg__btn${open ? " is-on" : ""}`} aria-expanded={open} onClick={() => setOpen(!open)}>
        Oferta <svg aria-hidden="true" viewBox="0 0 12 12"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
      </button>
      {/* Panel to „rozszerzona pigułka”: karta zaczyna się w miejscu pigułki i rośnie z jej lewego górnego rogu,
          a pigułka (logo, Oferta, O nas, Kontakt) zostaje na wierzchu — jak karta ☰ na telefonie.
          W portalu, bo pigułka ma backdrop-filter, który „łapałby” pozycję fixed. */}
      {mounted && createPortal(
        <div className={`nmg__panel${open ? " is-open" : ""}`} role="dialog" aria-label="Oferta" aria-hidden={!open} ref={panel}>
          <SearchBox list={search} autoFocus={open} onPick={() => setOpen(false)} />
          <div className="nmg__grid">
            {depts.map((d) => (
              <div className="nmg__col" key={d.href}>
                <a className="nmg__dept" href={d.href} onClick={() => setOpen(false)}>{d.name}</a>
                <ul>{d.top.map((t) => <li key={t.href}><a href={t.href} onClick={() => setOpen(false)}>{t.name}</a></li>)}</ul>
                <a className="nmg__all" href={d.href} onClick={() => setOpen(false)}>Wszystkie ({d.items.length}) <Arrow /></a>
              </div>
            ))}
            <div className="nmg__cfg">
              <b>Nie wiesz, co wybrać?</b>
              <p>Wskaż na sylwetce, co chcesz poprawić, a pokażemy zabiegi, które pomogą.</p>
              <button type="button" className="btn btn-light btn-sm" data-mpm-open="" onClick={() => setOpen(false)}>Konfigurator zabiegów <span className="btn__ic"><svg><use href="#i-plus" /></svg></span></button>
              <a className="nmg__consult" href="#kontakt" data-book="form" data-book-what="Nie wiem jeszcze, chcę porady" onClick={() => setOpen(false)}>albo zapytaj na konsultacji <Arrow /></a>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}

export function SheetMenu({ depts, search, base }: { depts: NavDept[]; search: NavItem[]; base: string }) {
  const [open, setOpen] = useState<string | null>(null);
  const [hours, setHours] = useState("");
  useEffect(() => { setHours(salonHours().label); }, []);
  return (
    <div className="nsh">
      <SearchBox list={search} />
      {/* Konfigurator wyżej (po usunięciu dolnego paska to jego główne wejście na telefonie): dla osób, które nie znają nazw zabiegów */}
      <button type="button" className="nsh__cfg" data-mpm-open="" onClick={() => (document.querySelector('[data-burger][aria-expanded="true"]') as HTMLElement | null)?.click()}>
        <span className="nsh__cfg-ic"><svg><use href="#i-plus" /></svg></span>
        <span className="nsh__cfg-t"><b>Konfigurator zabiegów</b><span>Nie wiesz, co wybrać? Wskaż, co Ci przeszkadza.</span></span>
        <Arrow />
      </button>
      <div className="nsh__depts">
        {depts.map((d) => (
          <div className={`nsh__d${open === d.href ? " is-open" : ""}`} key={d.href}>
            <button type="button" aria-expanded={open === d.href} onClick={() => setOpen(open === d.href ? null : d.href)}>
              {d.name}<span>{d.items.length}</span><svg aria-hidden="true" viewBox="0 0 12 12"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </button>
            {open === d.href && (
              <ul>
                <li><a className="nsh__all" href={d.href}>Cały dział <Arrow /></a></li>
                {d.items.map((t) => <li key={t.href}><a href={t.href}>{t.name}</a></li>)}
              </ul>
            )}
          </div>
        ))}
      </div>
      <div className="nsh__pages">
        <a href="/o-nas">O nas <Arrow /></a>
        <a href="/kontakt">Kontakt <Arrow /></a>
      </div>
      <div className="nsh__book">
        <a className="btn btn-book" href="#kontakt" data-book="form">Umów konsultację <span className="btn__ic"><svg><use href="#i-cal" /></svg></span></a>
        <div>
          <a href={BOOKSY} target="_blank" rel="noopener"><svg><use href="#i-cal" /></svg>Booksy</a>
          <a href={`tel:${PHONE}`}><svg><use href="#i-phone" /></svg>{PHONE_L}</a>
        </div>
        {hours && <p>{hours}</p>}
      </div>
    </div>
  );
}
