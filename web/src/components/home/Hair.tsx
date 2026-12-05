import Image from "next/image";
import { HAIR_TOP } from "@/data/home";

/* Fryzjer na stronie głównej (pod kosmetologią): układ kafli jak w ofercie —
   duży kafel „Cała oferta fryzjerska” + 4 usługi wskazane przez salon.
   Desktop: duży kafel po lewej, 4 mniejsze w siatce 2×2 obok. Telefon: duży na górze, pod nim 2×2. */
const Arrow = () => <svg aria-hidden="true"><use href="#i-arrow" /></svg>;
const ALL = { name: "Cała oferta fryzjerska", img: "/media/fryzjer/salon.jpg", href: "https://prive-club.pl/fryzjer/",
  tags: ["Strzyżenie", "Koloryzacja", "Pielęgnacja", "Stylizacja", "Dla panów"] };

export function Hair() {
  return (
    <section className="hair" id="fryzjer" aria-labelledby="hair-t">
      <div className="hair__head">
        <h2 className="h2 hair__t" id="hair-t">Salon <em>fryzjerski</em></h2>
        <p className="hair__lead">Strzyżenie, koloryzacja, przedłużanie i regeneracja włosów. Dla niej i dla niego, w tym samym miejscu co zabiegi.</p>
      </div>
      <nav className="hair__grid" aria-label="Usługi fryzjerskie">
        <a className="otile otile--big hair__all" href={ALL.href}>
          <span className="otile__img"><Image src={ALL.img} alt="" fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectPosition: "50% 30%" }} /></span>
          <span className="otile__body">
            <span className="otile__name">{ALL.name}</span>
            <span className="otile__tags">{ALL.tags.map((g) => <span key={g} className="otile__tag">{g}</span>)}</span>
          </span>
          <span className="otile__go" aria-hidden="true"><Arrow /></span>
        </a>
        {HAIR_TOP.map((c) => (
          <a key={c.name} className="otile" href={c.href}>
            <span className="otile__img"><Image src={c.img} alt="" fill sizes="(max-width: 900px) 50vw, 25vw" /></span>
            <span className="otile__body"><span className="otile__name">{c.name}</span></span>
            <span className="otile__go" aria-hidden="true"><Arrow /></span>
          </a>
        ))}
      </nav>
    </section>
  );
}
