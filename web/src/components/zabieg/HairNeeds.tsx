"use client";
/* Dział Salon fryzjerski: „Co potrzebują Twoje włosy” — wybierasz, co Ci przeszkadza we włosach, a obok widzisz
   usługę, która to rozwiązuje (zdjęcie z salonu, dlaczego ta, cena od, link do podstrony) i ewentualną alternatywę.
   Przy okazji rozróżnia keratynę, True Keratin i rekonstrukcję, które klientki najczęściej mylą. */
import Image from "next/image";
import { useState } from "react";
import type { Feature } from "@/data/kategorie";

type F = Extract<Feature, { kind: "needs" }>;
const Arrow = () => <svg aria-hidden="true"><use href="#i-arrow" /></svg>;

export function HairNeeds({ f }: { f: F }) {
  const [k, setK] = useState(0);
  const t = f.list[k];
  return (
    <div className="hnd">
      <div className="hnd__media">
        {f.list.map((x, i) => (
          <Image key={x.id} src={x.img} alt="" fill sizes="(max-width: 900px) 100vw, 45vw" className={i === k ? "is-on" : undefined} />
        ))}
        <span className="hnd__chip">{t.name}</span>
      </div>
      <div className="hnd__panel">
        <p className="hnd__q">Co Ci przeszkadza we włosach?</p>
        <div className="hnd__tabs" role="tablist" aria-label="Problem z włosami">
          {f.list.map((x, i) => (
            <button key={x.id} type="button" role="tab" aria-selected={i === k} onClick={() => setK(i)}>{x.label}</button>
          ))}
        </div>
        {/* wszystkie odpowiedzi leżą w jednej komórce siatki: wysokość = najwyższa odpowiedź, więc nic nie skacze */}
        <div className="hnd__outs" aria-live="polite">
          {f.list.map((x, i) => (
            <div className={`hnd__out${i === k ? " is-on" : ""}`} key={x.id} aria-hidden={i !== k}>
              <p className="hnd__k">Polecamy</p>
              <h3 className="hnd__t">{x.name}</h3>
              <p className="hnd__why">{x.why}</p>
              <div className="hnd__foot">
                {x.from && <span className="hnd__price">{x.from}</span>}
                <a className="fcard__btn dvl__btn" href={x.href} tabIndex={i === k ? 0 : -1}>Zobacz usługę <Arrow /></a>
              </div>
              {x.alt && (
                <a className="hnd__alt" href={x.alt.href} tabIndex={i === k ? 0 : -1}>
                  <span><b>Możesz też: {x.alt.name}</b>{x.alt.why}</span><Arrow />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
