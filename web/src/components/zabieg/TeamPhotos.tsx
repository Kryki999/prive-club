import Image from "next/image";
import { TEAM } from "@/data/salon";

/* Karta „Kto wykonuje zabieg / Kto Cię obsłuży”: cały zespół danego działu (kosmetologia z założycielką albo
   fryzjerki), każda osoba samym zdjęciem, bez imion — nikogo nie pomijamy, a nowa osoba w TEAM pojawia się tu sama. */
export function TeamPhotos({ team }: { team: "kosmetologia" | "fryzjer" }) {
  const people = TEAM.filter((m) => m.team === team);
  return (
    <ul className="tp-team__ph tp-team__ph--all" style={{ ["--n" as string]: people.length }}>
      {people.map((m) => (
        <li key={m.img}>
          <span className="tp-team__img"><Image src={m.img} alt={`${m.name}, ${m.role}`} fill sizes="(max-width: 900px) 20vw, 8vw" style={{ objectPosition: m.pos ?? "50% 20%" }} /></span>
        </li>
      ))}
    </ul>
  );
}
