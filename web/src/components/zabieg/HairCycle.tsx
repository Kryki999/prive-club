"use client";
/* Moduł autorski depilacji: „Dlaczego seria”. Rząd mieszków w przekroju skóry. W danej chwili tylko część z nich
   jest w fazie wzrostu i tylko te reagują na światło. Klientka przełącza kolejne zabiegi i widzi, jak z każdym
   zabiegiem ubywa aktywnych mieszków. Model poglądowy (proporcje nie są pomiarem), na stronie podpisany jako schemat. */
import { useEffect, useState } from "react";

// w którym zabiegu mieszek zostaje osłabiony. Po 6. zabiegu wszystkie są osłabione (schemat; w praktyce mogą wrócić pojedyncze, cieńsze włosy). Rozkład malejący jak w praktyce:
// pierwszy zabieg łapie najwięcej, kolejne coraz mniej. Mieszek „w fazie wzrostu” = ten, który osłabi najbliższy zabieg.
const W_WIDE = [1, 3, 2, 1, 4, 2, 1, 3, 5, 1, 2, 6, 1, 3, 6, 2, 1, 3, 2, 1, 4];
// telefon: 11 większych mieszków, ten sam rytm (pierwszy zabieg łapie najwięcej)
const W_NARROW = [1, 3, 2, 1, 4, 2, 1, 6, 5, 1, 6];
const SESS = 6;

type St = "grow" | "rest" | "weak";

function stateAt(w: number, k: number): { st: St; hit: boolean } {
  if (w && w <= k) return { st: "weak", hit: w === k };
  return { st: w === k + 1 ? "grow" : "rest", hit: false };
}

export function HairCycle({ title, note, packs }: { title: string; note: string; packs: [string, string][] }) {
  const [k, setK] = useState(0);
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(max-width: 760px)");
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const W = narrow ? W_NARROW : W_WIDE;
  const N = W.length;
  const VW = 44 + (N - 1) * 28.5;
  const states = W.map((w) => stateAt(w, k));
  const left = states.filter((s) => s.st !== "weak").length;
  const pct = Math.round((left / N) * 100);
  const grow = k === 0 ? states.filter((s) => s.st === "grow").length : 0;
  const caption =
    k === 0
      ? `Przed zabiegiem: w fazie wzrostu jest tylko ${grow} z ${N} mieszków. Tylko one zareagują na pierwszy zabieg.`
      : k < SESS
        ? `Po ${k}. zabiegu: światło osłabiło mieszki, które były w fazie wzrostu. Pozostałe weszły w nią teraz i czekają na kolejny zabieg.`
        : "Po serii mieszki są osłabione, a skóra gładka. Jeśli z czasem wróci pojedynczy włos, jest cieńszy i jaśniejszy, a usuwa go zabieg przypominający.";

  return (
    <div className="tp-ser hcy">
      <div className="tp-ser__top">
        <div>
          <h3 className="tp-ser__t">{title}</h3>
          <p className="hcy__note">{note}</p>
        </div>
        <ul className="tp-ser__packs">{packs.map(([a, b]) => <li key={a}>{a} <b>{b}</b></li>)}</ul>
      </div>

      <div className="hcy__tabs" role="tablist" aria-label="Kolejne zabiegi">
        {Array.from({ length: SESS + 1 }, (_, s) => (
          <button key={s} type="button" role="tab" aria-selected={s === k} className={s === k ? "is-on" : undefined} onClick={() => setK(s)}>
            {s === 0 ? "Start" : `${s}.`}<span>{s === 0 ? "przed serią" : "zabieg"}</span>
          </button>
        ))}
      </div>

      <div className="hcy__stage">
        <svg className="hcy__svg" viewBox={`0 0 ${VW} 204`} role="img" aria-label={`Aktywne mieszki: ${pct}%`}>
          <rect x="0" y="70" width={VW} height="160" fill="#efcbbb" />
          <rect x="0" y="70" width={VW} height="16" fill="#f6dccd" />
          <rect x="0" y="70" width={VW} height="2.5" fill="#e3ad97" />
          {states.map(({ st, hit }, i) => {
            const x = 22 + i * 28.5;
            return (
              <g key={i} className={`hcy__f is-${st}${hit ? " is-hit" : ""}`}>
                {hit && <circle className="hcy__glow" cx={x - 4} cy={176} r="18" />}
                <path className="hcy__sheath" d={`M${x - 5} 72 C ${x - 6} 110, ${x - 9} 140, ${x - 11} 176 L ${x + 2} 178 C ${x + 2} 140, ${x + 3} 110, ${x + 5} 72 Z`} />
                <path className="hcy__hair" d={`M${x} 176 C ${x} 130, ${x + 1} 100, ${x} 72 ${st === "weak" ? `L ${x + 2} 56` : `C ${x + 2} 50, ${x + 6} 30, ${x + 10} 12`}`} />
                <ellipse className="hcy__bulb" cx={x - 4} cy={st === "rest" ? 150 : 178} rx="6" ry="5" />
              </g>
            );
          })}
        </svg>
      </div>

      <div className="hcy__foot">
        <div className="hcy__meter">
          <b>{pct}%</b>
          <span>aktywnych mieszków</span>
          <i style={{ width: `${pct}%` }} />
        </div>
        <p className="hcy__cap" aria-live="polite">{caption}</p>
      </div>
      <ul className="hcy__key">
        <li><i className="is-grow" />Faza wzrostu: reaguje na światło</li>
        <li><i className="is-rest" />Faza spoczynku: czeka na kolejny zabieg</li>
        <li><i className="is-weak" />Mieszek osłabiony</li>
      </ul>
      <p className="hcy__src">Schemat poglądowy. Liczbę zabiegów dobieramy po ocenie skóry i włosa.</p>
    </div>
  );
}
