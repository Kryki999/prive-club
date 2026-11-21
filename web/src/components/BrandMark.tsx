import type { CSSProperties } from "react";

/** Logo „PRIVÉ / beauty & hair” w fadzie Sunset.
    Każda litera to osobny element — litery podskakują po najechaniu (na telefonie: po dotknięciu),
    a z `enter` dodatkowo wskakują sprężyście, gdy logo pojawi się na ekranie. Rozmiar = font-size elementu. */
export function BrandMark({ className = "", enter = false }: { className?: string; enter?: boolean }) {
  let n = 0;
  const letters = (text: string) =>
    [...text].map((c, i) => {
      if (c === " ") return <span className="pl pl--sp" key={i}> </span>;
      const k = n++;
      const style = { "--d": `${k * 0.05}s`, "--r": `${k % 2 ? 8 : -8}deg` } as CSSProperties;
      return <span className="pl" key={i} style={style}>{c}</span>;
    });
  return (
    <span className={`pv ${className}`} data-pv="" data-pv-enter={enter ? "" : undefined} role="img" aria-label="Privé Beauty & Hair">
      <span className="pv__w" aria-hidden="true">{letters("Privé")}</span>
      <span className="pv__s" aria-hidden="true">{letters("beauty & hair")}</span>
    </span>
  );
}
