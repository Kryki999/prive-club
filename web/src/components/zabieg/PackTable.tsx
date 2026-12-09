"use client";
/* Cennik z wariantami i pakietami: przełącznik wariantu (np. liczba partii, czas zabiegu, obszar),
   pod nim pakiety — cena, cena bez pakietu (przekreślona), koszt jednego zabiegu i oszczędność.
   Ceny 1:1 ze starej strony prive-club.pl (12.2026). */
import { useLayoutEffect, useRef, useState } from "react";

/** packs: pakiety z ceną; rows: zwykły cennik wariantu (np. partie ciała przy metodzie ręcznej i Vital Injector) */
export type PackOption = { label: string; sub?: string; packs?: { n: number; price: number; was?: number }[]; rows?: { label: string; sub?: string; price: string }[] };

// typografia: jednoliterowe słowo („z”, „Z”) trzyma się następnego, a krótka końcówka („3”) poprzedniego —
// przy łamaniu nie zostaje samo na końcu ani na początku linii
const tie = (t: string) => t.replace(/(^|\s)(\S)\s/g, "$1$2\u00a0").replace(/\s(\S{1,2})$/, "\u00a0$1");
const zl = (v: number) => `${Math.round(v).toLocaleString("pl-PL")} zł`;
const word = (n: number) => (n === 1 ? "zabieg" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? "zabiegi" : "zabiegów");

export function PackTable({ options, extra }: { options: PackOption[]; extra?: string }) {
  const [i, setI] = useState(0);
  const o = options[i];
  // Przyciski mają szerokość swojego napisu (bez łamania „Z egzosomami” w pół), a ciemne tło jedzie pod aktywny:
  // mierzymy jego pozycję i szerokość. Gdy wszystkie się nie mieszczą (wąski telefon), napisy przechodzą do drugiej linii, a pasek może się jeszcze przewinąć.
  const sw = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = sw.current;
    if (!el) return;
    const place = () => {
      // najpierw próba w jednej linii; gdy się nie mieści, napisy łamią się na spacjach (nigdy w środku słowa)
      el.classList.remove("is-wrap");
      if (el.scrollWidth > el.clientWidth + 1) el.classList.add("is-wrap");
      const b = el.querySelectorAll<HTMLButtonElement>("button")[i];
      if (!b) return;
      el.style.setProperty("--x", `${b.offsetLeft}px`);
      el.style.setProperty("--w", `${b.offsetWidth}px`);
      const l = b.offsetLeft - 4, r = b.offsetLeft + b.offsetWidth + 4;
      if (l < el.scrollLeft) el.scrollTo({ left: l, behavior: "smooth" });
      else if (r > el.scrollLeft + el.clientWidth) el.scrollTo({ left: r - el.clientWidth, behavior: "smooth" });
    };
    place();
    const ro = new ResizeObserver(place); ro.observe(el);
    document.fonts?.ready.then(place);
    return () => ro.disconnect();
  }, [i]);
  return (
    <div className="pkt">
      {options.length > 1 && (
        <div className="pkt__sw" ref={sw} role="tablist" aria-label="Wariant zabiegu">
          <span className="pkt__ind" aria-hidden="true" />
          {options.map((x, k) => (
            <button key={x.label} type="button" role="tab" aria-selected={k === i} className={k === i ? "is-on" : undefined} onClick={() => setI(k)}>{tie(x.label)}</button>
          ))}
        </div>
      )}
      {o.sub && <p className="pkt__sub">{o.sub}</p>}
      <ul className="pkt__rows" key={o.label}>
        {o.rows?.map((r) => (
          <li key={r.label}>
            <span className="pkt__n">{r.label}{r.sub && <small>{r.sub}</small>}</span>
            <span className="pkt__v"><b>{r.price}</b></span>
          </li>
        ))}
        {o.packs?.map((p) => (
          <li key={p.n} className={p.n > 1 ? "is-pack" : undefined}>
            <span className="pkt__n">{p.n === 1 ? "1 zabieg" : `Pakiet ${p.n} ${word(p.n)}`}{p.n > 1 && <small>{zl(p.price / p.n)} za zabieg</small>}</span>
            <span className="pkt__v">{p.was && <s>{zl(p.was)}</s>}<b>{zl(p.price)}</b></span>
          </li>
        ))}
      </ul>
      {extra && <p className="pkt__sub">{extra}</p>}
    </div>
  );
}
