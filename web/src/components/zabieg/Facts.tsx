/* Cztery kafelki z konkretami w hero działu, zabiegu i usługi fryzjerskiej.
   Cena dostaje dużą liczbę („od” i „zł” małe), długie teksty mniejszy stopień i dwie linie. Nic nie może być ucięte. */
export function Facts({ items, className = "" }: { items: { k: string; v: string }[]; className?: string }) {
  return (
    <ul className={`fx ${className}`.trim()}>
      {items.map((f) => {
        const p = f.v.match(/^(od )?(\d[\d\s]*) zł$/);
        return (
          <li key={f.k}>
            <span className="fx__k">{f.k}</span>
            {p
              ? <b className="fx__v fx__v--price">{p[1] && <small>od </small>}{p[2]}<small> zł</small></b>
              : <b className={`fx__v${f.v.length > 16 ? " fx__v--long" : ""}`}>{f.v.replace(/ ([iwzoua]) /g, " $1\u00a0")}</b>}
          </li>
        );
      })}
    </ul>
  );
}
