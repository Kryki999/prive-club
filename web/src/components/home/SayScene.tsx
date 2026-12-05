import Image from "next/image";

/* Oferta v6: 6 działów jak na dotychczasowej stronie salonu (jej kategorie, pogrupowane) + pasek „Zabiegi dla panów”.
   Układ „bento”: 2 duże kafle (to, co salon chce sprzedawać najbardziej), pod nimi 4 mniejsze.
   Kafle prowadzą na podstrony działów — na razie stare podstrony prive-club.pl, docelowo nowe. */
type Cat = { name: string; img: string; tags: string[]; href: string; big?: boolean; pos?: string };
const OLD = "https://prive-club.pl";
const CATS: Cat[] = [
  { name: "Laseroterapia na twarz i ciało", img: "/media/cards/peelingi-laser.jpg", big: true, pos: "50% 62%", href: "/laseroterapia",
    tags: ["Depilacja laserowa", "Naczynka", "Przebarwienia", "Trądzik i trądzik różowaty", "Fotoodmładzanie"] },
  { name: "Modelowanie sylwetki", img: "/media/cards/modelowanie.jpg", big: true, pos: "50% 55%", href: `${OLD}/modelowanie-sylwetki/`,
    tags: ["Fala uderzeniowa", "Endermologia LPG", "Cavi Lipo", "Karboksyterapia"] },
  { name: "Kosmetologia estetyczna", img: "/media/cards/mikroiglowa.jpg", href: `${OLD}/kosmetologia-estetyczna/`,
    tags: ["Stymulatory", "Osocze", "Mezoterapia", "Dermapen 4.0"] },
  { name: "Kosmetologia pielęgnacyjna i peelingi chemiczne", img: "/media/cards/kosmetologia.jpg", href: `${OLD}/kosmetologia-pielegnacyjna/`,
    tags: ["Peelingi", "Oxybrazja", "Oczyszczanie", "Masaż kobido"] },
  { name: "Leczenie wypadających włosów", img: "/media/cards/skora-glowy.jpg", href: `${OLD}/leczenie-wypadajacych-wlosow/`,
    tags: ["Mezoterapia", "Osocze i fibryna", "Dr Cyj Hair Filler", "Trychopigmentacja"] },
  { name: "Makijaż permanentny", img: "/media/cards/pmu.jpg", href: `${OLD}/makijaz-permanentny/`,
    tags: ["Brwi", "Usta"] },
];

const MEN = { img: "/media/cards/panowie-cialo.jpg", href: `${OLD}/zabiegi-dla-panow/`, tags: ["Depilacja laserowa", "Stymulatory", "Lipoliza", "Fryzjer męski"] };

const Arrow = () => <svg aria-hidden="true"><use href="#i-arrow" /></svg>;

export function SayScene() {
  return (
    <section className="oin" id="oferta" aria-labelledby="oin-t">
      {/* zdanie „zapala się” przy przewijaniu (kit.ts: [data-say] + [data-say-text]) — efekt spod rolek z wcześniejszej wersji */}
      <div className="say say--light oin__say" data-say="">
        <div className="say__in">
          <h2 className="display say__text" id="oin-t" data-say-text="">Szeroki wybór skutecznych <em>zabiegów</em></h2>
        </div>
      </div>
      <nav className="oin__grid" aria-label="Działy oferty">
        {CATS.map((c) => (
          <a key={c.name} className={`otile${c.big ? " otile--big" : ""}`} href={c.href}>
            <span className="otile__img">
              <Image src={c.img} alt="" fill sizes={c.big ? "(max-width: 760px) 100vw, 50vw" : "(max-width: 760px) 50vw, 25vw"} style={c.pos ? { objectPosition: c.pos } : undefined} />
            </span>
            <span className="otile__body">
              <span className="otile__name">{c.name}</span>
              <span className="otile__tags">
                {c.tags.map((g) => <span key={g} className="otile__tag">{g}</span>)}
              </span>
            </span>
            <span className="otile__go" aria-hidden="true"><Arrow /></span>
          </a>
        ))}
      </nav>
      <a className="omen" href={MEN.href}>
        <span className="omen__img"><Image src={MEN.img} alt="" fill sizes="96px" /></span>
        <span className="omen__body">
          <span className="omen__name">Zabiegi dla panów</span>
          <span className="otile__tags omen__tags">{MEN.tags.map((g) => <span key={g} className="otile__tag">{g}</span>)}</span>
        </span>
        <span className="omen__go" aria-hidden="true"><Arrow /></span>
      </a>
    </section>
  );
}
