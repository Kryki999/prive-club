/* Strona działu Salon fryzjerski jako wizytówka salonu (12.2026):
   SalonTop      — najczęściej wybierane usługi: duże bloki na zmianę z lewej i z prawej (film z salonu, efekty, cena, link);
   SalonPrices   — cennik wszystkich usług dla wybranej długości włosów (client);
   SalonGallery  — fryzury z salonu z filtrami (client);
   SalonTeam     — zespół fryzjerski + ocena z Booksy.
   Dane: src/data/fryzjer.ts → SALON. */
import Image from "next/image";
import { SALON } from "@/data/fryzjer";
import { SalonPrices, SalonGallery } from "./SalonClient";

const Arrow = () => <svg aria-hidden="true"><use href="#i-arrow" /></svg>;
const BOOKSY = "https://booksy.com/pl-pl/98864_prive-beauty-hair_salon-kosmetyczny_20383_gdansk";

export function SalonTop() {
  return (
    <section className="tp-sec" id="najczesciej">
      <div className="tp-in">
        <div className="tp-head"><h2 className="h2 tp-h">Najczęściej <em>wybierane</em></h2><p className="tp-sub">Nasze najważniejsze usługi fryzjerskie: co dostajesz, jak to wygląda i ile kosztuje.</p></div>
        <div className="slt">
          {SALON.top.map((x, i) => (
            <article className={`slt__row${i % 2 ? " slt__row--rev" : ""}`} key={x.s.slug}>
              <a className="reel slt__film" href="#" data-reel="" data-title={x.s.video.title} data-cat="Salon fryzjerski" aria-label={`Odtwórz film: ${x.title.join(" ")}`}>
                <Image src={x.s.video.poster} alt={x.title.join(" ")} fill sizes="(max-width: 900px) 100vw, 40vw" />
                <span className="tp-film__play" aria-hidden="true"><svg><use href="#i-play" /></svg></span>
                <span className="tp-film__cap"><b>Zobacz w salonie</b><span>{x.s.video.dur}</span></span>
              </a>
              <div className="slt__copy">
                <span className="slt__n">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="slt__t">{x.title[0]} <em>{x.title[1]}</em></h3>
                <p className="slt__lead">{x.lead}</p>
                <ul className="slt__chips">{x.chips.map((c) => <li key={c}>{c}</li>)}</ul>
                <div className="slt__looks">
                  {x.looks.map((l) => (
                    <span key={l.img} className="slt__look">
                      <Image src={l.img} alt={`${x.title.join(" ")}${l.ba ? ", przed i po" : ", efekt w salonie Privé"}`} fill sizes="(max-width: 900px) 30vw, 12vw" />
                      {l.ba && <span className="slt__ba">Przed i po</span>}
                    </span>
                  ))}
                </div>
                <div className="slt__foot">
                  <span className="slt__price"><small>Cena</small>{x.price}</span>
                  <a className="btn btn-book" href={`/fryzjer/${x.s.slug}`}>Zobacz usługę <span className="btn__ic"><Arrow /></span></a>
                </div>
                {x.alt && <a className="slt__alt" href={x.alt.href}>Możesz też: {x.alt.name} <Arrow /></a>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SalonMore() {
  return (
    <>
      <section className="tp-sec" id="cennik">
        <div className="tp-in">
          <div className="tp-head"><h2 className="h2 tp-h">Cennik dla <em>Twojej długości</em></h2><p className="tp-sub">Wybierz długość włosów, a zobaczysz ceny wszystkich usług. Dokładną cenę podajemy na konsultacji, bo zależy też od gęstości włosów.</p></div>
          <SalonPrices cards={SALON.prices} />
        </div>
      </section>

      <section className="tp-sec" id="galeria">
        <div className="tp-in">
          <div className="tp-head"><h2 className="h2 tp-h">Fryzury z <em>naszego salonu</em></h2><p className="tp-sub">Prawdziwe efekty naszych klientek i klientów. Kliknij zdjęcie, żeby zobaczyć usługę.</p></div>
          <SalonGallery looks={SALON.gallery} />
        </div>
      </section>

      <section className="tp-sec" id="zespol">
        <div className="tp-in">
          <div className="tp-head"><h2 className="h2 tp-h">Nasz zespół <em>fryzjerski</em></h2><p className="tp-sub">Stylistki, które zajmą się Twoimi włosami. Każda wizyta zaczyna się od rozmowy o efekcie.</p></div>
          <div className="stm">
            {SALON.team.map((m) => (
              <figure className="stm__card" key={m.name}>
                <span className="stm__img"><Image src={m.img} alt={m.name} fill sizes="(max-width: 760px) 45vw, 18vw" /></span>
                <figcaption><b>{m.name}</b><span>{m.role}</span></figcaption>
              </figure>
            ))}
            <a className="stm__booksy" href={BOOKSY}>
              <span className="stm__score">4,9</span>
              <span className="stm__stars" aria-hidden="true">★★★★★</span>
              <b>2000+ opinii na Booksy</b>
              <span className="stm__btn">Umów się w Booksy <Arrow /></span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
