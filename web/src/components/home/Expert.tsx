import Image from "next/image";
import { DragRow } from "./DragRow";

/* ═══ 09 · ZESPÓŁ PRIVÉ — ciemny panel w ramce: „Pasja do piękna / Zespół Privé”, karuzela pionowych zdjęć
   specjalistek (imię, nazwisko i tytuł na dole zdjęcia; karuzela płynie cały czas, w kółko), opis zespołu i fakty.
   ZDJĘCIA I PODPISY TYMCZASOWE: kadry z materiałów salonu. Do zebrania od salonu: pionowe portrety całego zespołu
   (to samo tło i światło), imię i nazwisko, tytuł (np. magister kosmetologii). Julia Płackowska — imię z filmu salonu. */

type Member = { name: string; role: string; img: string; pos?: string };
const TEAM: Member[] = [
  { name: "Anastazja Brusnitsena", role: "Założycielka · kosmetolog i linergistka", img: "/media/team/anastazja.jpg" },
  { name: "Julia Płackowska", role: "mgr kosmetologii", img: "/media/team/julia-plackowska.jpg" },
  { name: "Monika Reszczyńska", role: "mgr kosmetologii", img: "/media/team/monika-reszczynska.jpg" },
  { name: "Małgorzata Kos", role: "mgr kosmetologii", img: "/media/team/malgorzata-kos.jpg" },
  { name: "Anna Kiełbińska", role: "Kosmetolog", img: "/media/team/anna-kielbinska.jpg" },
  { name: "Kasia", role: "Fryzjerka · managerka", img: "/media/team/kasia.jpg" },
  { name: "Luda", role: "Fryzjerka", img: "/media/team/luda.jpg" },
  { name: "Nikola", role: "Fryzjerka", img: "/media/team/nikola.jpg" },
  { name: "Agata", role: "Fryzjerka", img: "/media/team/agata.jpg" },
  { name: "Angelika", role: "Fryzjerka", img: "/media/team/angelika.jpg" },
  { name: "Sofiia Zielińska", role: "Koordynatorka recepcji", img: "/media/team/sofiia-zielinska.jpg" },
];


export function Expert() {
  return (
    <>
      <section className="panel panel--dark tone-dark eks" id="ekspertka" data-eks="">
        <div className="panel__in eks__in">
          <header className="eks__head reveal">
            <h2 className="h1 eks__t">Pasja do piękna</h2>
            <p className="eks__name"><em>Zespół Privé</em></p>
          </header>

          <div className="eks__copy reveal">
            <p className="eks__role">Kosmetologia · laseroterapia · modelowanie sylwetki · makijaż permanentny · fryzjerstwo</p>
            <p className="lead eks__bio">Każda z nas specjalizuje się w innej dziedzinie, dlatego zabieg wykonuje osoba, która zna go najlepiej. Zespół prowadzi Anastazja Brusnitsena, założycielka salonu i certyfikowana trenerka makijażu permanentnego.</p>
            <ul className="eks__facts">
              <li><b>14+</b><span>lat w branży</span></li>
              <li><b>2012</b><span>rok otwarcia salonu</span></li>
              <li><b>48&nbsp;000+</b><span>klientek od 2012</span></li>
            </ul>
          </div>

          <div className="eks__media reveal">
            <DragRow className="team" label="Zespół Privé" flow={32} loop>
              {TEAM.map((m) => (
                <figure className="team__m" key={m.img}>
                  <span className="team__img">
                    <Image src={m.img} alt={m.name} fill sizes="(max-width: 900px) 70vw, 22vw" draggable={false} style={m.pos ? { objectPosition: m.pos } : undefined} />
                    <figcaption className="team__cap"><b>{m.name}</b><span>{m.role}</span></figcaption>
                  </span>
                </figure>
              ))}
            </DragRow>
          </div>

        </div>
      </section>
    </>
  );
}
