/* Cennik w grupach cenowych: jedna cena za zabieg i pakiet 6 dla całej grupy partii, pod spodem partie zwykłym tekstem.
   Pakiety większe niż 6 (do łączenia na różne partie) osobnym wierszem. Ceny i pakiety 1:1 ze starej strony (prive-club.pl, 12.2026). */
export type PriceGroup = { label: string; zones: string[]; packs: { n: number; price: number }[] };

const zl = (v: number) => `${v.toLocaleString("pl-PL")} zł`;

export function PricePicker({ groups }: { groups: PriceGroup[] }) {
  const combo = groups.flatMap((g) => g.packs.filter((p) => p.n > 6));
  return (
    <div className="pgr">
      <div className="pgr__head" aria-hidden="true"><span /><span>1 zabieg</span><span>Pakiet 6</span></div>
      {groups.map((g) => {
        const one = g.packs.find((p) => p.n === 1)!;
        const six = g.packs.find((p) => p.n === 6);
        return (
          <div className="pgr__row" key={g.label}>
            <p className="pgr__zones">{g.zones.join(", ")}</p>
            <b className="pgr__v"><small>1 zabieg</small>{zl(one.price)}</b>
            {six && (
              <b className="pgr__v pgr__v--six">
                <small>Pakiet 6</small>{zl(six.price)}
                <em>{zl(Math.round(six.price / 6))} za zabieg</em>
              </b>
            )}
          </div>
        );
      })}
      {combo.length > 0 && (
        <div className="pgr__combo">
          <p>Większe pakiety do łączenia na różne partie</p>
          <ul>{combo.map((p) => <li key={p.n}><span>{p.n} zabiegów</span><b>{zl(p.price)}</b></li>)}</ul>
        </div>
      )}
    </div>
  );
}
