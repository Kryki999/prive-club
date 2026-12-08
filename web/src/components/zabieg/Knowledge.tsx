/* „Okiem kosmetologa” — karty z jedną liczbą/faktem na górze i krótkim wyjaśnieniem. Źródła (badania) zostają w danych
   (kategorie.ts → knowledge.src) jako notatki redakcyjne, na stronie ich nie pokazujemy. Pierwsza karta = najmocniejszy fakt.
   Celowo inny układ niż FAQ: liczby budują wiarygodność, a nagłówek pokazuje zespół kosmetologów. Na telefonie karuzela. */
import Image from "next/image";
import type { Category } from "@/data/kategorie";
import { TpCarousel } from "./TpCarousel";

const TEAM = ["/media/team/julia-plackowska.jpg", "/media/team/monika-reszczynska.jpg", "/media/team/malgorzata-kos.jpg", "/media/team/anastazja.jpg"];

export function Knowledge({ k }: { k: NonNullable<Category["knowledge"]> }) {
  return (
    <div className="kno">
      <div className="kno__head">
        <div>
          <h2 className="h2 tp-h">{(k.title ?? ["Okiem", "kosmetologa"])[0]} <em>{(k.title ?? ["Okiem", "kosmetologa"])[1]}</em></h2>
          <p className="tp-sub">{k.lead}</p>
        </div>
        <div className="kno__team">
          <span className="kno__ava">{(k.team?.photos ?? TEAM).map((t) => <span key={t}><Image src={t} alt="" fill sizes="48px" /></span>)}</span>
          <span><b>{k.team?.name ?? "Zespół kosmetologów Privé"}</b><small>{k.team?.sub ?? "magistrowie kosmetologii, 48 000+ klientów od 2012"}</small></span>
        </div>
      </div>
      <TpCarousel className={`kno__grid kno__grid--${k.list.length}`} label="Okiem kosmetologa">
        {k.list.map((x) => (
          <article key={x.q} className="kno__card">
            <div className="kno__stat"><b>{x.stat.v}</b><span>{x.stat.l}</span></div>
            <h3 className="kno__q">{x.q}</h3>
            {x.a.map((p) => <p key={p} className="kno__p">{p}</p>)}
          </article>
        ))}
      </TpCarousel>
    </div>
  );
}
