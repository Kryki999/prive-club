import type { CSSProperties } from "react";
import { PV_SUB, PV_VIEWBOX, PV_WORD } from "./brand-paths";

/** Logo „PRIVÉ / BEAUTY&HAIR” — wektorowe, w kolorze tekstu (currentColor): czarne na jasnym tle, białe na ciemnym.
    Podpis ma własny kolor: --pv-sub (domyślnie ten sam co logo, w stopce brzoskwiniowy).
    Każda litera to osobna grupa — litery podskakują po najechaniu (na telefonie: po dotknięciu),
    a z `enter` wskakują sprężyście, gdy logo pojawi się na ekranie. Rozmiar = wysokość z CSS. */
export function BrandMark({ className = "", enter = false }: { className?: string; enter?: boolean }) {
  let n = 0;
  const st = () => {
    const k = n++;
    return { "--d": `${k * 0.05}s`, "--r": `${k % 2 ? 8 : -8}deg` } as CSSProperties;
  };
  return (
    <svg className={`pv ${className}`} viewBox={PV_VIEWBOX} data-pv="" data-pv-enter={enter ? "" : undefined} role="img" aria-label="Privé Beauty & Hair">
      <g className="pv__w">
        {PV_WORD.map((l) => (
          <g className="pl" key={l.ch} style={st()}>
            {l.d.map((d, i) => <path key={i} d={d} fillRule="evenodd" />)}
          </g>
        ))}
      </g>
      <g className="pv__s">
        {PV_SUB.map((l, i) => <path className="pl" key={i} d={l.d} style={st()} />)}
      </g>
    </svg>
  );
}
