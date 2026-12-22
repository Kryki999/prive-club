/* Salon fryzjerski, układ v2 (12.2026). Kolejność: fryzury → usługi → ankieta → zespół → cennik.
   Jedna lista usług zamiast czterech miejsc z tym samym; każde zdjęcie się powiększa. */
import Image from "next/image";
import { SALON } from "@/data/fryzjer";
import type { Category } from "@/data/kategorie";
import { SalonPrices } from "./SalonClient";
import { HairGallery, HairMenu, HairQuiz, type MenuItem } from "./HairSalonClient";

const Arrow = () => <svg aria-hidden="true"><use href="#i-arrow" /></svg>;
const BOOKSY = "https://booksy.com/pl-pl/98864_prive-beauty-hair_salon-kosmetyczny_20383_gdansk";

/* kolejność w menu: najpierw kluczowe usługi salonu */
const ORDER = ["przedluzanie-wlosow", "rekonstrukcja-wlosow", "prostowanie-keratynowe", "strzyzenie-i-modelowanie", "koloryzacja", "true-keratin", "flising-i-trwala", "rytual-spa", "polerowanie-split-ender", "strefa-dla-mezczyzn"];
const LEAD: Record<string, [string, string[]]> = {
  "true-keratin": ["Wygładza i nabłyszcza, ale nie prostuje na blachę. Włosy zachowują swój ruch.", ["Bez puszenia", "Naturalny ruch", "Połysk"]],
  "flising-i-trwala": ["Od delikatnej fali po wyraźne loki. Włosy uniesione od nasady na kilka tygodni.", ["Objętość", "Fale i loki", "Dla pań i panów"]],
  "rytual-spa": ["Peeling skóry głowy, maska w parze i masaż. Dla włosów suchych i zmęczonych.", ["Peeling", "Maska w parze", "Masaż głowy"]],
  "polerowanie-split-ender": ["Usuwa rozdwojone końce na całej długości, a długość włosów zostaje.", ["Bez skracania", "Efekt od razu"]],
  "strefa-dla-mezczyzn": ["Klasyczne strzyżenie, fade i undercut, do tego odsiwianie i trwała męska.", ["Fade i undercut", "Odsiwianie", "Trwała męska"]],
};
const slugOf = (href: string) => href.split("/").pop() as string;

/* galeria „Wszystkie”: po kolei z każdej usługi, żeby pierwsze zdjęcia pokazywały różne fryzury */
const MIX = (() => {
  const by = new Map<string, typeof SALON.gallery>();
  SALON.gallery.forEach((l) => by.set(l.tag, [...(by.get(l.tag) ?? []), l]));
  const lists = [...by.values()], out: typeof SALON.gallery = [];
  for (let k = 0; out.length < SALON.gallery.length; k++) lists.forEach((l) => l[k] && out.push(l[k]));
  return out;
})();

export function HairSalon({ c }: { c: Category }) {
  const items: MenuItem[] = ORDER.map((slug) => {
    const it = c.items.find((x) => slugOf(x.href) === slug)!;
    const top = SALON.top.find((x) => x.s.slug === slug);
    const looks = SALON.gallery.filter((l) => slugOf(l.href) === slug);
    return {
      slug, name: it.name, href: it.href, img: it.img, price: it.from ?? "na konsultacji",
      lead: top?.lead ?? LEAD[slug][0], chips: top?.chips ?? LEAD[slug][1],
      film: top ? { title: top.s.video.title, dur: top.s.video.dur } : null,
      photos: looks.length ? looks : [{ img: it.img, title: it.name, svc: it.name, href: it.href }],
    };
  });
  return (
    <>
      <section className="tp-sec" id="galeria">
        <div className="tp-in">
          <div className="tp-head"><h2 className="h2 tp-h">Fryzury z <em>naszego salonu</em></h2><p className="tp-sub">Prawdziwe efekty naszych klientek i klientów. Dotknij zdjęcia, żeby je powiększyć.</p></div>
          <HairGallery looks={MIX} />
        </div>
      </section>

      <section className="tp-sec" id="zabiegi">
        <div className="tp-in">
          <div className="tp-head"><h2 className="h2 tp-h">Usługi <em>i ceny</em></h2><p className="tp-sub">Wszystko, co robimy z włosami, w jednym miejscu. Wybierz usługę, a pokażemy efekty i szczegóły.</p></div>
          <HairMenu items={items} />
        </div>
      </section>

      {c.feature?.kind === "needs" && (
        <section className="tp-sec" id="dobierz">
          <div className="tp-in"><HairQuiz f={c.feature} prices={SALON.prices} /></div>
        </section>
      )}

      <section className="tp-sec" id="zespol">
        <div className="tp-in">
          <div className="tp-head"><h2 className="h2 tp-h">Kto zajmie się <em>Twoimi włosami</em></h2><p className="tp-sub">Każda wizyta zaczyna się od rozmowy o efekcie, jaki chcesz osiągnąć.</p></div>
          <div className="stm stm--v2">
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

      <section className="tp-sec" id="cennik">
        <div className="tp-in">
          <div className="tp-head"><h2 className="h2 tp-h">Cennik dla <em>Twojej długości</em></h2><p className="tp-sub">Wybierz długość włosów, a zobaczysz ceny. Dokładną cenę podajemy na konsultacji, bo zależy też od gęstości włosów.</p></div>
          <SalonPrices cards={SALON.prices} fold />
        </div>
      </section>
    </>
  );
}
